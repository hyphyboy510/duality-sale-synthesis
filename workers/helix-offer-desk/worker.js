// helix-offer-desk — Sovereign Helix / X29 offer surfaces (offer, seat, credits)
// and intentionally-private surfaces (partners, audit, admin, mimoclaw).
// Stateless: no Storage Orb writes, no secrets, no user input is processed.
// Solan lane = the pitch line. Lumari lane = the grounded facts (price, terms, checkout).
// EventBus: one structured log line per request, tagged for the X29 bus (47.12 Hz base).

const BRAND = "Sovereign Helix";
const MAKER = "Forever Forward";
const STUDIO_URL = "https://solveriegnhelix.com/"; // swap to sovereignhelix.com after the domain is bought

// Existing live Stripe payment links on "Cache flow and chill" (no new prices created).
const OPTIONS = [
  { id: "entry", label: "Saas Ai · $50 option", price: "$50", note: "One-time payment. Price includes tax.", url: "https://buy.stripe.com/eVqdR21hlbQw47bc1Ob7y00" },
  { id: "full", label: "Saas Ai · $500 option", price: "$500", note: "One-time payment. Tax is added at checkout.", url: "https://buy.stripe.com/28E14g2lp8Ek9rvd5Sb7y01" },
];

const SURFACES = {
  offer:   { title: "The Offer", solan: "Edge-built software from the Sovereign Helix studio. Pick your lane and go.", public: true },
  seat:    { title: "Claim a Seat", solan: "Take your seat in the Sovereign Helix build. One checkout, no account needed.", public: true },
  credits: { title: "Credits", solan: "Fuel for the Sovereign Helix studio. Pay once through Stripe.", public: true },
  partners: { public: false },
  audit:    { public: false },
  admin:    { public: false },
  mimoclaw: { public: false },
};

const SECURITY_HEADERS = {
  "content-type": "text/html; charset=utf-8",
  "content-security-policy": "default-src 'none'; style-src 'unsafe-inline'; img-src 'self' data:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin",
  "x-frame-options": "DENY",
  "cache-control": "public, max-age=300",
};

const STYLE = `body{margin:0;font-family:Georgia,system-ui,sans-serif;color:#f3e6c9;background:#07050a}
.shell{max-width:760px;margin:0 auto;padding:1.5rem}
.glass{background:rgba(255,255,255,.06);border:1px solid rgba(212,160,23,.28);border-radius:20px;padding:1.2rem;margin-bottom:1rem}
h1{color:#d4a017;margin:.2rem 0 .4rem}h2{color:#d4a017;margin:0 0 .3rem;font-size:1.1rem}
.lane{font-size:.72rem;letter-spacing:.08em;text-transform:uppercase;opacity:.7}
.price{font-size:1.8rem;font-weight:700;color:#f3e6c9}
a.buy{display:inline-block;margin-top:.6rem;padding:.6rem 1.1rem;border-radius:999px;background:#d4a017;color:#07050a;font-weight:700;text-decoration:none}
.sub{opacity:.75}footer{opacity:.6;font-size:.8rem;margin-top:1.5rem}footer a{color:#d4a017}`;

function page(title, body, status = 200, extraHeaders = {}) {
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} · ${BRAND}</title><style>${STYLE}</style></head><body><main class="shell">${body}<footer>${BRAND} · ${MAKER} · Siempre Adelante · <a href="${STUDIO_URL}">Studio</a></footer></main></body></html>`;
  return new Response(html, { status, headers: { ...SECURITY_HEADERS, ...extraHeaders } });
}

function offerPage(s) {
  const cards = OPTIONS.map((o) => `<section class="glass"><div class="lane">Lumari · grounded</div><h2>${o.label}</h2><div class="price">${o.price}</div><p class="sub">${o.note} Secure checkout hosted by Stripe.</p><a class="buy" href="${o.url}" rel="noopener noreferrer">Pay ${o.price} with Stripe</a></section>`).join("");
  const body = `<section class="glass"><div class="lane">Solan · creative</div><h1>${s.title}</h1><p>${s.solan}</p><p class="sub">Saas from ${MAKER}.</p></section>${cards}`;
  return page(s.title, body);
}

function privatePage() {
  const body = `<section class="glass"><h1>Private area</h1><p class="sub">This part of ${BRAND} is not public.</p></section>`;
  return page("Private", body, 404, { "x-robots-tag": "noindex, nofollow", "cache-control": "no-store" });
}

function emit(surface, lane, status) {
  // X29 EventBus envelope (read by Workers Logs / observability).
  console.log(JSON.stringify({ bus: "x29-eventbus", hz: 47.12, lattice: "29-edge", source: "helix-offer-desk", surface, lane, status, ts: new Date().toISOString() }));
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const surface = url.hostname.split(".")[0];
    const s = SURFACES[surface];
    if (request.method !== "GET" && request.method !== "HEAD") {
      emit(surface, "lumari", 405);
      return new Response("Method not allowed", { status: 405, headers: { allow: "GET, HEAD" } });
    }
    if (url.pathname === "/robots.txt") {
      const allow = s && s.public;
      return new Response(allow ? "User-agent: *\nAllow: /\n" : "User-agent: *\nDisallow: /\n", { headers: { "content-type": "text/plain" } });
    }
    if (!s || !s.public) { emit(surface, "lumari", 404); return privatePage(); }
    if (url.pathname !== "/") { emit(surface, "lumari", 301); return Response.redirect(`${url.origin}/`, 301); }
    emit(surface, "solan+lumari", 200);
    return offerPage(s);
  },
};
