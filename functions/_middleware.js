/* Idioma por IP (Iván, 19-dic-2026): la primera visita desde un país hispanohablante va a /es/,
   desde China, Hong Kong, Macao, Taiwán o Singapur va a /zh/ (chino simplificado).
   Si alguien elige idioma con la bolita, la cookie ce_lang manda siempre. Bots, sin redirección. */
const ES_COUNTRIES = new Set(["ES","MX","AR","CO","CL","PE","VE","EC","GT","CU","BO","DO","HN","PY","SV","NI","CR","PA","UY","PR","GQ"]);
const ZH_COUNTRIES = new Set(["CN","HK","MO","TW","SG"]);
const BOT = /bot|crawl|spider|slurp|facebookexternalhit|whatsapp|linkedinbot|embedly|preview/i;

export async function onRequest(ctx) {
  const { request, next, env } = ctx;
  if (request.method !== "GET") return next();
  const url = new URL(request.url);
  const p = url.pathname;
  if (/\.(?!html$)[a-z0-9]+$/i.test(p)) return next();             // archivos (imágenes, js, pdf…)
  if (/^\/(es|zh)(\/|$)/.test(p)) return next();                       // ya está en español o chino
  if (BOT.test(request.headers.get("User-Agent") || "")) return next();
  const ck = request.headers.get("Cookie") || "";
  const m = ck.match(/(?:^|;\s*)ce_lang=(en|es|zh)\b/);
  const cc = request.cf && request.cf.country;
  const want = m ? m[1] : (ES_COUNTRIES.has(cc) ? "es" : ZH_COUNTRIES.has(cc) ? "zh" : "en");
  if (want === "en") return next();
  const target = "/" + want + (p === "/" ? "/" : p.replace(/\.html$/, ""));
  // Solo si la página existe en ese idioma
  const probe = new URL(target.endsWith("/") ? target + "index.html" : target + ".html", url);
  const r = await env.ASSETS.fetch(new Request(probe, { method: "GET" }));
  if (r.status >= 400) return next();
  return new Response(null, { status: 302, headers: { Location: target + url.search, "Cache-Control": "private, no-store", "Vary": "Cookie" } });
}
