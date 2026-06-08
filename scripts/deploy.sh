#!/bin/bash
# ============================================================
# DCC Infotech — One-step production deploy
# Usage:  sudo bash scripts/deploy.sh
# ============================================================
set -e

APP_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
GREEN='\033[0;32m'; YELLOW='\033[1;33m'; RED='\033[0;31m'; CYAN='\033[0;36m'; BOLD='\033[1m'; NC='\033[0m'
log()  { echo -e "${GREEN}[✓] $1${NC}"; }
step() { echo -e "\n${CYAN}${BOLD}━━ $1${NC}"; }
warn() { echo -e "${YELLOW}[!] $1${NC}"; }
err()  { echo -e "${RED}[✗] $1${NC}"; exit 1; }
info() { echo -e "    $1"; }

cd "$APP_DIR" || err "Project dir not found"

echo -e "${BOLD}${CYAN}"
echo "╔══════════════════════════════════════════════╗"
echo "║   DCC Infotech — Production Deploy            ║"
echo "║   www.dccinfotech.com / admin / api          ║"
echo "╚══════════════════════════════════════════════╝${NC}"

# ── 1. System packages ──
step "Step 1: System packages"
apt-get update -qq
apt-get install -y -qq curl wget git ufw certbot openssl net-tools dnsutils
log "Packages ready"

# ── 2. Docker ──
step "Step 2: Docker"
if ! command -v docker &>/dev/null; then
  curl -fsSL https://get.docker.com | sh
  usermod -aG docker ubuntu 2>/dev/null || true
  systemctl enable docker && systemctl start docker
  log "Docker installed"
else
  log "Docker already installed"
fi

# ── 3. Firewall ──
step "Step 3: Firewall"
ufw --force reset >/dev/null
ufw default deny incoming && ufw default allow outgoing
ufw allow 22/tcp && ufw allow 80/tcp && ufw allow 443/tcp
ufw --force enable
log "UFW: 22, 80, 443 open"

# ── 4. Swap ──
step "Step 4: Swap memory"
if [ ! -f /swapfile ]; then
  fallocate -l 2G /swapfile && chmod 600 /swapfile
  mkswap /swapfile >/dev/null && swapon /swapfile
  echo '/swapfile none swap sw 0 0' >> /etc/fstab
  log "2GB swap created"
else
  log "Swap already exists"
fi

# ── 5. Free port 80 ──
step "Step 5: Stop host nginx (frees port 80)"
systemctl stop nginx 2>/dev/null && systemctl disable nginx 2>/dev/null || true
log "Host nginx stopped (if any)"

# ── 6. Secrets ──
step "Step 6: Generating secrets"
if grep -q "CHANGE_MONGO_PASSWORD" server/.env.production; then
  MONGO_PASS=$(openssl rand -hex 16)
  JWT_ACCESS=$(openssl rand -hex 48)
  JWT_REFRESH=$(openssl rand -hex 48)

  # Root .env for docker-compose interpolation (mongo container)
  cat > .env <<ENVEOF
MONGO_ROOT_USERNAME=dccroot
MONGO_ROOT_PASSWORD=${MONGO_PASS}
PUBLIC_API_URL=https://api.dccinfotech.com/api
ENVEOF

  # Patch server env
  sed -i "s|CHANGE_MONGO_PASSWORD|${MONGO_PASS}|g" server/.env.production
  sed -i "s|^JWT_ACCESS_SECRET=.*|JWT_ACCESS_SECRET=${JWT_ACCESS}|"   server/.env.production
  sed -i "s|^JWT_REFRESH_SECRET=.*|JWT_REFRESH_SECRET=${JWT_REFRESH}|" server/.env.production
  log "Mongo password + JWT secrets generated"
  info "Mongo password: ${MONGO_PASS}"
else
  log "Secrets already set — skipping"
fi

# ── 6b. Verify required third-party keys ──
if grep -q "YOUR_CLOUD_NAME\|YOUR_API_KEY" server/.env.production; then
  warn "Cloudinary keys are not set in server/.env.production"
  warn "Image uploads (courses, gallery, etc.) will fail until you set them."
  echo "  Edit:  nano server/.env.production   (CLOUDINARY_* and SMTP_*)"
  read -rp "  Press Enter to continue anyway, or Ctrl+C to stop and edit..."
fi

# ── 7. Build images ──
step "Step 7: Building images (5-15 min)"
docker compose -f docker-compose.prod.yml build
log "Images built"

# ── 8. Database first ──
step "Step 8: Starting MongoDB"
docker compose -f docker-compose.prod.yml up -d mongo
info "Waiting for MongoDB to become healthy..."
for i in $(seq 1 20); do
  S=$(docker inspect dcc-mongo --format='{{.State.Health.Status}}' 2>/dev/null || echo missing)
  [ "$S" = "healthy" ] && break
  sleep 3
done
log "MongoDB ready"

# ── 9. API ──
step "Step 9: Starting API"
docker compose -f docker-compose.prod.yml up -d api
info "Waiting for API health (up to 90s)..."
T=0; until docker inspect dcc-api --format='{{.State.Health.Status}}' 2>/dev/null | grep -q healthy; do
  sleep 5; T=$((T+5)); echo -n "."; [ $T -ge 90 ] && break
done; echo ""
AS=$(docker inspect dcc-api --format='{{.State.Health.Status}}' 2>/dev/null || echo missing)
if [ "$AS" = "healthy" ]; then log "API healthy"; else warn "API status: $AS"; docker logs dcc-api --tail 30; fi

# ── 10. Frontends + nginx ──
step "Step 10: Starting client, admin & nginx"
docker compose -f docker-compose.prod.yml up -d client admin nginx
sleep 5
HC=$(curl -s -o /dev/null -w "%{http_code}" http://localhost/health 2>/dev/null || echo 000)
log "Nginx HTTP health: $HC"

# ── 11. Seed database (admin user + sample data) ──
step "Step 11: Seeding database"
docker compose -f docker-compose.prod.yml exec -T api node scripts/seed.js 2>/dev/null && log "Database seeded" || warn "Seed skipped/failed (may already be seeded) — check: docker logs dcc-api"

# ── 12. Auto-start on reboot ──
step "Step 12: systemd auto-start"
cat > /etc/systemd/system/dccinfotech.service <<SVCEOF
[Unit]
Description=DCC Infotech Application
Requires=docker.service
After=docker.service network-online.target
[Service]
Type=oneshot
RemainAfterExit=yes
WorkingDirectory=${APP_DIR}
ExecStart=/usr/bin/docker compose -f docker-compose.prod.yml up -d
ExecStop=/usr/bin/docker compose -f docker-compose.prod.yml down
TimeoutStartSec=600
[Install]
WantedBy=multi-user.target
SVCEOF
systemctl daemon-reload && systemctl enable dccinfotech.service
log "Auto-start configured"

# ── Done ──
IP=$(curl -s --connect-timeout 5 ifconfig.me 2>/dev/null || echo YOUR_EC2_IP)
echo -e "\n${GREEN}${BOLD}╔══════════════════════════════════════════════╗"
echo "║   ✅ Deploy complete (HTTP)                   ║"
echo "╚══════════════════════════════════════════════╝${NC}"
echo -e "  Server IP : ${CYAN}${IP}${NC}"
echo -e "  HTTP test : curl http://${IP}/health"
echo ""
echo -e "${YELLOW}  Point DNS A-records to ${IP}:${NC}"
echo "    dccinfotech.com, www.dccinfotech.com, admin.dccinfotech.com, api.dccinfotech.com"
echo ""
echo -e "${YELLOW}  Then enable HTTPS:${NC}  ${BOLD}sudo bash scripts/ssl-setup.sh${NC}\n"
docker compose -f docker-compose.prod.yml ps
