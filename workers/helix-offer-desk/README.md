# helix-offer-desk

Live Cloudflare Worker `helix-offer-desk` (account ForeverForward). Source of truth is **this folder** inside `hyphyboy510/duality-sale-synthesis`.

- Public pages: `offer`, `seat`, `credits` (two existing Stripe payment links, $50 and $500 "Saas Ai").
- Private surfaces `partners`, `audit`, `admin`, `mimoclaw`: always 404 + `noindex` + robots Disallow. They are placeholders so those hostnames never show a starter page.
- Stateless: GET/HEAD only, no secrets, no bindings, no user input processed.
- X29 mapping: Solan lane = pitch line, Lumari lane = grounded facts (price, terms, checkout), EventBus = one structured log line per request tagged for the 47.12 Hz base.
- `worker.js` here is byte-identical to the script deployed on 2026-11-30 05:46 UTC (first version).
- When `sovereignhelix.com` exists: change `STUDIO_URL` in `worker.js` and the `routes` in `wrangler.jsonc`.
- Undo/rollback: re-point the 7 routes back to `helix-vibe-admin` (see ops CHANGELOG-2026-11-29).
