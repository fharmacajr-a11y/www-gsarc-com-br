/* GSA · carrossel de modelos (home e /modelos/)
   Um [data-carrossel] com uma trilha .grupo__grid, setas [data-carrossel-prev]/[data-carrossel-next]
   e a posição [data-carrossel-pos] (01–03 / 06). As setas andam uma "página". */
(function () {
  Array.prototype.slice.call(document.querySelectorAll("[data-carrossel]")).forEach(function (grupo) {
    var trilho = grupo.querySelector(".grupo__grid");
    var nav = grupo.querySelector("[data-carrossel-nav]");
    var prev = grupo.querySelector("[data-carrossel-prev]");
    var next = grupo.querySelector("[data-carrossel-next]");
    var pos = grupo.querySelector("[data-carrossel-pos]");
    if (!trilho || !nav) return;
    function pad(n) { return (n < 10 ? "0" : "") + n; }
    function visiveis() {
      return Array.prototype.slice.call(trilho.children).filter(function (li) { return li.offsetParent !== null; });
    }
    function passo() {
      var itens = visiveis();
      if (itens.length < 2) return trilho.clientWidth;
      return itens[1].offsetLeft - itens[0].offsetLeft;
    }
    function sync() {
      var itens = visiveis();
      var max = trilho.scrollWidth - trilho.clientWidth;
      var sobra = max > 2;
      nav.hidden = !sobra;
      grupo.classList.toggle("tem-carrossel", sobra);
      if (!sobra) return;
      var p = passo() || 1;
      var porVez = Math.max(1, Math.round(trilho.clientWidth / p));
      var primeiro = Math.min(itens.length - porVez, Math.round(trilho.scrollLeft / p));
      var ultimo = Math.min(itens.length, primeiro + porVez);
      pos.textContent = pad(primeiro + 1) + (ultimo > primeiro + 1 ? "–" + pad(ultimo) : "") + " / " + pad(itens.length);
      prev.disabled = trilho.scrollLeft <= 2;
      next.disabled = trilho.scrollLeft >= max - 2;
    }
    function anda(dir) {
      var p = passo() || trilho.clientWidth;
      var porVez = Math.max(1, Math.round(trilho.clientWidth / p));
      var reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      trilho.scrollBy({ left: dir * p * porVez, behavior: reduz ? "auto" : "smooth" });
    }
    prev.addEventListener("click", function () { anda(-1); });
    next.addEventListener("click", function () { anda(1); });
    var t = 0;
    trilho.addEventListener("scroll", function () { if (!t) t = window.requestAnimationFrame(function () { t = 0; sync(); }); }, { passive: true });
    window.addEventListener("resize", sync);
    if (window.MutationObserver) {
      /* o filtro de formato esconde modelos: volta ao começo e recalcula */
      new MutationObserver(function () { trilho.scrollLeft = 0; sync(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-formato", "data-filtro"] });
    }
    sync();
  });
})();
