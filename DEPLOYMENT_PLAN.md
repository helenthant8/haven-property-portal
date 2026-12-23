# Haven classroom deployment plan

## Target

- One Ubuntu 24.04 Basic Droplet, 2 vCPUs / 4 GiB RAM / 80 GiB SSD: **$24/month** (about $0.03571/hour; taxes/extra services may add cost).
- Use Singapore (`sgp1`) first; use Sydney (`syd1`) if Singapore capacity or the selected size is unavailable. Both regions currently support Basic Droplets.
- Keep the Vite frontend, Express API, and SQLite database on this server. Nginx serves the frontend and proxies `/api/v1` to Express on loopback. Store SQLite at a stable path such as `/var/lib/haven/haven.db`.
- Public access by the Droplet's assigned public IPv4 address over HTTP; no domain or Reserved IP is needed for this temporary deployment. The public IPv4 may change if the Droplet is replaced or deleted.
- HTTPS is deferred. The API currently sets `Secure` on session cookies whenever `NODE_ENV=production`, so sign-in and other authenticated flows will not work over HTTP as configured. Public browsing and the health endpoint can be tested. To test authenticated flows, make cookie security an explicit deployment setting and disable it only for this temporary HTTP demo; traffic and credentials are then exposed in transit, so use throwaway accounts and data. Restore secure cookies when HTTPS is added.

## Fast runbook

1. Install `doctl`, add an SSH public key to the DigitalOcean account, then authenticate and check live region/size availability:

   ```sh
   doctl auth init
   doctl compute region list
   doctl compute size list --format Slug,Memory,VCPUs,PriceMonthly
   doctl compute image list-distribution
   doctl compute ssh-key list
   ```

2. Create the single server (replace the SSH fingerprint; change `sgp1` to `syd1` if needed):

   ```sh
   doctl compute droplet create haven-classroom \
     --region sgp1 --size s-2vcpu-4gb --image ubuntu-24-04-x64 \
     --ssh-keys <SSH_KEY_FINGERPRINT> --wait
   doctl compute droplet get haven-classroom --format PublicIPv4
   ```

3. SSH in. Install Node.js 22 LTS, Nginx, and build tools; create a dedicated `haven` service user and `/var/lib/haven` owned by it. Clone the project and install dependencies with `npm ci` in `backend/` and `frontend/`.

4. Configure the API environment outside the repository: `NODE_ENV=production`, `PORT=4000`, `FRONTEND_ORIGIN=http://<DROPLET_IPV4>`, and `DATABASE_URL=file:/var/lib/haven/haven.db`. Generate Prisma, apply committed migrations with `npx prisma migrate deploy`, and build the API with `npm run build`. Do not run the seed script on the public server: its documented demo accounts use a public, shared password. Create fresh throwaway accounts for the class.

5. Build the frontend with `VITE_API_BASE_URL=/api/v1` (Vite embeds this at build time). Configure Nginx to serve `frontend/dist` over HTTP and proxy `/api/v1` to `127.0.0.1:4000`. Run the API under systemd as the `haven` user, with automatic restart and its environment file readable only by that user. Open the site at `http://<DROPLET_IPV4>`.

6. Verify public browsing and the API health endpoint (`http://<DROPLET_IPV4>/api/v1/health`). If the cookie setting has been deliberately changed for this HTTP-only demo, verify sign-in and listing operations using throwaway accounts. When class testing is over, remove the Droplet to stop ongoing charges:

   ```sh
   doctl compute droplet delete haven-classroom --force
   ```

This is a single-server classroom deployment, so an OS/server failure takes the app offline and local SQLite data is lost with the Droplet. It intentionally omits backups, restore, monitoring, firewall, and HTTPS setup as requested. The monthly figure covers the Droplet only.

## DigitalOcean references

- [Droplet pricing](https://www.digitalocean.com/pricing/droplets)
- [Regional availability and region slugs](https://docs.digitalocean.com/platform/regional-availability/)
- [Create a Droplet with doctl](https://docs.digitalocean.com/products/droplets/how-to/create/)
- [doctl Droplet create reference](https://docs.digitalocean.com/reference/doctl/reference/compute/droplet/create/)
