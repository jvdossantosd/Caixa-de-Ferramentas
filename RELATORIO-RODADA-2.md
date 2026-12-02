# Relatório da Rodada 2 — Caixa de Ferramentas do Mecânico

## Entrega

As fases R1 a R6 foram concluídas. O site agora contém 25 ferramentas, páginas lazy `/sobre` e `/historico`, saída para impressão A4, histórico local limitado a 30 itens, manifest/ícones/service worker para instalação e uso offline, cabeçalhos Vercel e documentação atualizada.

O conversor 7.11 aceita zero e negativos. As novas ferramentas 7.13 a 7.25 foram integradas à Home, menu e busca, com cálculo puro tipado, validação, exemplos, fórmulas substituídas e testes. Os campos de moeda usam reais; novos valores técnicos ficam por conta do usuário, salvo os constantes explicitados na rodada.

## Verificações

| Verificação | Resultado |
|---|---|
| `npm run build` | Aprovado: `tsc -b` e Vite 8.4.0 geraram o build em `dist`, sem erros de TypeScript. |
| `npm run test` | Aprovado: 15 arquivos e 51 testes passaram. |
| Lighthouse base R1.2 | Mobile 68/100/100/91; desktop 67/100/100/91 (desempenho/acessibilidade/boas práticas/SEO). |
| Lighthouse primeiro passe R1 | Mobile 75/100/100/100; desktop 76/100/100/100. |
| Lighthouse final | Mobile 95/100/100/100; desktop 100/100/100/100. Resultados brutos em [lighthouse-final-mobile.json](docs/lighthouse-final-mobile.json) e [lighthouse-final-desktop.json](docs/lighthouse-final-desktop.json). |
| Conferência visual do app | Home, 25 ferramentas, `/sobre`, `/historico` e 404 conferidos em 390 px e 1280 px, nos temas claro e escuro. Exemplos das 25 ferramentas calculados; sem rolagem horizontal, NaN/Infinity/undefined nem erros/avisos no console. Inputs com fonte de 16 px e alvos de toque de 44 px. |
| Prévia de impressão | Chrome gerou PDF A4 de uma página para um resultado OEE; renderizei e conferi cabeçalho/data, entradas, resultados, fórmulas e aviso de uso. Não aparecem botões nem quebras internas. |
| PWA offline | Manifest, ícones, precache e fallback SPA foram implementados. Abrir o site com a rede realmente desligada ficou **não verificado**; o ambiente de navegador não ofereceu controle confiável da rede. A aplicação continua funcional se o registro do service worker falhar. |
| `vercel.json` | JSON validado; rewrite SPA e cabeçalhos de cache/segurança presentes. |
| `.gitignore` | Contém `node_modules/` e `dist/`. |

O teste de impressão foi feito por `Page.printToPDF` em Chrome headless e revisado com `pdfinfo`/`pdftoppm`, pois o diálogo nativo aberto pelo botão bloqueava a inspeção automatizada do navegador integrado.

## Capturas

Foram salvas seis imagens finais em `docs/capturas/`:

- `home-claro-desktop.jpg`
- `home-escuro-desktop.jpg`
- `home-escuro-mobile.jpg` — viewport emulado de 390 × 844 px
- `paquimetro-claro-desktop.jpg` — exemplo 7.13 calculado
- `oee-escuro-desktop.jpg` — exemplo 7.21 calculado
- `sobre-claro-desktop.jpg`

Três foram incorporadas ao `README.md`. A estratégia de captura está em `scripts/capture-screenshots.mjs`.

## Tabelas de referência pendentes

Os valores foram mantidos sem pesquisa externa, conforme as instruções do projeto. Estas duas tabelas seguem marcadas `TODO-CONFERIR`:

- [src/data/velocidadesCorte.ts](src/data/velocidadesCorte.ts#L4) — validar faixas de velocidade por material e ferramenta com instrutor, norma aplicável ou catálogo do fabricante.
- [src/data/eletrodos.ts](src/data/eletrodos.ts#L5) — validar faixas de corrente com fabricante e embalagem do eletrodo.

O roteiro de revisão e os campos para registro da conferência estão em [docs/CONFERENCIA.md](docs/CONFERENCIA.md). Nenhum outro valor foi inferido de fontes externas.

## Tabela função → teste: novas funções

Nesta tabela, “vazio/texto” é exercitado na interface quando se trata de campo numérico, além dos casos diretos indicados. Zero ou negativo indicado como válido não é entrada inválida; “N/A” indica operação sem divisor ou tipo de entrada incompatível.

| Função | Teste que a cobre | Casos inválidos ou limites testados |
|---|---|---|
| `lerHistorico` | [historico.test.ts](src/lib/historico.test.ts) | Lista vazia; JSON inválido e falha de leitura retornam vazio; limite de 30. |
| `guardarHistorico` | [historico.test.ts](src/lib/historico.test.ts) | Deduplica consecutivos e informa falha do armazenamento; registro é estrutura tipada, sem números de cálculo para validar. |
| `escreverHistorico` | [historico.test.ts](src/lib/historico.test.ts) | Aceita lista vazia, limita a 30 e informa falha do armazenamento. |
| `calcularConfiabilidade` | [manutencao.test.ts](src/lib/manutencao.test.ts) | Zero falhas e valores negativos/textuais rejeitados; reparo zero permitido; divisor zero bloqueado. |
| `calcularLeituraPaquimetro` | [metrologia.test.ts](src/lib/metrologia.test.ts) | Resolução/escala/traço inválidos, negativos e texto; resolução zero rejeitada; escala e traço zero válidos; vazio barrado pela interface. |
| `calcularLeituraMicrometro` | [metrologia.test.ts](src/lib/metrologia.test.ts) | Bainha/tambor/nônio fora da faixa, negativos, vazio e texto; zero de bainha/tambor válido. |
| `gerarLeituraTreino` | [metrologia.test.ts](src/lib/metrologia.test.ts) | Fonte aleatória negativa, igual a 1, não finita ou textual rejeitada; fonte zero reproduzível. |
| `converterPolegadaMilimetro` | [metrologia.test.ts](src/lib/metrologia.test.ts) | Vazio, texto, fração com denominador zero e denominador de aproximação inválido; zero/negativos aceitos pela conversão. |
| `calcularTorneamentoConico` | [metrologia.test.ts](src/lib/metrologia.test.ts) | D≤d, comprimento zero, Lt<L, negativo e texto rejeitados; vazio barrado pela interface; comprimento divisor zero coberto. |
| `calcularTaktCapacidade` | [producao.test.ts](src/lib/producao.test.ts) | Turno/demanda/ciclo zero, negativo, texto e paradas≥turno rejeitados; paradas zero válidas; demanda/ciclo divisores zero cobertos. |
| `calcularLoteEconomico` | [producao.test.ts](src/lib/producao.test.ts) | Demanda/custos/dias zero, negativos e texto rejeitados; custo de estoque e dias divisor zero cobertos. |
| `calcularPontoPedido` | [producao.test.ts](src/lib/producao.test.ts) | Campos obrigatórios ausentes, consumo/prazo zero, negativos, texto e máximos inconsistentes; estoque de segurança zero permitido; sem divisão. |
| `calcularCustoUsinagem` | [producao.test.ts](src/lib/producao.test.ts) | Tempo de ciclo, lote, negativos e texto inválidos; custo de material e ferramenta zero permitido; ciclo divisor zero protegido. |
| `calcularOee` | [qualidade.test.ts](src/lib/qualidade.test.ts) | Planejado/paradas/ciclo/produção/qualidade fora do domínio, negativos e texto; disponibilidade/produção divisoras zero protegidas. |
| `calcularCapabilidade` | [qualidade.test.ts](src/lib/qualidade.test.ts) | LSE≤LIE, sigma zero, amostra insuficiente, medições textuais e texto direto; sigma zero divisor protegido. |
| `calcularVidaRolamento` | [qualidade.test.ts](src/lib/qualidade.test.ts) | C/P/rotação zero, negativos, texto e tipo inválido; carga e rotação zero, que dividiriam, rejeitadas. |
| `calcularCarbonoEquivalente` | [soldagem.novas.test.ts](src/lib/soldagem.novas.test.ts) | Composição negativa/textual rejeitada; composição toda zero é permitida; sem divisão por entrada. |
| `calcularCustoSoldaMetro` | [soldagem.novas.test.ts](src/lib/soldagem.novas.test.ts) | Cateto/rendimento/velocidade/fator zero, negativos e texto rejeitados; vazão/preço de gás e acréscimo zero permitidos; divisores zero protegidos. |

A matriz completa das 54 funções exportadas, incluindo as 36 funções que já existiam antes desta rodada, está em [RELATORIO-FINAL.md](RELATORIO-FINAL.md).

## Decisões e itens de fora

- `sharp` foi adicionado apenas como devDependency para gerar ícones PNG a partir do logo SVG existente; o plugin PWA não foi adicionado porque a configuração Vite instalada não exigia essa dependência.
- Dados ausentes nas ferramentas novas são informados pelo usuário. Não foram criadas tabelas nem recomendação de pré-aquecimento para CE.
- O offline real é o único teste funcional que ficou não verificado. A renderização A4 foi validada pelo PDF temporário; esse arquivo temporário não integra a entrega.
