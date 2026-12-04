/* Farmácia Bem Estar · opção 3 (top): efeitos da página.
   Sem bibliotecas externas. A página fica completa sem JS e com movimento reduzido. */
(function () {
  "use strict";

  var doc = document.documentElement;
  var body = document.body;
  var reduz = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ponteiroFino = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var temIO = "IntersectionObserver" in window;
  var $$ = function (sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  };

  /* ---------------------------------------------------- barra de progresso */
  var barra = document.querySelector("[data-progresso] span");
  var pendente = false;
  var paralaxes = reduz ? [] : $$("[data-paralaxe]");

  function aoRolar() {
    pendente = false;
    var max = doc.scrollHeight - window.innerHeight;
    if (barra) barra.style.transform = "scaleX(" + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ")";
    var vh = window.innerHeight;
    paralaxes.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      var fator = parseFloat(el.getAttribute("data-paralaxe")) || 0;
      var centro = r.top + r.height / 2 - vh / 2;
      el.style.translate = "0 " + (centro * fator).toFixed(1) + "px";
    });
  }
  function pedir() {
    if (!pendente) {
      pendente = true;
      window.requestAnimationFrame(aoRolar);
    }
  }
  window.addEventListener("scroll", pedir, { passive: true });
  window.addEventListener("resize", pedir);
  aoRolar();

  /* ---------------------------------------------------- barra do dia */
  var dia = document.querySelector("[data-dia]");
  if (dia) {
    var horas = {};
    try {
      horas = JSON.parse(body.getAttribute("data-hours") || "{}");
    } catch (e) {
      horas = {};
    }
    var agora = new Date();
    var hoje = horas[agora.getDay()];
    var h = agora.getHours() + agora.getMinutes() / 60;
    var pct = 0;
    if (hoje === "24h") pct = (h / 24) * 100;
    else if (hoje && h >= hoje[0] && h < hoje[1]) pct = ((h - hoje[0]) / (hoje[1] - hoje[0])) * 100;
    var ini = dia.parentNode.querySelector(".dia__ini");
    var fim = dia.parentNode.querySelector(".dia__fim");
    if (hoje && hoje !== "24h") {
      if (ini) ini.textContent = hoje[0] + "h";
      if (fim) fim.textContent = hoje[1] + "h";
    }
    var aplicar = function () {
      dia.style.width = pct.toFixed(1) + "%";
    };
    if (temIO && !reduz) {
      var ioDia = new IntersectionObserver(function (ents) {
        if (ents[0].isIntersecting) {
          aplicar();
          ioDia.disconnect();
        }
      });
      ioDia.observe(dia);
    } else {
      aplicar();
    }
  }

  /* ---------------------------------------------------- carrossel */
  $$("[data-carrossel3]").forEach(function (c) {
    var trilho = c.querySelector("[data-trilho]");
    var slides = $$(".carrossel__slide", c);
    var dots = $$("[data-slide]", c);
    if (!trilho || !slides.length) return;
    var atual = 0;

    function marcar(i) {
      atual = i;
      dots.forEach(function (d, j) {
        if (j === i) d.setAttribute("aria-current", "true");
        else d.removeAttribute("aria-current");
      });
    }
    function ir(i) {
      i = (i + slides.length) % slides.length;
      trilho.scrollTo({ left: slides[i].offsetLeft - slides[0].offsetLeft, behavior: reduz ? "auto" : "smooth" });
      marcar(i);
    }
    var ant = c.querySelector("[data-ant]");
    var prox = c.querySelector("[data-prox]");
    if (ant) ant.addEventListener("click", function () { ir(atual - 1); });
    if (prox) prox.addEventListener("click", function () { ir(atual + 1); });
    dots.forEach(function (d, j) {
      d.addEventListener("click", function () { ir(j); });
    });

    var espera = null;
    trilho.addEventListener("scroll", function () {
      clearTimeout(espera);
      espera = setTimeout(function () {
        var base = trilho.scrollLeft + slides[0].offsetLeft;
        var melhor = 0;
        var dist = Infinity;
        slides.forEach(function (s, j) {
          var dd = Math.abs(s.offsetLeft - base);
          if (dd < dist) { dist = dd; melhor = j; }
        });
        marcar(melhor);
      }, 90);
    }, { passive: true });
    marcar(0);

    if (reduz) return;
    var parado = false;
    var visivel = false;
    var pausa = function () { parado = true; };
    var segue = function () { parado = false; };
    c.addEventListener("mouseenter", pausa);
    c.addEventListener("mouseleave", segue);
    c.addEventListener("focusin", pausa);
    c.addEventListener("focusout", segue);
    c.addEventListener("touchstart", pausa, { passive: true });
    if (temIO) {
      new IntersectionObserver(function (ents) { visivel = ents[0].isIntersecting; }, { threshold: 0.4 }).observe(c);
    }
    setInterval(function () {
      if (!parado && visivel && !document.hidden) ir(atual + 1);
    }, 6000);
  });

  /* A partir daqui, só movimento. */
  if (reduz || !temIO) return;

  /* ---------------------------------------------------- revelar ao rolar */
  $$(".bento__item").forEach(function (el, i) {
    el.setAttribute("data-sobe", "");
    el.style.setProperty("--atraso", (i % 4) * 110 + "ms");
  });
  doc.classList.add("js-anim3");
  var vh0 = window.innerHeight;
  var ioSobe = new IntersectionObserver(function (ents) {
    ents.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add("is-in");
        ioSobe.unobserve(e.target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  $$("[data-sobe]").forEach(function (el) {
    if (el.getBoundingClientRect().top < vh0) el.classList.add("is-in");
    else ioSobe.observe(el);
  });

  /* ---------------------------------------------------- contadores */
  var ioConta = new IntersectionObserver(function (ents) {
    ents.forEach(function (e) {
      if (!e.isIntersecting) return;
      ioConta.unobserve(e.target);
      var el = e.target;
      var alvo = parseInt(el.getAttribute("data-conta"), 10);
      var de = parseInt(el.getAttribute("data-de") || "0", 10);
      var t0 = null;
      var dur = 1400;
      function passo(t) {
        if (t0 === null) t0 = t;
        var p = Math.min(1, (t - t0) / dur);
        var ease = 1 - Math.pow(1 - p, 3);
        el.textContent = String(Math.round(de + (alvo - de) * ease));
        if (p < 1) window.requestAnimationFrame(passo);
      }
      el.textContent = String(de);
      window.requestAnimationFrame(passo);
    });
  }, { threshold: 0.6 });
  $$("[data-conta]").forEach(function (el) { ioConta.observe(el); });

  /* ---------------------------------------------------- conversa da entrega */
  var passos = $$("[data-passo]");
  var bolhas = $$("[data-bolha]");
  if (passos.length && bolhas.length) {
    doc.classList.add("js-chat");
    var ativar = function (n) {
      passos.forEach(function (p, j) { p.classList.toggle("is-ativo", j === n); });
      bolhas.forEach(function (b, j) { b.classList.toggle("is-on", j <= n); });
    };
    var ioPasso = new IntersectionObserver(function (ents) {
      ents.forEach(function (e) {
        if (e.isIntersecting) ativar(parseInt(e.target.getAttribute("data-passo"), 10));
      });
    }, { rootMargin: "-40% 0px -45% 0px" });
    passos.forEach(function (p) { ioPasso.observe(p); });
    // Se a seção já passou do topo (ex.: link direto), mostra a conversa inteira.
    if (passos[passos.length - 1].getBoundingClientRect().bottom < 0) ativar(passos.length - 1);
  }

  if (!ponteiroFino) return;

  /* ---------------------------------------------------- inclinação dos cartões */
  $$("[data-tilt]").forEach(function (el) {
    el.addEventListener("pointermove", function (ev) {
      var r = el.getBoundingClientRect();
      var x = (ev.clientX - r.left) / r.width - 0.5;
      var y = (ev.clientY - r.top) / r.height - 0.5;
      el.style.transitionDelay = "0ms";
      el.style.transform = "perspective(900px) rotateX(" + (-y * 6).toFixed(2) + "deg) rotateY(" + (x * 6).toFixed(2) + "deg) translateY(-4px)";
    });
    el.addEventListener("pointerleave", function () {
      el.style.transform = "";
    });
  });

  /* ---------------------------------------------------- botões magnéticos */
  $$("[data-ima]").forEach(function (el) {
    el.addEventListener("pointermove", function (ev) {
      var r = el.getBoundingClientRect();
      var x = ev.clientX - (r.left + r.width / 2);
      var y = ev.clientY - (r.top + r.height / 2);
      el.style.translate = (x * 0.18).toFixed(1) + "px " + (y * 0.25).toFixed(1) + "px";
    });
    el.addEventListener("pointerleave", function () {
      el.style.translate = "";
    });
  });
})();
