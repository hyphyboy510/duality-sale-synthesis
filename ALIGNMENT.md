# ALIGNMENT — duality-sale-synthesis

> Added by the Swarm Coordinator repo-alignment pass, 2026-12-01 (America/Los_Angeles). Documentation only; no code behavior changes.

| Field | Value |
|---|---|
| Canonical repo | `hyphyboy510/duality-sale-synthesis` (branch `main`) |
| Cloudflare account | ForeverForward (`d51e2866aa3dbe6170822ed213a6bc00`) |
| Worker | `duality-sale-synthesis` (Workflow `sale-structure-workflow`, Analytics Engine dataset `duality_sale_events`). **Not deployed yet**: no Worker with this name exists in the account. First CI run after the secrets are added will create it. |
| Domain / URL | none yet. This repo also hosts `workers/helix-offer-desk/` (see below), which is served on `offer|seat|credits|partners|audit|admin|mimoclaw.solveriegnhelix.com`. |
| Repo vs. deployed (checked 2026-12-01) | REPO ONLY (never deployed). The offer-desk code in `workers/helix-offer-desk/` is byte-identical to the live `helix-offer-desk` Worker. |

## Role
Canonical **sale-engine** repo (Solan idea synthesis + Lumari structured sale execution). The live sale Workers `idea-synthesis-automation` and `sales-workflow-iteration` have their own repos today and are near-copies of this template; folding them in here is a follow-up decision for Anthony, not done in this PR.

## `workers/helix-offer-desk/`
Source for the live `helix-offer-desk` Worker (public offer/seat/credits pages with the two existing Stripe links; private surfaces return 404 + noindex). It has its own `wrangler.jsonc` and is **not** deployed by the root CI workflow. Deploy it deliberately with `npx wrangler deploy --config workers/helix-offer-desk/wrangler.jsonc` or add a second workflow later.

## Rules for bots and humans (no drift)

1. **Edit here, in place.** This repo is the one canonical source for the Worker above. Do not start a new repo, a `-v2`, a `-copy` or a `-public` mirror for the same app. Open a branch + PR against `main` instead.
2. **Deploy only from `main` through CI** (`.github/workflows/deploy.yml`). Do not paste code into the Cloudflare dashboard. If someone must hot-fix in the dashboard, copy the deployed script back into this repo in the same day.
3. **Before changing a Worker, diff it against what is live** (download the deployed script and compare) so the repo never silently falls behind the deployed code.
4. **Keep the Solan / Lumari lanes intact.** Solan = the creative / pitch lane. Lumari = the grounded / audit lane. A change that touches one lane should say how the other lane still checks it.
5. **No secrets in this repo.** CI needs two repository secrets: `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` (`d51e2866aa3dbe6170822ed213a6bc00`, account ForeverForward).
6. **Domain move:** `solveriegnhelix.com` is moving to `sovereignhelix.com` (not yet registered as of 2026-12-01). Update routes and canonical URLs only after that domain exists.

Full map of every Worker and repo: `REPO-MAP.md` in the Sovereign Helix ops folder (copied into the PR description).
