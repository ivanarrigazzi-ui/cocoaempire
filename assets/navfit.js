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
    "header.nav-tight .hactions .wx{border-radius:0!important}";
  document.head.appendChild(css);
  var AIRE = 32; /* px mínimos de aire a cada lado del menú */
  function right(el) {
    var r = el.getBoundingClientRect().right;
    var extra = el.querySelectorAll(".xm-txt, .xm-bola");
    for (var i = 0; i < extra.length; i++) r = Math.max(r, extra[i].getBoundingClientRect().right);
    return r;
  }
  function check() {
    h.classList.remove("nav-tight");
    if (getComputedStyle(nav).display === "none") return; /* ya escondido por su propio corte */
    var n = nav.getBoundingClientRect();
    if (n.left - right(logoA) < AIRE || act.getBoundingClientRect().left - n.right < AIRE) h.classList.add("nav-tight");
  }
  function later() { check(); }
  addEventListener("resize", later);
  if (window.ResizeObserver) new ResizeObserver(later).observe(bar);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(later);
  addEventListener("load", later);
  check();
})();
