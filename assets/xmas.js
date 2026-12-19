/* Navidad 2026 (Iván, 17-dic-2026): nieve solo alrededor del logo (arriba a la izquierda, se difumina), la 2.ª «o» de «cocoa» es una bola
   con lacito que se balancea y «Merry Christmas» manuscrito bajo el logo.
   Se apaga sola a partir del 7-ene-2027 (para quitarlo del todo: borrar este archivo y su <script>). */
(function () {
  if (new Date() >= new Date("2027-01-07T00:00:00+03:00")) return;
  var a = document.querySelector("header .bar > a:first-child"), img = a && a.querySelector("img.logo");
  if (!img) return;

  var f = document.createElement("link");
  f.rel = "stylesheet";
  f.href = "https://fonts.googleapis.com/css2?family=Dancing+Script:wght@600&display=swap";
  document.head.appendChild(f);

  var css = document.createElement("style");
  css.id = "xmas";
  css.textContent =
    "header .bar>a:first-child img.logo{width:auto;max-width:none}header .bar>a:first-child{flex-shrink:0;position:relative;display:inline-block;--u:calc(var(--h,38px)/157)}" +
    ".xm-bola{position:absolute;left:calc(var(--u)*389);top:calc(var(--u)*-110);width:calc(var(--u)*86);height:calc(var(--u)*200);transform-origin:50% 0;animation:xmSw 3.2s ease-in-out infinite;pointer-events:none}" +
    ".xm-bola i{position:absolute;left:50%;top:0;width:1px;height:calc(var(--u)*108);background:linear-gradient(rgba(217,180,90,0),#d9b45a);transform:translateX(-50%)}" +
    ".xm-bola u{position:absolute;left:calc(var(--u)*29);top:calc(var(--u)*104);width:calc(var(--u)*28);height:calc(var(--u)*14);border-radius:2px 2px 1px 1px;background:linear-gradient(90deg,#8a6a22,#f3d58a,#9a7a2c)}" +
    ".xm-bola svg{position:absolute;left:calc(var(--u)*13);top:calc(var(--u)*86);width:calc(var(--u)*60);height:calc(var(--u)*34)}" +
    ".xm-bola b{position:absolute;left:0;top:calc(var(--u)*115);width:calc(var(--u)*86);height:calc(var(--u)*86);border-radius:50%;background:radial-gradient(circle at 34% 30%,#ffb3b3 0,#f0485a 14%,#c3142b 45%,#7a0715 85%);box-shadow:0 2px 5px rgba(0,0,0,.45);overflow:hidden}" +
    ".xm-bola b:after{content:'';position:absolute;inset:0;background:linear-gradient(115deg,transparent 40%,rgba(255,255,255,.35) 50%,transparent 60%);background-size:250% 100%;animation:xmSh 3.2s ease-in-out infinite}" +
    ".xm-txt{position:absolute;right:calc(var(--u)*-175);top:calc(var(--u)*128);font:600 calc(var(--u)*80)/1 'Dancing Script',cursive;color:#f3d58a;white-space:nowrap;transform:rotate(-7deg);text-shadow:0 1px 3px rgba(0,0,0,.5);pointer-events:none}" +
    "@media (max-width:520px){.xm-txt{right:calc(var(--u)*-30)}}@media (max-width:340px){.xm-txt{right:0;font-size:calc(var(--u)*70)}}" +
    "@keyframes xmSw{0%,100%{transform:rotate(2.2deg)}50%{transform:rotate(-2.2deg)}}" +
    "@keyframes xmSh{0%,100%{background-position:100% 0}50%{background-position:0 0}}" +
    ".xm-snow{position:absolute;left:calc(var(--u)*-170);top:calc(var(--h)*-0.75);width:calc(var(--u)*900);height:calc(var(--h)*2.4);pointer-events:none;-webkit-mask-image:radial-gradient(ellipse 50% 50% at 50% 42%,#000 45%,transparent 100%);mask-image:radial-gradient(ellipse 50% 50% at 50% 42%,#000 45%,transparent 100%)}" +
    "@media (prefers-reduced-motion:reduce){.xm-bola,.xm-bola b:after{animation:none}.xm-snow{display:none}}";
  document.head.appendChild(css);

  var bola = document.createElement("span");
  bola.className = "xm-bola";
  bola.setAttribute("aria-hidden", "true");
  bola.innerHTML = '<i></i><svg viewBox="0 0 60 34"><path d="M30 24C16 4 2 6 5 18c2 8 14 9 25 6z" fill="#c8182f"/><path d="M30 24C44 4 58 6 55 18c-2 8-14 9-25 6z" fill="#c8182f"/><path d="M28 24l-9 10 6-1 4-6zM32 24l9 10-6-1-4-6z" fill="#9e0e20"/><ellipse cx="30" cy="24" rx="5" ry="4.5" fill="#e0263d"/><path d="M10 14c4-4 10-2 15 6" stroke="rgba(255,255,255,.4)" stroke-width="1.5" fill="none"/></svg><u></u><b></b>';
  var txt = document.createElement("span");
  txt.className = "xm-txt";
  txt.setAttribute("aria-hidden", "true");
  var lg = document.documentElement.lang || "";
  txt.textContent = /^es/i.test(lg) ? "Feliz Navidad" : /^zh/i.test(lg) ? "圣诞快乐" : "Merry Christmas";
  a.appendChild(bola);
  a.appendChild(txt);
  function fit() { a.style.setProperty("--h", (img.offsetHeight || 38) + "px"); }
  if (window.ResizeObserver) new ResizeObserver(fit).observe(img); addEventListener("resize", fit);
  img.complete ? fit() : img.addEventListener("load", fit);

  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var c = document.createElement("canvas");
  c.className = "xm-snow";
  a.insertBefore(c, a.firstChild);
  var x = c.getContext("2d"), dpr = Math.min(devicePixelRatio || 1, 2), W, H, fl = [];
  function rs() { W = c.width = Math.max(1, c.clientWidth * dpr); H = c.height = Math.max(1, c.clientHeight * dpr); for (var k = 0; k < fl.length; k++) { fl[k].x = Math.random() * W; fl[k].y = Math.random() * H; } }
  rs(); if (window.ResizeObserver) new ResizeObserver(rs).observe(c); else addEventListener("resize", rs);
  var n = 70;
  for (var k = 0; k < n; k++) fl.push({ x: Math.random() * W, y: Math.random() * H, r: (Math.random() * 2.6 + 1.2) * dpr, v: Math.random() * 0.35 + 0.2, d: Math.random() * 6.28, o: Math.random() * 0.25 + 0.75 });
  (function t() {
    {
      x.clearRect(0, 0, W, H);
      for (var k = 0; k < fl.length; k++) {
        var p = fl[k];
        p.y += p.v * dpr; p.d += 0.01; p.x += Math.sin(p.d) * 0.35 * dpr;
        if (p.y > H + 5) { p.y = -5; p.x = Math.random() * W; }
        var g = x.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        g.addColorStop(0, "rgba(255,255,255," + p.o + ")"); g.addColorStop(0.55, "rgba(255,255,255," + (p.o * 0.85) + ")"); g.addColorStop(1, "rgba(255,255,255,0)");
        x.fillStyle = g; x.beginPath(); x.arc(p.x, p.y, p.r, 0, 6.28); x.fill();
      }
    }
    requestAnimationFrame(t);
  })();
})();
