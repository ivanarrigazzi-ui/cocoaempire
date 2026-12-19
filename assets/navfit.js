/* Menú que nunca se pega al logo (Iván, 17-dic-2026): en cuanto el menú de arriba
   («Who we are», «Where it grows»…) no cabe con aire entre el logo y los botones de la derecha,
   se esconde y salen las tres rayas junto a WhatsApp. Se mide de verdad en cada anchura,
   en vez de esperar a un corte fijo (antes, 960 px), para que nunca se solape ni se parta en dos líneas. */
(function () {
  var h = document.querySelector("header"), bar = h && h.querySelector(".bar"),
      nav = bar && bar.querySelector("nav.main"), logoA = bar && bar.querySelector("a:first-child"),
      act = bar && bar.querySelector(".hactions");
  if (!nav || !logoA || !act) return;
  var css = document.createElement("style");
  css.id = "navfit";
  css.textContent =
    "header .bar>a:first-child,header .bar>nav.main,header .bar>.hactions{flex-shrink:0}header .bar>a:first-child img.logo{width:auto;max-width:none}" +
    "nav.main a{white-space:nowrap}" +
    "header.nav-tight nav.main{display:none!important}" +
    "header.nav-tight .mnav-b{display:flex!important}" +
    "header.nav-tight .hactions .wx{border-radius:0!important}" +
    /* con el menú escondido, las tres rayas abren el panel en cualquier anchura (antes solo ≤960 px) */
    "html.nav-tight-on .mnav{display:flex!important}";
  document.head.appendChild(css);
  var AIRE = 32; /* px mínimos de aire a cada lado del menú */
  function right(el) {
    var r = el.getBoundingClientRect().right;
    var extra = el.querySelectorAll(".xm-txt, .xm-bola");
    for (var i = 0; i < extra.length; i++) r = Math.max(r, extra[i].getBoundingClientRect().right);
    return r;
  }
  /* 19-dic: se mide el hueco TOTAL entre logo (con «Merry Christmas») y botones, y el menú se centra
     en ese hueco; antes se medía cada lado por separado y se escondía aunque cupiera. */
  function check() {
    h.classList.remove("nav-tight");
    nav.style.transform = "";
    if (getComputedStyle(nav).display === "none") { tight(false); return; } /* ya escondido por su propio corte */
    /* si no cabe, primero se junta el menú (espacio entre opciones 30, 24 y 20 px); solo después, tres rayas */
    var pasos = ["", "30px", "24px", "20px"], n, l = right(logoA), r = act.getBoundingClientRect().left, libre;
    for (var i = 0; i < pasos.length; i++) {
      pasos[i] ? nav.style.setProperty("gap", pasos[i], "important") : nav.style.removeProperty("gap");
      n = nav.getBoundingClientRect(); libre = r - l - n.width;
      if (libre >= 2 * AIRE) break;
    }
    if (libre < 2 * AIRE) { nav.style.removeProperty("gap"); h.classList.add("nav-tight"); tight(true); return; }
    var dx = Math.round(l + libre / 2 - n.left);
    if (dx) nav.style.transform = "translateX(" + dx + "px)";
    tight(false);
  }
  function tight(on) { document.documentElement.classList.toggle("nav-tight-on", on && innerWidth > 960); }
  function later() { check(); }
  addEventListener("resize", later);
  if (window.ResizeObserver) new ResizeObserver(later).observe(bar);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(later);
  addEventListener("load", later);
  check();
})();
