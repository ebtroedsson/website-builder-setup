# Deploying FactorNexa on your own infrastructure

Two supported paths: Docker Compose (recommended — the app, its runtime, and its
migrations are all pinned together) or plain Node + systemd + Nginx on a bare VPS.
Both end up in the same place: a Node process listening on port 3000 behind a
TLS-terminating reverse proxy, with the SQLite database and uploaded documents
on a persistent volume/disk that survives redeploys.

Read this fully before your first deploy — steps 2 and 3 (secrets, persistent
storage) are the ones that are expensive to get wrong after you have real
customer data in the system.

## 1. Get a server and a domain

Any VPS with a couple GB of RAM works (DigitalOcean, Hetzner, Linode, your own
hardware). Point a DNS A record at it before requesting a TLS certificate.

## 2. Set secrets

Copy `.env.example` to `.env` and fill in:

- `SESSION_SECRET` — generate with `openssl rand -hex 32`. This hashes session
  tokens before they're stored; treat it like a password. Rotating it logs
  every user out (all existing session hashes stop matching).
- `MAX_UPLOAD_BYTES` — leave the default unless you need bigger documents.

Do not commit `.env`. It's already gitignored.

## 3. Persistent storage

The app's entire state is the SQLite database file plus the `uploads`
directory — back both up together (an upload record in the DB pointing at a
file that no longer exists is a broken reference). In both deploy paths
below, that state lives outside the application code so a redeploy (which
replaces the code) doesn't touch it:

- **Docker Compose**: a named volume (`factornexa_data`) mounted at `/data`,
  containing `/data/app.db` and `/data/uploads/`.
- **systemd**: a `data/` directory under the app's working directory, kept out
  of the deploy (see step 4b).

Back up that directory/volume on a schedule. For anything beyond
single-server use, swap `DATABASE_URL` for a real Postgres instance (see the
architecture notes in `README.md`) — SQLite is fine for one server, not for
multiple app instances writing concurrently.

## 4a. Deploy path: Docker Compose (recommended)

```bash
git clone <your-repo-url> factornexa
cd factornexa
cp .env.example .env   # fill in SESSION_SECRET as above
docker compose up -d --build
```

This builds the image (`Dockerfile`), runs `prisma migrate deploy`
automatically on container start (`docker-entrypoint.sh`), and serves the app
on `127.0.0.1:3000` per `docker-compose.yml`. Check it came up:

```bash
docker compose ps
curl -f http://localhost:3000/api/health
```

To ship a code update:

```bash
git pull
docker compose up -d --build
```

The `factornexa_data` volume is untouched by this — your database and
uploads persist across rebuilds.

## 4b. Deploy path: systemd (no Docker)

```bash
sudo useradd --system --create-home factornexa
sudo mkdir -p /opt/factornexa
sudo chown factornexa:factornexa /opt/factornexa
sudo -u factornexa git clone <your-repo-url> /opt/factornexa
cd /opt/factornexa
sudo -u factornexa npm ci
sudo -u factornexa cp .env.example .env   # fill in SESSION_SECRET
```

Point storage at a directory that survives redeploys instead of the default
`./uploads`/`./prisma/dev.db` inside the checkout:

```bash
sudo -u factornexa mkdir -p /opt/factornexa/data/uploads
```

Add to `/opt/factornexa/.env`:

```
DATABASE_URL="file:/opt/factornexa/data/app.db"
UPLOAD_DIR="/opt/factornexa/data/uploads"
```

Build and migrate, then install the service:

```bash
sudo -u factornexa npm run build
sudo -u factornexa npx prisma migrate deploy
sudo cp deploy/factornexa.service /etc/systemd/system/factornexa.service
sudo systemctl daemon-reload
sudo systemctl enable --now factornexa
sudo systemctl status factornexa
```

To ship a code update: `git pull`, `npm ci`, `npm run build`,
`npx prisma migrate deploy`, `sudo systemctl restart factornexa`.

## 5. TLS and reverse proxy

The app itself only speaks plain HTTP on port 3000 — put Nginx (or Caddy)
in front for TLS. `deploy/nginx.conf.example` is a starting point:

```bash
sudo apt install nginx certbot python3-certbot-nginx
sudo cp deploy/nginx.conf.example /etc/nginx/sites-available/factornexa
sudo ln -s /etc/nginx/sites-available/factornexa /etc/nginx/sites-enabled/
sudo certbot --nginx -d factornexa.example.com
sudo systemctl reload nginx
```

This matters beyond convenience: the app sets its session cookie as `Secure`
whenever `NODE_ENV=production` (see `lib/session.ts`), so browsers will
refuse to send it back over plain HTTP — login will silently appear broken
without TLS in front.

**Do not expose port 3000 directly to the internet.** Rate limiting on the
login/register/apply endpoints (`lib/rateLimit.ts`) trusts the
`X-Forwarded-For` header to key its buckets; that header is only trustworthy
when Nginx is the sole entry point setting it, as configured in
`nginx.conf.example`.

## 6. Smoke test after every deploy

```bash
curl -f https://factornexa.example.com/api/health
```

Then in a browser: submit a test application, register a portal account,
confirm it's linked, and upload/download a test document. This exercises the
database, session cookies, and file storage in one pass.
