# Infrastructure Guide
**Project:** DCC Infotech — MERN Stack Rebuild  
**Version:** 1.0 | **Date:** June 2026  

---

## 1. Infrastructure Overview

| Component | Service | Spec | Region |
|-----------|---------|------|--------|
| API Server | DigitalOcean Droplet | 4GB RAM / 2 vCPU / 80GB SSD | Bangalore (BLR1) |
| Public Frontend | Vercel | Pro plan | Global Edge CDN |
| Admin Panel | Vercel | Pro plan | Global Edge CDN |
| Database | MongoDB Atlas M10 | 3-node replica / 10GB / Daily backup | Mumbai (ap-south-1) |
| File Storage | Cloudinary Starter | 25GB storage / CDN | Global |
| Email Delivery | SendGrid Free | 100 emails/day | Global |
| DNS | Domain Registrar | Standard DNS | — |
| SSL | Let's Encrypt | Auto-renew via Certbot | — |
| Monitoring | UptimeRobot | Free plan (5-min checks) | Global |

---

## 2. Server Setup (DigitalOcean Ubuntu 22.04)

### 2.1 Initial Server Setup
```bash
# 1. Create non-root user
adduser deploy
usermod -aG sudo deploy
# Add SSH public key
mkdir -p /home/deploy/.ssh
echo "<your-public-key>" >> /home/deploy/.ssh/authorized_keys
chmod 700 /home/deploy/.ssh && chmod 600 /home/deploy/.ssh/authorized_keys

# 2. Harden SSH
nano /etc/ssh/sshd_config
  PasswordAuthentication no
  PermitRootLogin no
  AllowUsers deploy
systemctl restart ssh

# 3. Firewall
ufw allow 22
ufw allow 80
ufw allow 443
ufw enable
ufw status
```

### 2.2 Install Node.js 20 LTS
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
node --version  # v20.x.x
npm --version   # 10.x.x
```

### 2.3 Install PM2
```bash
npm install -g pm2
pm2 startup systemd -u deploy --hp /home/deploy
# Run the output command to enable PM2 on boot
```

### 2.4 Install Nginx
```bash
sudo apt install nginx -y
sudo systemctl enable nginx
sudo systemctl start nginx
```

### 2.5 Install Certbot
```bash
sudo apt install certbot python3-certbot-nginx -y
```

---

## 3. Nginx Configuration

### 3.1 API Server
```nginx
# /etc/nginx/sites-available/api.dccinfotech.com
limit_req_zone $binary_remote_addr zone=api:10m rate=10r/s;
limit_req_zone $binary_remote_addr zone=login:10m rate=1r/3s;

server {
    listen 443 ssl http2;
    server_name api.dccinfotech.com;

    ssl_certificate     /etc/letsencrypt/live/api.dccinfotech.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/api.dccinfotech.com/privkey.pem;
    include /etc/letsencrypt/options-ssl-nginx.conf;
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem;

    # Security headers
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains; preload" always;
    add_header X-Content-Type-Options    "nosniff" always;
    add_header X-Frame-Options           "DENY" always;
    add_header Referrer-Policy           "strict-origin-when-cross-origin" always;

    # Gzip
    gzip on;
    gzip_types application/json text/plain;

    # Request size limit
    client_max_body_size 10m;

    # Rate limiting
    location /api/ {
        limit_req zone=api burst=20 nodelay;
        proxy_pass         http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header   Upgrade    $http_upgrade;
        proxy_set_header   Connection 'upgrade';
        proxy_set_header   Host       $host;
        proxy_set_header   X-Real-IP  $remote_addr;
        proxy_set_header   X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_cache_bypass $http_upgrade;
        proxy_read_timeout 60s;
    }

    location /api/auth/login {
        limit_req zone=login burst=3 nodelay;
        proxy_pass http://localhost:5000;
    }
}

server {
    listen 80;
    server_name api.dccinfotech.com;
    return 301 https://$host$request_uri;
}
```

```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/api.dccinfotech.com /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

### 3.2 SSL Certificate
```bash
sudo certbot --nginx -d api.dccinfotech.com
# Certbot auto-adds SSL config and sets up cron renewal
crontab -l  # verify: 0 12 * * * certbot renew --quiet
```

---

## 4. Application Deployment

### 4.1 Clone and Configure
```bash
cd /var/www
sudo git clone https://github.com/your-org/dcc-infotech-mern.git
sudo chown -R deploy:deploy dcc-infotech-mern
cd dcc-infotech-mern/server
npm ci --omit=dev
cp .env.example .env
nano .env   # Fill in all required values
chmod 600 .env
```

### 4.2 PM2 Ecosystem File
```js
// server/ecosystem.config.js
module.exports = {
  apps: [{
    name: 'dcc-api',
    script: './server.js',
    instances: 'max',          // Uses all CPU cores
    exec_mode: 'cluster',
    env: { NODE_ENV: 'development' },
    env_production: { NODE_ENV: 'production' },
    max_memory_restart: '512M',
    error_file: '/var/log/dcc-api/error.log',
    out_file:   '/var/log/dcc-api/out.log',
    log_file:   '/var/log/dcc-api/combined.log',
    time: true,
    watch: false,
  }],
};
```

```bash
mkdir -p /var/log/dcc-api
pm2 start ecosystem.config.js --env production
pm2 save
pm2 status
```

---

## 5. MongoDB Atlas Setup

### 5.1 Cluster Configuration
1. Create M10 cluster in Mumbai (ap-south-1) region
2. Enable automated daily backups (included in M10)
3. Set up database user: `dcc_app` with `readWrite` role on `dccinfotech` database
4. IP Access List: Add VPS static IP only
5. Connection string: `mongodb+srv://dcc_app:<password>@cluster0.xxxxx.mongodb.net/dccinfotech`

### 5.2 Performance Settings
- Enable Performance Advisor (M10 included)
- Set slow query threshold: 100ms
- Enable Atlas Data Explorer for admin queries

---

## 6. Vercel Deployment

### 6.1 Frontend (client/)
```bash
cd client
vercel --prod
# Set environment variables in Vercel dashboard:
#   VITE_API_URL = https://api.dccinfotech.com/api
#   VITE_GOOGLE_MAPS_API_KEY = xxx
#   VITE_GA4_MEASUREMENT_ID = G-XXXXXXXX
```

### 6.2 Admin Panel (admin/)
```bash
cd admin
vercel --prod
# Set:
#   VITE_API_URL = https://api.dccinfotech.com/api
```

### 6.3 Vercel Project Settings
- **Root Directory:** `client` (or `admin`)
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm ci`
- **Framework Preset:** Vite
- **Node.js Version:** 20.x

---

## 7. DNS Configuration

| Type | Name | Value | TTL |
|------|------|-------|-----|
| A | @ | Vercel IP | 3600 |
| CNAME | www | cname.vercel-dns.com | 3600 |
| CNAME | admin | cname.vercel-dns.com | 3600 |
| A | api | <DigitalOcean VPS IP> | 3600 |
| MX | @ | mail provider | 3600 |
| TXT | @ | v=spf1 include:sendgrid.net ~all | 3600 |
