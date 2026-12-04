/* ==========================================================================
   GSA · /modelos/ · filtro da galeria (script só desta página, depois do main.js)

   - O grupo vem da âncora e o formato vem de ?formato=. Os chips atualizam
     o endereço com history.replaceState e só oferecem formatos do grupo ativo.
   - As fileiras de chips têm rolagem lateral quando necessário; as bordas esmaecem quando
     há mais chips daquele lado e o chip ativo é trazido para a vista.
   - Barra fixa (.filter-bar de site.css): .is-stuck na barra e
     .has-stuck-bar no <html> enquanto ela gruda sob o cabeçalho (a sombra
     passa do cabeçalho para a barra); ao trocar o filtro com a barra
     grudada, a página volta ao começo da galeria. A altura dela vai para
     --filtro-h (a âncora #grupo para logo abaixo da barra).
   Sem JavaScript: todos os grupos aparecem e os chips ficam escondidos.
   ========================================================================== */
(function () {
  "use strict";

  var root = document.documentElement;
  var galeria = document.querySelector("[data-galeria]");
  if (!galeria) return;

  var row = galeria.querySelector("[data-filtro-chips]");
  var formatRow = galeria.querySelector("[data-filtro-formatos]");
  var bar = galeria.querySelector("[data-filtro-barra]");
  var top = galeria.querySelector(".filtro__topo");
  var result = galeria.querySelector("[data-filtro-resultado]");
  var header = document.querySelector("[data-header]");
  if (!row || !formatRow || !bar || !top) return;

  var ALL = "todos";
  var chips = Array.from(row.querySelectorAll("[data-filter]"));
  var formatChips = Array.from(formatRow.querySelectorAll("[data-formato-filtro]"));
  var values = chips.map(function (chip) {
    return chip.dataset.filter;
  });
  var groups = Array.from(galeria.querySelectorAll("[data-grupo]"), function (section) {
    return {
      section: section,
      count: section.querySelector(".grupo__count"),
      cards: Array.from(section.querySelectorAll("[data-formatos]"), function (card) {
        return { element: card, formats: card.dataset.formatos.split(/\s+/) };
      })
    };
  });
  var transportAndDistribution = galeria.querySelector(".catalogo__par--dt");
  var rows = [row, formatRow];
  var activeGroup = ALL;
  var activeFormat = ALL;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function motion(smooth) {
    return smooth && !reduceMotion.matches ? "smooth" : "auto";
  }

  /* valor do filtro no endereço, ou null se o # não for de um grupo (#conteudo, #topo...) */
  function valueFromHash() {
    var hash = window.location.hash.replace(/^#/, "");
    try {
      hash = decodeURIComponent(hash);
    } catch (error) {
      return null;
    }
    hash = hash.toLowerCase();
    return values.indexOf(hash) !== -1 ? hash : null;
  }

  function formatFromUrl() {
    return new URLSearchParams(window.location.search).get("formato") || ALL;
  }

  /* ------------------------------------------------------------------------
     Fileira de chips com rolagem (celular)
     ------------------------------------------------------------------------ */
  function syncEdges(row) {
    var max = row.scrollWidth - row.clientWidth;
    row.classList.toggle("tem-mais-esq", row.scrollLeft > 2);
    row.classList.toggle("tem-mais-dir", row.scrollLeft < max - 2);
  }

  /* traz o chip para a vista quando ele está escondido ou sob o esmaecimento */
  function revealChip(row, chip, smooth) {
    if (!chip || row.scrollWidth <= row.clientWidth + 1) return;
    var box = row.getBoundingClientRect();
    var rect = chip.getBoundingClientRect();
    var margin = 56;
    if (rect.left >= box.left + margin && rect.right <= box.right - margin) return;
    var max = row.scrollWidth - row.clientWidth;
    var left = row.scrollLeft + (rect.left + rect.width / 2) - (box.left + box.width / 2);
    left = Math.max(0, Math.min(max, left));
    if (row.scrollTo) row.scrollTo({ left: left, behavior: motion(smooth) });
    else row.scrollLeft = left;
  }

  function revealActiveChips(smooth) {
    rows.forEach(function (row) {
      syncEdges(row);
      revealChip(row, row.querySelector('[aria-pressed="true"]'), smooth);
    });
  }

  /* ------------------------------------------------------------------------
     Barra fixa
     ------------------------------------------------------------------------ */
  function headerBottom() {
    return header ? header.getBoundingClientRect().bottom : 0;
  }

  /* a barra está abaixo do lugar dela no fluxo: está grudada sob o cabeçalho */
  function isStuck() {
    return top.getBoundingClientRect().bottom < bar.getBoundingClientRect().top - 0.5;
  }

  /* altura real da barra (uma ou duas fileiras de chips, zoom, fonte do
     sistema): o scroll-margin dos grupos usa --filtro-h */
  var barHeight = 0;
  function syncBarHeight() {
    var height = Math.round(bar.getBoundingClientRect().height);
    if (!height || height === barHeight) return;
    barHeight = height;
    root.style.setProperty("--filtro-h", height + "px");
  }

  var ticking = false;
  function syncStuck() {
    ticking = false;
    var stuck = isStuck();
    bar.classList.toggle("is-stuck", stuck);
    root.classList.toggle("has-stuck-bar", stuck);
  }
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(syncStuck);
  }

  /* rola até o começo da galeria (a barra no lugar dela, logo abaixo do cabeçalho) */
  function scrollToGallery(smooth, force) {
    var target = window.pageYOffset + top.getBoundingClientRect().bottom - headerBottom();
    if (force || window.pageYOffset > target + 1) {
      window.scrollTo({ top: Math.max(0, target), behavior: motion(smooth) });
    }
  }

  /* ------------------------------------------------------------------------
     Filtro
     ------------------------------------------------------------------------ */
  function modelCount(count) {
    return count + (count === 1 ? " modelo" : " modelos");
  }

  function apply(value, format, smooth) {
    activeGroup = values.indexOf(value) === -1 ? ALL : value;
    var available = new Set([ALL]);
    groups.forEach(function (group) {
      if (activeGroup !== ALL && group.section.dataset.grupo !== activeGroup) return;
      group.cards.forEach(function (card) {
        card.formats.forEach(function (option) { available.add(option); });
      });
    });
    activeFormat = available.has(format) ? format : ALL;

    if (activeGroup === ALL) root.removeAttribute("data-filtro");
    else root.setAttribute("data-filtro", activeGroup);
    root.toggleAttribute("data-formato", activeFormat !== ALL);

    chips.forEach(function (chip) {
      chip.setAttribute("aria-pressed", String(chip.dataset.filter === activeGroup));
    });
    formatChips.forEach(function (chip) {
      chip.hidden = !available.has(chip.dataset.formatoFiltro);
      chip.setAttribute("aria-pressed", String(chip.dataset.formatoFiltro === activeFormat));
    });

    var total = 0;
    groups.forEach(function (group) {
      var matchesGroup = activeGroup === ALL || group.section.dataset.grupo === activeGroup;
      var count = 0;
      group.cards.forEach(function (card) {
        var matchesFormat = activeFormat === ALL || card.formats.includes(activeFormat);
        card.element.hidden = !matchesFormat;
        if (matchesGroup && matchesFormat) count++;
      });
      group.section.hidden = count === 0;
      if (group.count) group.count.textContent = modelCount(count);
      total += count;
    });
    if (transportAndDistribution) {
      transportAndDistribution.hidden = !transportAndDistribution.querySelector("[data-grupo]:not([hidden])");
    }

    var text = activeFormat === ALL ? chips[values.indexOf(activeGroup)].dataset.result : modelCount(total);
    if (result && result.textContent !== text) result.textContent = text;

    revealActiveChips(smooth);
    syncBarHeight();
  }

  function writeUrl() {
    if (!window.history || !window.history.replaceState) return;
    var url = new URL(window.location.href);
    if (activeFormat === ALL) url.searchParams.delete("formato");
    else url.searchParams.set("formato", activeFormat);
    url.hash = activeGroup === ALL ? "" : activeGroup;
    try {
      window.history.replaceState(window.history.state, "", url);
    } catch (error) {
      /* endereço não pôde ser gravado (ex.: arquivo local): o filtro funciona mesmo assim */
    }
  }

  chips.concat(formatChips).forEach(function (chip) {
    chip.addEventListener("click", function () {
      var stuck = isStuck();
      apply(chip.dataset.filter || activeGroup, chip.dataset.formatoFiltro || activeFormat, true);
      writeUrl();
      /* com a barra grudada, a lista nova começa logo abaixo dela */
      if (stuck) scrollToGallery(true, false);
    });
  });

  /* links para /modelos/#grupo dentro da própria página (rodapé) e voltar/avançar.
     Endereço sem # = todos (voltar até /modelos/ não deixa o filtro antigo na
     tela). Outros # (#topo, #perguntas...) não mexem no filtro. Se o filtro
     não muda, a rolagem fica por conta do navegador (pulo da âncora ou
     posição guardada ao voltar). */
  function syncUrl() {
    var value = valueFromHash();
    if (!value) {
      if (window.location.hash.replace(/^#/, "")) return;
      value = ALL;
    }
    var format = formatFromUrl();
    if (value === activeGroup && format === activeFormat) return;
    apply(value, format, false);
    var section = value === ALL ? null : document.getElementById(value);
    if (section && section.scrollIntoView) section.scrollIntoView({ block: "start" });
    else scrollToGallery(false, true);
  }
  window.addEventListener("hashchange", syncUrl);
  window.addEventListener("popstate", syncUrl);

  /* Tab até um chip escondido na fileira: ele vem para a vista */
  rows.forEach(function (row) {
    row.addEventListener("focusin", function (event) {
      revealChip(row, event.target.closest("button:focus-visible"), true);
    });
    row.addEventListener("scroll", function () { syncEdges(row); }, { passive: true });
  });

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", function () {
    rows.forEach(syncEdges);
    syncBarHeight();
    onScroll();
  });
  if (window.ResizeObserver) {
    var observer = new ResizeObserver(function () {
      rows.forEach(syncEdges);
      syncBarHeight();
    });
    rows.forEach(function (row) { observer.observe(row); });
    observer.observe(bar);
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      revealActiveChips(false);
      syncBarHeight();
    });
  }

  /* estado inicial: o endereço manda; sem # de grupo, vale o que o <head> já marcou (ou todos) */
  apply(valueFromHash() || root.getAttribute("data-filtro") || ALL, formatFromUrl(), false);
  syncStuck();
})();
