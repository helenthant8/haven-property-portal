# Property Portal classroom deployment

Open [the public demo](http://178.128.110.23). **HTTP is unencrypted.** Use fictional data and a disposable password for each Guest or Owner account. Local demo logins are disabled.

1. **Provision** one Ubuntu 24.04 Basic Droplet in Singapore with an existing SSH key. The 2 vCPU, 4 GB, 80 GB plan costs $0.03571/hour, capped at $24/month for compute. Skip backups, monitoring and firewall setup.

   ```sh
   # For a new class only. The current droplet already exists.
   doctl compute droplet create property-portal-class --region sgp1 \
     --size s-2vcpu-4gb --image ubuntu-24-04-x64 --ssh-keys "$SSH_KEY_ID" --wait
   ```

2. **Build** with Node 24, `npm ci` and `npm run build`. Serve `frontend/dist` with Nginx. Install and build the backend on Linux for native SQLite support. Keep local databases, uploads and secrets off the server.
3. **Initialize** a private backend `.env` with production mode, a fresh cookie secret, `FRONTEND_ORIGIN=http://178.128.110.23`, `HOST=127.0.0.1`, `PORT=3000` and `DATABASE_URL=file:/var/lib/portal/portal.db`. From `backend/`, run `npx prisma migrate deploy`, then `npm run db:seed` once on the empty database.
4. **Publish** the API as the unprivileged `portal` systemd service. Serve HTTP on port 80 using the droplet’s public IPv4 address. Proxy `/api/` and `/uploads/` to Express, and fall back to `index.html` for React routes. For this HTTP demo only, add `proxy_cookie_flags portal_session nosecure httponly samesite=lax;` to the Nginx proxy location so sign-in works.
5. **Test** [health](http://178.128.110.23/api/v1/health), search, a listing and sign-in from outside the server.
6. **After class**, verify the ID with `doctl compute droplet get 632679339`, then run `doctl compute droplet delete 632679339` and confirm. Destruction stops compute charges and permanently removes SQLite and uploaded files.

## HTTPS later

The demo uses no domain or reserved IP. Certificate renewal is paused. To switch to HTTPS, configure a valid certificate and renewal, remove the classroom cookie override, set the HTTPS frontend origin and redirect HTTP to HTTPS. Rotate the cookie secret to invalidate HTTP sessions and restart the API. Discard classroom data before any real use.
