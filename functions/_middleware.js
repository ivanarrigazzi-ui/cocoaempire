/* Idioma por IP (Iván, 19-dic-2026): la primera visita desde un país hispanohablante va a /es/.
   Si alguien elige idioma con la bolita, la cookie ce_lang manda siempre. Bots, sin redirección. */
const ES_COUNTRIES = new Set(["ES","MX","AR","CO","CL","PE","VE","EC","GT","CU","BO","DO","HN","PY","SV","NI","CR","PA","UY","PR","GQ"]);
const BOT = /bot|crawl|spider|slurp|facebookexternalhit|whatsapp|linkedinbot|embedly|preview/i;

export async function onRequest(ctx) {
  const { request, next, env } = ctx;
  if (request.method !== "GET") return next();
  const url = new URL(request.url);
  const p = url.pathname;
  if (/\.(?!html$)[a-z0-9]+$/i.test(p)) return next();             // archivos (imágenes, js, pdf…)
  if (p === "/es" || p.startsWith("/es/")) return next();             // ya está en español
  if (BOT.test(request.headers.get("User-Agent") || "")) return next();
  const ck = request.headers.get("Cookie") || "";
  const m = ck.match(/(?:^|;\s*)ce_lang=(en|es)\b/);
  const want = m ? m[1] : (ES_COUNTRIES.has(request.cf && request.cf.country) ? "es" : "en");
  if (want !== "es") return next();
  const target = "/es" + (p === "/" ? "/" : p.replace(/\.html$/, ""));
  // Solo si la página existe en español
  const probe = new URL(target === "/es/" ? "/es/index.html" : target + ".html", url);
  const r = await env.ASSETS.fetch(new Request(probe, { method: "GET" }));
  if (r.status >= 400) return next();
  return new Response(null, { status: 302, headers: { Location: target + url.search, "Cache-Control": "private, no-store", "Vary": "Cookie" } });
}
