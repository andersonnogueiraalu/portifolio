# Checklist de publicação

## Aprovação editorial e privacidade
- [ ] Anderson revisou e aprovou publicamente cada experiência, empresa/cliente, período e descrição.
- [ ] Confirmar que a referência à instituição financeira está suficientemente anonimizada.
- [ ] Confirmar autorização para exibir e-mail, LinkedIn e GitHub.
- [ ] Revisar os 8 estudos de caso e seus status; confirmar que nenhum resultado condicionado é interpretado como entrega concluída.
- [ ] Validar as métricas do currículo antes de qualquer destaque futuro.
- [ ] Revisar tecnicamente as respostas da constelação e exemplos que venham a ser adicionados.
- [ ] Não incluir documentos corporativos, prints internos, PRs privados, IDs, contratos, payloads ou segredos.

## Qualidade
- [ ] `npm ci` ou `npm install`
- [ ] `npm test`
- [ ] `npm run build`
- [ ] Testar 320 px, tablet e desktop; confirmar ausência de overflow.
- [ ] Testar navegação por teclado, foco, Escape, contraste e leitor de tela.
- [ ] Executar Lighthouse e auditoria WCAG 2.2 AA; registrar resultados reais.
- [ ] Atualizar domínio em `public/sitemap.xml`, title, description e Open Graph.
- [ ] Configurar fallback SPA para rotas diretas.
- [ ] Verificar links externos, e-mail e preferências de tema.

## Deploy (somente após aprovação explícita)
- [ ] GitHub Pages: configurar base path se o site não estiver na raiz e workflow de build.
- [ ] Vercel: importar repositório e configurar build `npm run build`, output `dist`.
- [ ] Netlify: build `npm run build`, publish `dist`, adicionar regra SPA `/* /index.html 200`.
- [ ] Revisar domínio, HTTPS, sitemap e robots após publicação.

**Nenhuma publicação ou implantação foi executada.**
