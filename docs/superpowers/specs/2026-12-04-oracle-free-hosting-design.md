# TO-DO backend on Oracle Cloud Always Free

## Intent

Restore hosted sign-in without a recurring hosting charge, using the available local data because the expired Railway trial prevents exporting the current database.

## Approaches

- Render Free plus TiDB Starter: managed services and simpler setup, but the backend sleeps when idle and the database is only MySQL compatible.
- Oracle Cloud Always Free VM: run the existing Spring Boot backend and MySQL together with Docker Compose. More server administration is required. The user chose this approach.

## Design

Create one Always Free eligible Ampere A1 VM in the account's home region, within the free CPU, memory, and storage limits. Run the existing backend and MySQL containers; keep MySQL on a persistent Docker volume and expose only the HTTPS reverse proxy. Use a stable DNS name and TLS certificate for the API. Keep database and admin credentials outside Git. Import the best available local database copy after comparing its date and records with the November 24 Railway SQL backup, then verify accounts and task counts. Existing browser sessions will need a fresh sign-in.

Point Vercel's `API_ORIGIN` at the new HTTPS API and redeploy the frontend. Verify the public `/api/auth/csrf`, sign-in, authenticated `/api/auth/me`, and task retrieval through the Vercel origin. Keep the Railway project and volume intact until the new site is verified.

## Constraints and risks

The current Railway data cannot be exported while its trial is expired. Work created after the chosen local copy may be missing. Oracle may reclaim an idle Always Free VM, and free capacity can be unavailable in the home region. Avoid resources outside Always Free limits. VM provisioning requires an Oracle Cloud account and the user's sign-in or account registration; any legal terms or payment details are handled by the user. Back up the MySQL data after migration and before future changes.
