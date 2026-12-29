# ROADMAP — site da GSA (gsarc.com.br)

Atualizado em: 2026-12-29

## Seção 1 — Fila aprovada

Itens aprovados pelo dono, em ordem de execução. Ao fechar a trilha atual, o Cérebro puxa o próximo item daqui sem precisar parar.

### 1. Teste automático básico

- Objetivo: pegar link quebrado, imagem faltando e arquivo interno exposto em toda rodada.
- Entrega: um script em Node na raiz, sem dependências, com dois modos. Local: links internos, âncoras, imagens, CSS e JS das páginas. Site ou prévia: páginas em 200 e testes de bloqueio. O script ganha uma linha no `_redirects`, e os testes de bloqueio passam de 21 para 22 (12 em 404 e 10 em 200).
- Como testar: passa no site atual e falha quando um link, uma imagem e um bloqueio são quebrados de propósito em uma cópia temporária.
- Fora do item: console, CSP e aparência continuam conferidos no navegador.

### 2. Remoção das sobras técnicas

- Objetivo: tirar do repositório o que nenhuma página do site usa.
- Entrega:
  - Remover `modelos/arquitetura/`, `assets/css/tailwind.css`, `assets/css/tailwind.input.css`, `assets/css/custom.css`, `modelos/assets/css/styles.css`, `tailwind.config.js`, `package.json` e `package-lock.json`.
  - Tirar do `_redirects` as linhas de `package.json`, `package-lock.json` e `tailwind.config.js`. Os testes de bloqueio passam de 22 para 19 (9 em 404 e 10 em 200).
  - Tirar as menções ao `DESIGN.md` de `assets/css/site.css` e `assets/css/pages/modelo.css`, e atualizar `AGENTS.md` e `VISAO-GERAL.md`.
- Fora do item: as imagens sem uso ficam como estão.
- Como testar: script do item 1, prévia sem erro no console e capturas iguais antes e depois.

### 3. Novos modelos de demonstração

- Objetivo: ampliar o grupo "Outras empresas", que hoje tem 1 modelo.
- Ordem, um modelo por rodada:
  1. Clínica e consultório
  2. Escritório de contabilidade
  3. Pet shop e veterinária
  4. Material de construção
  5. Oficina e centro automotivo
- Entrega por rodada: página de detalhes, demonstração com dados fictícios, imagens geradas por IA, créditos em `modelos/CREDITOS-FOTOS.md` e atualização da galeria, do início, da barra das demonstrações, do pedido de orçamento, do `sitemap.xml` e do total de modelos.
- Textos: sem promessa de resultado e sem "antes e depois". Conferir as regras de publicidade do conselho de cada profissão antes de escrever.
- Como testar: script do item 1, computador e celular, temas claro e escuro nas páginas do site, mensagem certa no WhatsApp e nenhuma foto sem crédito.

## Seção 2 — Ideias / Espera

Nada desta seção é executado sem ok explícito do dono. Só o dono move um item daqui para a Seção 1.

- Área de clientes — estudo, sem código: o que teria, formas de fazer, custo e LGPD. Recomendação: começar pela forma A (pasta compartilhada por cliente e WhatsApp), fora deste repositório.
- HSTS com `includeSubDomains` no `_headers` — antes, confirmar o HTTPS em todos os subdomínios. `preload` não é recomendado.
