/* Farmácia Bem Estar, opções 2 e 3: efeitos ao rolar.
   Só marca o que ainda está abaixo da tela (o que já aparece não pisca) e não faz
   nada quando o sistema pede menos movimento. Sem bibliotecas externas. */
(function () {
  "use strict";

  if (!("IntersectionObserver" in window)) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var root = document.documentElement;
  var alvo = document.body.getAttribute("data-revelar-alvos") || "";
  if (!alvo) return;

  root.classList.add("js-anim");

  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.08 }
  );

  var limite = window.innerHeight;
  var grupos = {};
  Array.prototype.slice.call(document.querySelectorAll(alvo)).forEach(function (el) {
    var abaixo = el.getBoundingClientRect().top > limite;
    if (!abaixo) {
      el.classList.add("is-in");
      return;
    }
    /* itens irmãos entram em sequência */
    var pai = el.parentElement;
    var chave = pai ? (pai.__gsaId || (pai.__gsaId = Math.random().toString(36).slice(2))) : "x";
    var n = grupos[chave] = (grupos[chave] || 0) + 1;
    el.style.setProperty("--atraso", Math.min(n - 1, 5) * 90 + "ms");
    el.setAttribute("data-revelar", "");
    io.observe(el);
  });

  /* elementos com efeito próprio (sem o deslocamento padrão) */
  Array.prototype.slice.call(document.querySelectorAll("[data-efeito]")).forEach(function (el) {
    if (el.getBoundingClientRect().top <= limite) {
      el.classList.add("is-in");
    } else {
      io.observe(el);
    }
  });
})();
