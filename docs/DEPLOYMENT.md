# Deployment

## Frontend (GitHub Pages)
1. Create a public repo named `UC-AI-Product-Case-Study` under `boywithdragons`.
2. Push this project to `main`.
3. In repo settings: Pages → Source = **GitHub Actions**.
4. (Optional) Add repo variable `VITE_ERROR_REPORT_ENDPOINT` for Telegram reporting.
5. The workflow `.github/workflows/deploy-pages.yml` builds and deploys on push.

Vite base is set to `/UC-NL-AI-Product-case-study/` for correct asset paths.

## Backend (Cloudflare Worker)
See `docs/TELEGRAM_SETUP.md`. Deploy from `backend/worker` with Wrangler.
Keep secrets in Cloudflare secrets, never in the frontend.

## Post-deploy verification
- Open case study URL and confirm nav routes work on refresh (HashRouter).
- Confirm Discovery embed loads the live original app.
- Confirm Planner embed loads the live original app.
- Confirm "Open original" links work.
- Confirm error popup opens and (if configured) Telegram receives a report.
