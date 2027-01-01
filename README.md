# Portfólio — Anderson Freitas

Aplicação React + TypeScript + Vite, em português brasileiro. Projeto estático, sem backend, autenticação, analytics ou envio de formulário.

## Requisitos
- Node.js 20.19+ ou 22.12+
- npm 10+

## Executar localmente
```bash
npm install
npm run dev
```
O Vite exibirá o endereço local (normalmente http://localhost:5173).

## Qualidade
```bash
npm test
npm run build
npm run preview
```

## Estrutura
- `src/pages`: Sobre, Projetos, Entrevistas Técnicas e Contato.
- `src/components`: navegação e componentes compartilhados.
- `src/data.ts`: leitura, filtros e relações dos dados locais.
- `content/*.json`: perfil, estudos de caso e 82 tópicos técnicos.
- `tests`: validação do conteúdo, filtros e integridade das relações.
- `IMPLEMENTATION-REPORT.md`: gates, evidências e limitações.
- `PUBLICATION-CHECKLIST.md`: revisão humana antes de publicar.

## Decisões
- Grafo SVG próprio, sem dependência de runtime externa de visualização: mantém o bundle enxuto e oferece foco por teclado, seleção e controles de zoom.
- Em telas estreitas, o modo lista é o padrão inicial; o usuário pode alternar para a constelação.
- Tema escuro/claro com preferência local no navegador.
- Os textos de respostas técnicas são conteúdo editorial inicial, não relatos de experiência profissional.
- Projetos e experiência bancária foram generalizados. Não há IDs de tickets, programas, contratos ou URLs privadas.

## Conteúdo e publicação
Os status de projeto são preservados. Métricas marcadas na origem como dependentes de validação não são promovidas a resultados auditados. A publicação continua condicionada à aprovação do titular e à revisão de autorização de nomes, contatos e experiências. Nenhum deploy é executado por este pacote.

> Observação desta entrega: o ambiente de geração não conseguiu resolver o registry npm (`EAI_AGAIN`), portanto o `package-lock.json` não foi gerado. Gere-o localmente com `npm install` antes de promover para produção.
