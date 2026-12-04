# Arquitetura

Next.js App Router sobre React e TypeScript. Páginas institucionais e fichas de produto são pré-renderizadas, enquanto contato resolve a solução e disponibilidade por requisição. O endpoint de captação usa o runtime Node.js. A V1 usa CSS com tokens, Lucide e fontes locais.

- `src/lib/site.ts` mantém catálogo e configuração institucional. Adicionar um produto com slug e ícone do catálogo cria página e entrada no sitemap.
- `src/lib/editorial.ts` mantém os artigos. Cada registro habilita uma rota de detalhe com metadados.
- `src/lib/lead-schema.ts` compartilha validação entre cliente e servidor. `lead-http.ts` trata transporte e chama a interface `LeadDelivery`.
- `src/lib/seo.ts` gera metadados individuais. Publicação indexável depende de `SITE_INDEXABLE=true`. A minuta de privacidade permanece com noindex.
- A interface e o conteúdo usam pt-BR. Em expansão futura, externalizar textos e gerar alternates por localidade a partir da mesma estrutura de catálogo.
