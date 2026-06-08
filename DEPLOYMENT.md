# DCC Infotech — Deployment

One-command Docker deployment for the full stack:

| Service | Container | Domain | Internal port |
|--------|-----------|--------|---------------|
| Public site (client SPA) | `dcc-client` | `dccinfotech.com`, `www.` | 80 |
| Admin panel (admin SPA)  | `dcc-admin`  | `admin.dccinfotech.com`   | 80 |
| REST API (Express)       | `dcc-api`    | `api.dccinfotech.com`     | 5000 |
| MongoDB 7                | `dcc-mongo`  | internal only             | 27017 |
| Nginx reverse proxy + TLS| `dcc-nginx`  | :80 / :443                | — |

MongoDB runs **inside Docker** (persistent `mongo_data` volume) — no Atlas / IP-whitelist needed. To use Atlas instead, set `MONGO_URI` in `server/.env.production` and you can ignore the `mongo` service.

## Prerequisites
- Ubuntu 22.04 server (≥ 2 GB RAM) with a public IP
- DNS **A records** → server IP for: `dccinfotech.com`, `www.dccinfotech.com`, `admin.dccinfotech.com`, `api.dccinfotech.com`

## Deploy (one step)
```bash
git clone <your-repo> && cd DDL_Project
sudo bash scripts/deploy.sh
```
This installs Docker, firewall, swap, generates Mongo + JWT secrets, builds all images, starts everything on **HTTP**, seeds the DB, and enables auto-start on reboot.

> Before/at the prompt, fill **Cloudinary** + **SMTP** keys in `server/.env.production` (image uploads & email need them).

## Enable HTTPS (after DNS resolves to the server)
```bash
sudo bash scripts/ssl-setup.sh
```
Issues Let's Encrypt certs for all four hostnames, switches nginx to HTTPS, and installs an auto-renewal cron.

## Everyday commands
```bash
docker compose -f docker-compose.prod.yml ps           # status
docker compose -f docker-compose.prod.yml logs -f api  # API logs
docker compose -f docker-compose.prod.yml restart api  # restart a service
docker compose -f docker-compose.prod.yml up -d --build # rebuild & redeploy
docker compose -f docker-compose.prod.yml exec api node scripts/seed.js  # re-seed
```

## Update / redeploy after code changes
```bash
git pull
docker compose -f docker-compose.prod.yml up -d --build
```

## Notes
- Frontend API URL is baked at build time (`PUBLIC_API_URL`, default `https://api.dccinfotech.com/api`). Change it in the root `.env` and rebuild client/admin.
- Secrets live in `server/.env.production` and root `.env` — both are git-ignored; never commit real keys.
- Default seeded admin login comes from `server/scripts/seed.js`.
