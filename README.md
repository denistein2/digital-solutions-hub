# Stein Technology

Site institucional e comercial em português brasileiro. V1 com catálogo, páginas de produto, estrutura editorial, qualificação comercial e SEO por rota.

## Desenvolvimento

Use Node.js 24 e npm. Execute `npm ci`, depois `npm run dev`. Para configurar o ambiente, copie `.env.example` para `.env.local`. O formulário fica desativado por padrão.

- `npm run build` e `npm start` para validar o build em modo de produção.
- `npm run lint`, `npm run typecheck` e `npm test` para verificações locais.
- Com o build rodando na porta 3000, execute `npx playwright install chromium` e `npm run test:e2e`. Para aproveitar o Chromium instalado, use `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium`.
- Defina `QA_SCREENSHOTS=docs/evidence/screenshots` para registrar as capturas do Playwright.

[Discovery](docs/DISCOVERY.md) · [Arquitetura](docs/ARCHITECTURE.md) · [Integrações](docs/INTEGRATIONS.md) · [Gates de qualidade](docs/evidence/QUALITY_GATES.md) · [Handoff](docs/handoffs/STEIN-WEBSITE-001.md)
