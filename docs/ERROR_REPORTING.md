# Error Reporting

## What it captures (sanitized)
- Reference ID, app name/URL, category, severity
- Message, optional stack/source/component (truncated/redacted)
- Browser/OS/device/viewport, timestamps (IST/UTC), page URL
- Optional user comment

## What it does NOT capture
- No secrets/tokens/API keys
- No form field values from the embedded apps
- No automatic screenshots (not implemented; would require consent + careful masking). Manual screenshot can be shared by the user when contacting Aditya.

## Flow
Frontend popup -> POST JSON to Cloudflare Worker (`/report`) -> validation + redaction + rate limit -> rule-based diagnosis (+ optional Gemini) -> Telegram `sendMessage`.

## Fallback behavior
- If endpoint not configured or send fails, UI shows an honest failure message and keeps the reference ID.
- Original app links remain available.
