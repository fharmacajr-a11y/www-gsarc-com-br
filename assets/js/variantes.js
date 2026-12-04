/* GSA · opções de layout dentro do cartão do modelo (home e /modelos/)
   Um li.model-item com data-variantes='[{"nome","curto","demo","img","imgm"}, ...]' ganha
   setas e bolinhas abaixo do texto. Trocar a opção troca a miniatura e o link de
   "Ver demonstração". Sem JS, o cartão continua mostrando e abrindo a opção 1. */
(function () {
  "use strict";
  var SETA_ANT = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M15 6l-6 6 6 6"/></svg>';
  var SETA_PROX = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9 6l6 6-6 6"/></svg>';

  Array.prototype.slice.call(document.querySelectorAll("[data-variantes]")).forEach(function (item) {
    var lista;
    try {
      lista = JSON.parse(item.getAttribute("data-variantes"));
    } catch (e) {
      return;
    }
    var media = item.querySelector(".model-item__media");
    var img = item.querySelector(".model-item__media img");
    var fonte = item.querySelector(".model-item__media source");
    var demo = item.querySelector(".model-item__demo");
    var titulo = item.querySelector(".model-item__title");
    if (!lista || lista.length < 2 || !media || !img || !demo) return;
    var modelo = titulo ? titulo.textContent.trim() : "modelo";
    var oculto = demo.querySelector(".visually-hidden");
    var atual = 0;

    var caixa = document.createElement("div");
    caixa.className = "variantes";
    caixa.setAttribute("role", "group");
    caixa.setAttribute("aria-label", "Opções de layout do modelo " + modelo);

    var nome = document.createElement("p");
    nome.className = "variantes__nome";
    nome.setAttribute("aria-live", "polite");

    var ant = document.createElement("button");
    ant.type = "button";
    ant.className = "carrossel-nav__btn variantes__seta";
    ant.setAttribute("aria-label", "Opção de layout anterior");
    ant.innerHTML = SETA_ANT;

    var prox = document.createElement("button");
    prox.type = "button";
    prox.className = "carrossel-nav__btn variantes__seta";
    prox.setAttribute("aria-label", "Próxima opção de layout");
    prox.innerHTML = SETA_PROX;

    var bolinhas = document.createElement("span");
    bolinhas.className = "variantes__bolinhas";
    var botoes = lista.map(function (v, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "variantes__bolinha";
      b.setAttribute("aria-label", v.nome);
      b.addEventListener("click", function () { ir(i); });
      bolinhas.appendChild(b);
      return b;
    });

    var rotulo = document.createElement("span");
    rotulo.className = "variantes__rotulo";
    rotulo.setAttribute("aria-hidden", "true");

    caixa.appendChild(ant);
    var meio = document.createElement("span");
    meio.className = "variantes__meio";
    meio.appendChild(rotulo);
    meio.appendChild(bolinhas);
    caixa.appendChild(meio);
    caixa.appendChild(prox);
    if (titulo) titulo.parentNode.insertBefore(nome, titulo);
    // tablet e computador: faixa colada embaixo da imagem, dentro da moldura;
    // celular: abaixo do texto, antes de "Ver demonstração"
    var acoes = item.querySelector(".model-item__actions");
    var moldura = item.querySelector(".model-item__media .browser") || media;
    var largo = window.matchMedia("(min-width: 600px)");
    var posicionar = function () {
      if (largo.matches || !acoes) moldura.appendChild(caixa);
      else acoes.parentNode.insertBefore(caixa, acoes);
    };
    posicionar();
    if (largo.addEventListener) largo.addEventListener("change", posicionar);
    else if (largo.addListener) largo.addListener(posicionar);
    item.classList.add("tem-variantes");

    // carrega as outras miniaturas quando o cartão chega perto da tela
    var pre = function () {
      lista.forEach(function (v) {
        var i = new Image();
        i.src = window.matchMedia("(max-width: 599px)").matches && v.imgm ? v.imgm : v.img;
      });
    };
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (ents) {
        if (ents[0].isIntersecting) { pre(); io.disconnect(); }
      }, { rootMargin: "200px" });
      io.observe(item);
    }

    function ir(i, inicio) {
      atual = (i + lista.length) % lista.length;
      var v = lista[atual];
      if (!inicio) {
        img.src = v.img;
        if (fonte && v.imgm) fonte.srcset = v.imgm;
      }
      demo.href = v.demo;
      if (oculto) oculto.textContent = " do modelo " + modelo + ", " + v.nome.toLowerCase();
      nome.textContent = v.nome;
      rotulo.textContent = v.curto || v.nome;
      botoes.forEach(function (b, j) { b.setAttribute("aria-pressed", j === atual ? "true" : "false"); });
    }
    ant.addEventListener("click", function () { ir(atual - 1); });
    prox.addEventListener("click", function () { ir(atual + 1); });
    ir(0, true);
  });
})();
