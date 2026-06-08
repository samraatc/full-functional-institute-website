#!/bin/bash
# ============================================================
# DCC Infotech — SSL setup (run AFTER deploy.sh + DNS pointing here)
# Usage:  sudo bash scripts/ssl-setup.sh
# ============================================================
set -e
APP_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
EMAIL="admin@dccinfotech.com"
WEBROOT="$APP_DIR/deployment/certbot/www"
GREEN='\033[0;32m'; YELLOW='\033[1;33m'; RED='\033[0;31m'; BOLD='\033[1m'; NC='\033[0m'
log()  { echo -e "${GREEN}[✓] $1${NC}"; }
warn() { echo -e "${YELLOW}[!] $1${NC}"; }
err()  { echo -e "${RED}[✗] $1${NC}"; exit 1; }
cd "$APP_DIR"
mkdir -p "$WEBROOT"

echo -e "\n${GREEN}${BOLD}━━ SSL for dccinfotech.com / www / admin / api ━━${NC}\n"

IP=$(curl -s --connect-timeout 5 ifconfig.me)
echo "Server IP: $IP"
OK=true
for D in dccinfotech.com www.dccinfotech.com admin.dccinfotech.com api.dccinfotech.com; do
  R=$(dig +short "$D" | tail -1)
  if [ "$R" = "$IP" ]; then log "DNS OK: $D"; else warn "DNS mismatch: $D -> '$R' (need $IP)"; OK=false; fi
done
if [ "$OK" = false ]; then
  read -rp "Some DNS records aren't ready. Continue anyway? (y/N): " C
  [[ "$C" != "y" ]] && exit 1
fi

apt-get install -y -qq certbot

# nginx must be up on :80 serving the ACME webroot
docker compose -f docker-compose.prod.yml up -d nginx
sleep 3
H=$(curl -s -o /dev/null -w "%{http_code}" --connect-timeout 5 http://localhost/health || echo 000)
[ "$H" != "200" ] && err "Port 80 not responding ($H). Check: docker logs dcc-nginx"
log "Port 80 responding"

issue() { # $1 = comma-separated domains
  certbot certonly --webroot --webroot-path "$WEBROOT" \
    --email "$EMAIL" --agree-tos --no-eff-email --non-interactive \
    --domains "$1"
}
log "Issuing certificate: dccinfotech.com + www"
issue "dccinfotech.com,www.dccinfotech.com"
log "Issuing certificate: admin.dccinfotech.com"
issue "admin.dccinfotech.com"
log "Issuing certificate: api.dccinfotech.com"
issue "api.dccinfotech.com"

# Recommended SSL options
[ ! -f /etc/letsencrypt/options-ssl-nginx.conf ] && wget -q -O /etc/letsencrypt/options-ssl-nginx.conf \
  https://raw.githubusercontent.com/certbot/certbot/main/certbot-nginx/certbot_nginx/_internal/tls_configs/options-ssl-nginx.conf
[ ! -f /etc/letsencrypt/ssl-dhparams.pem ] && openssl dhparam -out /etc/letsencrypt/ssl-dhparams.pem 2048 2>/dev/null
log "SSL options ready"

log "Writing HTTPS nginx config"
cat > deployment/nginx/nginx.conf <<'NGINXEOF'
events { worker_connections 2048; }
http {
  resolver 127.0.0.11 valid=30s;
  client_max_body_size 150M;
  gzip on;
  gzip_types text/plain text/css application/json application/javascript image/svg+xml;
  limit_req_zone $binary_remote_addr zone=api_limit:10m  rate=30r/s;
  limit_req_zone $binary_remote_addr zone=auth_limit:10m rate=10r/m;

  # HTTP -> HTTPS (all hosts), keep ACME path open
  server {
    listen 80;
    server_name dccinfotech.com www.dccinfotech.com admin.dccinfotech.com api.dccinfotech.com;
    location /.well-known/acme-challenge/ { root /var/www/certbot; }
    location / { return 301 https://$host$request_uri; }
  }

  # www -> apex
  server {
    listen 443 ssl;
    http2 on;
    server_name www.dccinfotech.com;
    ssl_certificate     /etc/letsencrypt/live/dccinfotech.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/dccinfotech.com/privkey.pem;
    include             /etc/letsencrypt/options-ssl-nginx.conf;
    ssl_dhparam         /etc/letsencrypt/ssl-dhparams.pem;
    return 301 https://dccinfotech.com$request_uri;
  }

  # Public site
  server {
    listen 443 ssl;
    http2 on;
    server_name dccinfotech.com;
    ssl_certificate     /etc/letsencrypt/live/dccinfotech.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/dccinfotech.com/privkey.pem;
    include             /etc/letsencrypt/options-ssl-nginx.conf;
    ssl_dhparam         /etc/letsencrypt/ssl-dhparams.pem;
    add_header Strict-Transport-Security "max-age=63072000; includeSubDomains" always;
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    location /health { return 200 "ok\n"; add_header Content-Type text/plain; }
    location / {
      set $u http://client:80; proxy_pass $u;
      proxy_set_header Host $host; proxy_set_header X-Real-IP $remote_addr;
      proxy_set_header X-Forwarded-Proto https;
    }
  }

  # Admin panel
  server {
    listen 443 ssl;
    http2 on;
    server_name admin.dccinfotech.com;
    ssl_certificate     /etc/letsencrypt/live/admin.dccinfotech.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/admin.dccinfotech.com/privkey.pem;
    include             /etc/letsencrypt/options-ssl-nginx.conf;
    ssl_dhparam         /etc/letsencrypt/ssl-dhparams.pem;
    add_header Strict-Transport-Security "max-age=63072000" always;
    location / {
      set $u http://admin:80; proxy_pass $u;
      proxy_set_header Host $host; proxy_set_header X-Real-IP $remote_addr;
      proxy_set_header X-Forwarded-Proto https;
    }
  }

  # API
  server {
    listen 443 ssl;
    http2 on;
    server_name api.dccinfotech.com;
    ssl_certificate     /etc/letsencrypt/live/api.dccinfotech.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/api.dccinfotech.com/privkey.pem;
    include             /etc/letsencrypt/options-ssl-nginx.conf;
    ssl_dhparam         /etc/letsencrypt/ssl-dhparams.pem;
    client_max_body_size 150M;
    add_header Strict-Transport-Security "max-age=63072000" always;
    location /api/auth/ {
      limit_req zone=auth_limit burst=5 nodelay;
      set $u http://api:5000; proxy_pass $u;
      proxy_set_header Host $host; proxy_set_header X-Real-IP $remote_addr;
      proxy_set_header X-Forwarded-Proto https;
    }
    location / {
      limit_req zone=api_limit burst=20 nodelay;
      set $u http://api:5000; proxy_pass $u;
      proxy_read_timeout 300s;
      proxy_set_header Host $host; proxy_set_header X-Real-IP $remote_addr;
      proxy_set_header X-Forwarded-Proto https;
    }
  }
}
NGINXEOF

docker compose -f docker-compose.prod.yml restart nginx
sleep 4
for URL in https://dccinfotech.com/health https://api.dccinfotech.com/api/health https://admin.dccinfotech.com; do
  C=$(curl -s -o /dev/null -w "%{http_code}" --connect-timeout 10 "$URL" 2>/dev/null || echo 000)
  if [ "$C" = "200" ]; then log "HTTPS OK: $URL"; else warn "HTTPS $C for $URL (may need a moment)"; fi
done

CRON="0 3 * * * certbot renew --quiet --webroot --webroot-path $WEBROOT && docker compose -f $APP_DIR/docker-compose.prod.yml restart nginx"
(crontab -l 2>/dev/null | grep -v "certbot renew"; echo "$CRON") | crontab -
log "Auto-renewal cron installed"

echo -e "\n${GREEN}${BOLD}╔══════════════════════════════════════════════╗"
echo "║   ✅ SSL complete — site is live              ║"
echo "╚══════════════════════════════════════════════╝${NC}"
echo -e "  🌐 https://dccinfotech.com"
echo -e "  🛠  https://admin.dccinfotech.com"
echo -e "  🔌 https://api.dccinfotech.com/api/health\n"
