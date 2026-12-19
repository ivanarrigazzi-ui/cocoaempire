/* Bolita de idioma (Iván, 19-dic-2026): EN / ES / 中文. Guarda la elección en la cookie ce_lang
   (1 año), que manda sobre la detección por IP de functions/_middleware.js. */
(function () {
  var d = document, p = location.pathname, mm = p.match(/^\/(es|zh)(\/|$)/), cur = mm ? mm[1] : "en", es = cur === "es";
  var L = [["en", "English", "EN"], ["es", "Español", "ES"], ["zh", "中文", "中文"]];
  function to(lang) {
    var q = (mm ? p.replace(/^\/(es|zh)(\/|$)/, "/") : p).replace(/\.html$/, "") || "/";
    if (lang !== "en") q = "/" + lang + q;
    return q + location.search + location.hash;
  }
  function pick(lang) {
    d.cookie = "ce_lang=" + lang + "; path=/; max-age=31536000; SameSite=Lax";
    var u = to(lang); if (u !== p + location.search + location.hash) location.href = u; else close();
  }
  var css = d.createElement("style");
  css.textContent = ".lg-w{position:relative;display:inline-flex;align-items:center;margin-right:10px;font-family:Inter,system-ui,sans-serif}" +
    ".lg-b{display:inline-flex;align-items:center;gap:5px;height:30px;padding:0 10px;border:1px solid rgba(14,73,56,.28);border-radius:999px;background:rgba(255,255,255,.7);color:#0E4938;font:600 11.5px/1 Inter,system-ui,sans-serif;letter-spacing:.04em;cursor:pointer}" +
    ".lg-b:hover{border-color:#0E4938}.lg-b svg{width:15px;height:15px}" +
    ".lg-m{position:absolute;top:36px;right:0;min-width:140px;background:#fff;border:1px solid #D3DAD6;border-radius:10px;padding:5px;box-shadow:0 10px 30px rgba(14,73,56,.14);z-index:9999;display:none}" +
    ".lg-w.on .lg-m{display:block}.lg-m button{display:flex;justify-content:space-between;width:100%;border:0;background:none;padding:8px 10px;border-radius:7px;font:500 13px Inter,system-ui,sans-serif;color:#1B2B25;cursor:pointer;text-align:left}" +
    ".lg-m button:hover{background:#F1F6F3}.lg-m button.cur{font-weight:700;color:#0E4938}.lg-m button.cur:after{content:'✓'}" +
        ".lg-w.fx{position:fixed;left:16px;bottom:16px;z-index:9998;margin:0}.lg-w.fx .lg-b{width:auto;padding:0 10px;height:32px;background:#fff;box-shadow:0 4px 14px rgba(0,0,0,.18)}.lg-w.fx .lg-t{display:inline}.lg-w.fx .lg-m{top:auto;bottom:36px;left:0;right:auto}";
  d.head.appendChild(css);
  var w = d.createElement("div"); w.className = "lg-w";
  w.innerHTML = '<button type="button" class="lg-b" aria-haspopup="true" aria-label="' + ({ es: "Idioma", zh: "语言" }[cur] || "Language") + '">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.9 5.6 3.9 9s-1.3 6.4-3.9 9c-2.6-2.6-3.9-5.6-3.9-9S9.4 5.6 12 3z"/></svg>' +
    '<span class="lg-t">' + L.filter(function (x) { return x[0] === cur; })[0][2] + '</span></button><div class="lg-m" role="menu">' +
    L.map(function (x) { return '<button type="button" data-l="' + x[0] + '"' + (x[0] === cur ? ' class="cur"' : "") + '>' + x[1] + '</button>'; }).join("") + '</div>';
  function close() { w.classList.remove("on"); }
  w.querySelector(".lg-b").addEventListener("click", function (e) { e.stopPropagation(); w.classList.toggle("on"); });
  w.querySelectorAll(".lg-m button").forEach(function (b) { b.addEventListener("click", function () { pick(b.getAttribute("data-l")); }); });
  d.addEventListener("click", close);
  // En móvil (≤600 px) la cabecera no tiene sitio: la bolita va fija abajo a la izquierda.
  var mq = window.matchMedia("(max-width:600px)");
  function mount() {
    var h = d.querySelector("#hdr .hactions");
    if (h && !mq.matches) { w.classList.remove("fx"); h.insertBefore(w, h.firstChild); }
    else { w.classList.add("fx"); d.body.appendChild(w); }
  }
  if (mq.addEventListener) mq.addEventListener("change", mount);
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", mount); else mount();
})();
