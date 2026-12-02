# Plano de execução

## Progresso

- [x] Preparação: especificação, instruções do projeto e ambiente Node.js/npm conferidos.
- [x] Fase 1 — Fundação: Vite, React, TypeScript estrito, Tailwind, Vitest, fontes, temas, layout, Home, componentes, rotas e validação numérica.
- [x] Fase 2 — Usinagem e transmissão: ferramentas 7.1 a 7.5, tabelas, cálculos e testes.
- [x] Fase 3 — Soldagem: ferramentas 7.6 a 7.9, tabelas, cálculos e testes.
- [x] Fase 4 — Materiais e medidas: ferramentas 7.10 a 7.12, tabelas, cálculos e testes.
- [x] Fase 5 — Acabamento inicial: diagramas SVG, responsividade, acessibilidade, SEO, favicon e documentação.
- [x] Entrega inicial: build, testes e conferência visual realizados.
- [x] Auditoria de cobertura: inventário das 54 funções exportadas em `src/lib`, referência aos testes e matriz de vazio, zero, negativo, texto e divisão por zero no `RELATORIO-FINAL.md`.

## Ferramentas

- [x] 7.1 Rotação e velocidade de corte
- [x] 7.2 Avanço e tempo de usinagem
- [x] 7.3 Engrenagem cilíndrica de dentes retos
- [x] 7.4 Polias e correias
- [x] 7.5 Torque, potência e rotação
- [x] 7.6 Corrente por diâmetro de eletrodo revestido
- [x] 7.7 Aporte térmico
- [x] 7.8 Estimativa de consumo de solda
- [x] 7.9 Decodificador de eletrodo AWS
- [x] 7.10 Peso de materiais
- [x] 7.11 Conversor de unidades
- [x] 7.12 Roscas métricas ISO
- [x] 7.13 Leitura de paquímetro e micrômetro
- [x] 7.14 Polegada fracionária, polegada decimal e milímetro
- [x] 7.15 Torneamento cônico
- [x] 7.16 Takt time e capacidade
- [x] 7.17 Lote econômico (EOQ)
- [x] 7.18 Ponto de pedido e estoque de segurança
- [x] 7.19 Tempo de ciclo e custo por peça
- [x] 7.20 MTBF, MTTR e disponibilidade
- [x] 7.21 OEE
- [x] 7.22 Capabilidade do processo (Cp e Cpk)
- [x] 7.23 Vida de rolamento (L10)
- [x] 7.24 Carbono equivalente IIW
- [x] 7.25 Custo de solda por metro

## Decisões e verificações da Rodada 2

- [x] R1 — acabamento, conversor linear com zero/negativos, acessibilidade, metadados de rota e página 404.
- [x] R2 — metadados das tabelas, blocos “Fonte e conferência”, `docs/CONFERENCIA.md` e página lazy `/sobre`.
- [x] R3 — impressão A4, histórico local, PWA e cabeçalhos Vercel. O preview A4 do OEE foi renderizado e revisado; a abertura offline com a rede desligada não foi verificada.
- [x] R4 — ferramentas 7.13 a 7.19 implementadas com cálculos, validações e testes.
- [x] R5 — ferramentas 7.20 a 7.25 implementadas com cálculos, validações e testes.
- [x] R6 — busca, Home e menu por categoria, páginas Sobre/Histórico, conferência visual, capturas, documentação e tabelas função → teste atualizadas.

As 25 ferramentas, a Home, `/sobre`, `/historico` e 404 foram abertas no navegador. As 25 ferramentas tiveram seus exemplos calculados durante a conferência; foram verificados os temas claro e escuro, larguras 390 px e 1280 px, campos com fonte de pelo menos 16 px, alvos de toque e ausência de rolagem horizontal/valores não finitos. A impressão A4 de um exemplo foi renderizada em PDF de uma página e inspecionada. O teste real da PWA sem rede continua não verificado.

## Lighthouse

- Base R1.2: mobile 68/100/100/91; desktop 67/100/100/91 (desempenho/acessibilidade/boas práticas/SEO).
- Primeiro passe R1: mobile 75/100/100/100; desktop 76/100/100/100.
- Resultado final após otimizações: mobile 95/100/100/100; desktop 100/100/100/100. Relatórios brutos em `docs/lighthouse-final-mobile.json` e `docs/lighthouse-final-desktop.json`.

## Pendências técnicas

- Conferir as faixas em `src/data/velocidadesCorte.ts` e `src/data/eletrodos.ts` antes de uso operacional; permanecem marcadas `TODO-CONFERIR`.
- A instalação e a estratégia do service worker foram implementadas; o modo offline real ainda não foi verificado.
- Sem pesquisa externa: todos os valores técnicos vêm das especificações; dados de referência não substituem normas, catálogos de fabricantes ou EPS/WPS.

Resultado final e detalhamento: `RELATORIO-FINAL.md` e `RELATORIO-RODADA-2.md`.
