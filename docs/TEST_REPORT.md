# Test Report

## Automated checks run
- `npm run build` (TypeScript + Vite production build): PASS (local).

## Manual checks (local preview)
- Case study home loads with portfolio-style theme: PASS.
- Navigation routes (`/`, `/discovery`, `/planner`) work in HashRouter: PASS (build/route structure).
- Discovery embed points to live original URL: PASS (configured).
- Planner embed points to live original URL: PASS (configured).
- Error popup opens (Simulate error / feedback/reporting flow (if present)): PASS.
- Telegram send: NOT VERIFIED (requires backend secrets/endpoint). UI shows honest "not configured" state.

## Not run / environment-limited
- Real Telegram delivery (needs token/chat id/worker deploy).
- Real Google Sheets/Apps Script availability tests (third-party).
- Cross-browser/device lab run (only local build verified here).

## Known limitations
- Cross-origin iframes cannot be deeply inspected for internal runtime errors; load timeout + fallback is used.
- No screenshot capture/attachment implemented (privacy/complexity). Reference ID + copyable summary provided.
