# AGENTS.md — regras do projeto site da GSA (gsarc.com.br)

Vale para qualquer agente (Grok, Claude ou outro) e para qualquer papel.

## 1. Papéis

- **Cérebro**: planeja a rodada (somente leitura) e, no fim, consolida. É o único que grava o `handoff.md` e o `handoff-historico.md`, e só na consolidação.
- **Executor**: faz o trabalho na pasta do projeto, roda os testes e relata. Nunca toca nos handoffs.
- **Revisor**: confere o plano e o resultado. Somente leitura. Sem veredito do Revisor, a rodada não é aprovada.

## 2. Ordem de leitura

1. `AGENTS.md` (este arquivo): regras.
2. `VISAO-GERAL.md`: o que é o projeto e como rodar.
3. `ROADMAP.md`: Seção 1 (fila aprovada) e Seção 2 (ideias em espera).
4. `handoff.md`: estado de agora e próximo passo exato.
5. `handoff-historico.md`: só quando precisar do passado.

## 3. Travas duras (nunca sem ok explícito do dono)

1. **Git e publicação**: proibido `git push`, merge na `main`, abrir PR, deploy ou publicação, `git reset --hard`, `git clean`, `git commit --no-verify`, apagar arquivos ou dados de forma irreversível e enviar mensagem para fora.
2. **Serviços hospedados**: proibido alterar painel, domínio, banco ou qualquer configuração fora desta pasta.
3. **Higiene e isolamento**: não instalar programas; não gravar em `Downloads`; arquivos temporários são limpos no fim; não tocar em pastas de outros projetos.

Comando negado pela política de permissão: não tente outra forma de fazer a mesma coisa. Registre e siga, ou pare se for indispensável.

## 4. Regras de Git

- Trabalhar sempre em branch de trabalho; nunca em `main`/`master`.
- Commits locais: só com ok do dono, pequenos, com mensagem em português dizendo o que mudou; `git add` arquivo por arquivo, nunca `git add .` ou `-A`.
- `handoff.md` e `handoff-historico.md` ficam fora do Git: nunca `git add` neles.
- Nunca alterar configuração do git, remotes ou hooks.
- O repositório é público: nada de informação interna, dado pessoal ou segredo em arquivo versionado.
- Arquivo interno novo na raiz ganha uma linha no `_redirects`, no mesmo commit.

## 5. Comandos de teste

O projeto não tem testes automatizados nem lint.

| Para | Comando | Precisa passar antes de |
|---|---|---|
| Espaços e conflitos no diff | `git diff --check` | todo commit |
| Gerar o CSS do Tailwind | `npm run build:css` | commit que mude `modelos/arquitetura/`, `tailwind.config.js` ou `tailwind.input.css` |
| Conferência visual | manual, no navegador, com servidor HTTP na raiz do projeto: computador e celular, tema claro e escuro | fechar item do ROADMAP |

## 6. Convenções do projeto

- Linguagem e versão: HTML, CSS e JavaScript puros, sem framework; Tailwind 3.4.17 só para as páginas de `modelos/arquitetura/`.
- Textos para o usuário: português do Brasil.
- CSS comum em `assets/css/site.css`; regra de uma página só em `assets/css/pages/`.
- Caminhos de CSS e JS do site começam em `/` e levam `?v=` (menos o `demo-bar.js`). Ao mudar um arquivo desses, troque o `?v=` em todas as páginas que o carregam.
- Cabeçalho e rodapé se repetem em cada HTML: mudança neles vai para todas as páginas.
- Demonstrações ficam em `demo/`, com `noindex`, fora do `sitemap.xml`, com a barra `/assets/js/demo-bar.js` como primeiro filho do `<body>` e só com dados fictícios.
- Modelo novo ou renomeado: conferir a galeria (`modelos/index.html`), o início, a lista de `assets/js/demo-bar.js`, a de `assets/js/monte-site.js`, o `sitemap.xml` e o total de modelos citado nos textos (17 hoje).
- Imagem nova de demonstração: registrar a origem em `modelos/CREDITOS-FOTOS.md`.

## 7. O que nunca tocar

- Segredos e credenciais: `.env*`, chaves, certificados, tokens. Não abrir, não copiar, não colar em relatório.
- `assets/css/tailwind.css`: é gerado; não se edita à mão.
- `_headers`: mudança em cabeçalho de segurança só com ok do dono.
- O que o `handoff.md` listar como pendente de decisão do dono.
