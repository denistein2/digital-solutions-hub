# Quality Gates — 04/12/2026

Build Next.js 16.5.0 com Node 24.22.3, Chromium 156 headless e Playwright 1.65.2, em Codex Cloud Linux. Os ensaios usaram build de produção. O preview autenticado rodou em porta 3000 com noindex e captação desativada. O servidor auxiliar de testes foi vinculado somente ao loopback na porta 3001, com indexação habilitada e respostas comerciais interceptadas pelo Playwright.

| Gate | Resultado | Evidência |
|---|---|---|
| Build | PASS | `npm run build`, páginas estáticas geradas e runtime de contato/API compilado |
| Lint | PASS | `npm run lint`, zero erros e avisos |
| Typecheck | PASS | `npm run typecheck`, exit 0 |
| Testes unitários e integração do adaptador | PASS | `npm test`, 4 testes. Normalização, origem, honeypot, tamanho, deduplicação por chave, falha, recibo e limite local |
| Playwright E2E | PASS | 7 testes, incluindo confirmação após resposta positiva interceptada e erro recuperável |
| Desktop, tablet e mobile | PASS | Chromium em 1440, 768 e 375 px. Teste de largura sem overflow em início, Funnel Maker e contato |
| Validação de links | PASS | 12 rotas de conteúdo, links internos renderizados, canonical por rota, sitemap, robots, Open Graph, ícone e 404 esperado |
| Formulário | PASS | Formulário desativado e 503 no preview. Validação nativa e compartilhada, UTMs, erro e recibo verificados no fixture |
| Busca de segredos | PASS | Inspeção de .env.example, padrões de tokens/chaves no índice Git e nomes de segredos no bundle cliente. Verificação limitada ao escopo descrito |
| Auditoria de dependências | PASS | `npm audit`, zero vulnerabilidades após atualizar `source-map-js` para 1.3.0 no lockfile |
| Lighthouse da home em build indexável | PASS | Mobile e desktop acima das metas, ambiente local |
| Lighthouse SEO do preview | FAIL | 66/100 devido a noindex configurado para revisão |
| Lighthouse na hospedagem pública | NOT_VERIFIED | Aguardando hospedagem autorizada |
| Integração comercial real | BLOCKED | API, credencial, recibo e política de deduplicação do CRM pendentes |
| Auditoria independente | NOT_VERIFIED | Parecer de Claude pendente |

## Lighthouse

Lighthouse 13.7.0 com throttling padrão dos perfis. Capturas sequenciais em loopback para reduzir interferência. O primeiro ensaio durante a bateria paralela registrou desempenho 78, TBT de 980 ms e aviso de CPU. Além da execução sequencial, as medições finais usam um bundle que separa o parser UTM da validação pesada do formulário.

| Perfil | Performance | Accessibility | Best Practices | SEO | LCP | TBT |
|---|---:|---:|---:|---:|---:|---:|
| Build indexável, mobile | 99 | 100 | 100 | 100 | 0,8 s | 90 ms |
| Build indexável, desktop | 100 | 100 | 100 | 100 | 0,2 s | 0 ms |
| Preview, mobile | 99 | 100 | 100 | 66 | 0,8 s | 60 ms |

[Capturas das três páginas](SCREENSHOTS.md) · [Relatórios Lighthouse compactados](lighthouse) · [Log do Playwright](playwright.txt)

`QA_ENABLED_URL` permite reproduzir o teste de formulário habilitado contra uma segunda instância local. Use token fictício, segredo fictício de 32+ caracteres, origem da instância local e um endpoint reservado `https://crm.example/intake`. O Playwright intercepta o POST no navegador. Use `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium` para repetir com Chromium de sistema. Para Lighthouse indexável, compile a instância isolada com `SITE_INDEXABLE=true`.
