# VISÃO GERAL — site da GSA (gsarc.com.br)

Atualizado em: 2026-12-29

## 1. O que é e para quem

Site institucional da GSA - Gestor de Sites & Apps, a divisão de tecnologia da Regularize Consultoria. Apresenta os serviços (sites, catálogos com pedido pelo WhatsApp, sistemas e aplicativos) e uma galeria de modelos de site com demonstração navegável. O público são farmácias, redes de drogarias, distribuidoras, transportadoras e outras empresas. O contato e o pedido de orçamento terminam em uma mensagem pronta no WhatsApp.

## 2. Estado atual

- Versão / etapa: sem número de versão. A referência deste documento é a `origin/main` no `04b63a0` (PR 47, 04/12/2026).
- O que já funciona:
  - Páginas: início, serviços, sobre, contato, monte o seu site (pedido de orçamento), modelos e 404. `projetos/` só redireciona para `/modelos/`.
  - Galeria com 17 modelos: 7 de farmácia, 3 de rede de drogarias, 4 de distribuidora, 2 de transportadora e 1 de outras empresas. Cada um tem página de detalhes e demonstração.
  - Tema claro e escuro, com a escolha guardada no navegador (`localStorage`, chave `gsa-tema`).
- O que ainda não existe no repositório: testes automatizados, lint, CI e servidor ou banco de dados.

## 3. Arquitetura e pastas

HTML estático escrito à mão, com CSS e JavaScript puros, sem framework nem gerador de páginas. Cabeçalho e rodapé se repetem em cada página. O Tailwind 3.4.17 é a única dependência de desenvolvimento, e o CSS que ele gera só é carregado pelas duas páginas de `modelos/arquitetura/`.

| Pasta / arquivo | Para que serve |
|---|---|
| `index.html`, `servicos/`, `sobre/`, `contato/`, `monte-seu-site/` | Páginas do site |
| `modelos/index.html` | Galeria com filtro por grupo e por formato |
| `modelos/<grupo>/.../index.html` | Página de detalhes de cada modelo |
| `modelos/<grupo>/.../demo/` | Demonstração do modelo, com CSS, JS, fontes e imagens próprios; páginas com `noindex` |
| `modelos/arquitetura/` | Páginas antigas de planejamento, com `noindex`; nenhuma outra página leva a elas |
| `modelos/CREDITOS-FOTOS.md` | Origem das imagens das demonstrações |
| `assets/css/site.css` | Base visual do site (tokens e componentes) |
| `assets/css/pages/` | CSS por página; `home.css` traz o tema da GSA e é usado também nas outras páginas |
| `assets/css/tailwind.input.css`, `tailwind.css`, `custom.css` | Entrada e saída do Tailwind e CSS antigo, usados só por `modelos/arquitetura/` |
| `assets/js/main.js` | Cabeçalho, menu, link ativo, ano do rodapé e formulário de contato |
| `assets/js/monte-site.js` | Pedido de orçamento: resumo ao vivo e mensagem para o WhatsApp |
| `assets/js/modelos.js`, `carrossel.js`, `variantes.js`, `menu-largura.js` | Filtro, carrosséis, opções de layout e menus da galeria |
| `assets/js/demo-bar.js` | Barra da GSA no topo das demonstrações, com a lista dos modelos |
| `_headers` | Cabeçalhos de segurança da Cloudflare Pages |
| `_redirects` | Desvia para a página 404 os endereços dos arquivos internos da raiz |
| `sitemap.xml`, `robots.txt` | Indexação |

## 4. Comandos (rodar, testar, build)

| Para | Comando | Observação |
|---|---|---|
| Instalar | `npm ci` | Só para gerar o CSS do Tailwind |
| Gerar o CSS | `npm run build:css` | Grava `assets/css/tailwind.css` |
| Gerar o CSS ao editar | `npm run watch:css` | O mesmo arquivo, em modo contínuo |
| Rodar local | não há script no `package.json` | Os caminhos começam em `/`: é preciso um servidor HTTP com a raiz na pasta do projeto; abrir o arquivo direto não carrega CSS nem JS |
| Testes | não existem | Conferência manual no navegador |

## 5. Ambientes e dados (sem segredos)

- Local: só os arquivos do repositório; não há banco nem Docker.
- Hosted (só o dono mexe): Cloudflare Pages, no domínio `gsarc.com.br`, com o repositório `fharmacajr-a11y/www-gsarc-com-br`, que é público.
- Variáveis de ambiente: nenhuma referência no código.
- Dados reais / sensíveis: nenhum. As empresas, as pessoas e os depoimentos das demonstrações são fictícios. Os formulários de contato e de orçamento não enviam dados a um servidor do projeto: montam a mensagem e abrem o WhatsApp.

## 6. Fora de escopo

- O repositório não tem servidor, banco, login nem pagamento. Passar a ter é decisão do dono.
- Outros limites de escopo: pendente de decisão do dono.
