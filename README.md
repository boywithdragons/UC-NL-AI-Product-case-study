# Urban Company - From Customer Discovery to Product Validation

An end-to-end AI Product Management case study connecting Voice-of-Customer discovery, AI-assisted opportunity prioritization, and a personalized 90-day home care planner.

**Live case study:** https://boywithdragons.github.io/UC-NL-AI-Product-case-study/  
**Discovery Dashboard (live):** https://boywithdragons.github.io/UC_NL-VoC-Opportunity-Solution-Tree/  
**Home Care Planner (live):** https://boywithdragons.github.io/UC_NL-AI-MVP/

> Independent portfolio case study by Aditya Kumar. Not affiliated with or endorsed by Urban Company.

## What this project demonstrates
- **Customer discovery:** Multi-source VoC signals (YouTube, Reddit, Google Play, Apple App Store, configured/internal documents where available) organized into an Opportunity Solution Tree.
- **AI-assisted synthesis:** Gemini used in the discovery pipeline to structure unstructured feedback into product signals.
- **Product judgment:** Clear split between AI (unstructured synthesis) and rule-based MVP (explainable planning).
- **MVP prototyping:** A live 90-day Home Care Planner that generates a plan from user inputs.
- **Measurement mindset:** North Star metric, supporting metrics, experiment design, and an illustrative impact model (no fabricated results).

## The two original projects (preserved)
| Project | Live | Repo | Role in case study |
|---|---|---|---|
| Discovery Dashboard (VoC + OST) | https://boywithdragons.github.io/UC_NL-VoC-Opportunity-Solution-Tree/ | https://github.com/boywithdragons/UC_NL-VoC-Opportunity-Solution-Tree | Evidence, synthesis, prioritization |
| Home Care Planner MVP | https://boywithdragons.github.io/UC_NL-AI-MVP/ | https://github.com/boywithdragons/UC_NL-AI-MVP | Solution hypothesis / MVP |

This case-study repo is a **standalone wrapper**. It embeds the live apps via iframe and does **not** modify the original repositories.

## Architecture (actual)
- **Discovery repo:** Node scripts collect VoC (Apify collectors) → Gemini extraction (`scripts/llm/geminiExtractor.mjs`) → OST snapshot / sheet-backed data → React+Vite dashboard on GitHub Pages.
- **Planner repo:** Static HTML/CSS/JS rule-based planner → optional Google Apps Script endpoint → Google Sheets.
- **This repo:** React+Vite case-study site on GitHub Pages + optional Cloudflare Worker for error reporting to Telegram.

## Key product decisions (summary)
- Use **Gemini** for messy, unstructured feedback synthesis; use **rules** for the planner MVP to keep it explainable, fast, and cheap.
- Keep both original apps as independent deployments to preserve working demos and integrations.
- Label impact as **proposed/illustrative** unless measured.

## Error reporting (real, optional)
The site includes an error popup with a reference ID and a "Report it to Aditya" action.
- Frontend: `src/components/ErrorProvider.tsx`
- Backend: `backend/worker` (Cloudflare Worker) forwards sanitized reports to Telegram.
- No secrets in frontend. Configure secrets in Worker environment.

### Telegram setup (summary)
1. Create a bot with @BotFather and copy the bot token.
2. Get your chat ID (send a message to the bot and use `getUpdates`, or use a chat ID helper).
3. Deploy the worker (`backend/worker`) and set secrets:
   - `TELEGRAM_BOT_TOKEN`
   - `TELEGRAM_CHAT_ID`
   - optional `GEMINI_API_KEY` and `ENABLE_AI_DIAGNOSTICS=true`
4. Set `VITE_ERROR_REPORT_ENDPOINT` (GitHub repo variable) to the worker `/report` URL.

See `docs/TELEGRAM_SETUP.md` and `docs/DEPLOYMENT.md`.

## Local development
```bash
npm install
npm run dev
```
Build:
```bash
npm run build
npm run preview
```

## Repo structure
- `src/content/` — editable case-study content (single source of truth)
- `src/components/` — UI + embed + error reporting
- `src/pages/` — case study, discovery embed, planner embed
- `backend/worker/` — Cloudflare Worker for Telegram reporting
- `.github/workflows/deploy-pages.yml` — GitHub Pages deploy

## Limitations / honesty
- No production business metrics or A/B results are claimed. The calculator is illustrative.
- The planner is rule-based (by design for MVP). The discovery pipeline uses Gemini (per repo code).
- Iframe embedding shows the real live apps but cross-origin internals cannot be inspected by this wrapper.

## Author
**Aditya Kumar** — AI Product Manager & GenAI Builder  
Portfolio: https://boywithdragons.github.io/Portfolio/  
GitHub: https://github.com/boywithdragons  
LinkedIn (verified from portfolio config): https://www.linkedin.com/in/boywithdragons/
