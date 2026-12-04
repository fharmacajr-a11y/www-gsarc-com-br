/* Menus que abrem (home e modelos): o botão fica com a largura da lista,
   e a lista abre exatamente embaixo dele, com as pontas alinhadas. */
(function () {
  var menus = document.querySelectorAll("[data-tipo-menu], [data-formato-menu]");
  if (!menus.length) return;
  function ajustar() {
    Array.prototype.forEach.call(menus, function (d) {
      var s = d.querySelector("summary");
      var p = d.querySelector(".tipo-menu__painel, .formato-menu__painel");
      if (!s || !p) return;
      s.style.minWidth = "";
      var aberto = d.open;
      if (!aberto) d.open = true;
      p.style.width = "max-content";
      var w = Math.ceil(p.getBoundingClientRect().width);
      p.style.width = "";
      if (!aberto) d.open = false;
      if (s.getBoundingClientRect().width < w) s.style.minWidth = w + "px";
    });
  }
  ajustar();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(ajustar);
  var t;
  window.addEventListener("resize", function () { clearTimeout(t); t = setTimeout(ajustar, 150); });
})();
