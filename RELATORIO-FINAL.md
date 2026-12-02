# Relatório final — Caixa de Ferramentas do Mecânico

## O que foi entregue

- SPA em React e TypeScript estrito, com 25 ferramentas lazy, busca na Home, menu por categoria, favoritos, recentes, dois temas, memória local dos valores e histórico.
- Ferramentas de usinagem, transmissão, soldagem, materiais e medidas implementadas com fórmulas e substituição de valores, unidades, validação, exemplos, limpeza e cópia.
- Tabelas locais com metadados de fonte, diagramas SVG responsivos, páginas `/sobre` e `/historico`, impressão A4, PWA, metadados SEO, rewrite e cabeçalhos Vercel, documentação e testes unitários.
- A interface não usa backend nem APIs externas. Não há console.log no código.

## Decisões e pendências

- Ambiente usado: Node.js 24.19.0 e npm 11.17.0. Dependências instaladas pelo npm, sem instalação global: Vite 8.4.0, Tailwind CSS 4.3.5, Vitest 5.1.2, React 19.3.1 e React Router 7.18.7.
- Nenhum valor técnico foi buscado fora da especificação.
- A especificação sinaliza estas tabelas para conferência técnica antes de uso em produção:
  - [src/data/velocidadesCorte.ts](src/data/velocidadesCorte.ts#L4) — faixas de velocidade de corte.
  - [src/data/eletrodos.ts](src/data/eletrodos.ts#L5) — faixas de corrente de eletrodos.
- O service worker, o manifest e os ícones foram gerados; o teste de abertura com a rede realmente desligada não foi verificado.
- Cinco capturas de tela ficam em `docs/capturas/`; três estão incorporadas ao README. A folha A4 de impressão foi renderizada e inspecionada em Chrome headless.
- Lighthouse final em build de produção local: mobile 95/100/100/100 e desktop 100/100/100/100 (desempenho/acessibilidade/boas práticas/SEO). Os JSONs brutos ficam em `docs/`.

## Auditoria de cobertura de funções exportadas

Foram inventariadas as 54 declarações `export function` em `src/lib`. A matriz registra o teste e casos de vazio/texto, zero, negativo e divisor zero. Para funções numéricas, strings vazias e textos são barrados na fronteira de entrada por `parseNumero` e cobertos também por `calcularFerramenta`; valores recebidos diretamente por helpers tipados são anotados como não aplicáveis quando não existe esse tipo de entrada. “N/A” indica que não existe divisor de entrada ou que aquela categoria não se aplica.

| Função | Teste que cobre | Vazio/texto | Zero | Negativo | Divisão por zero |
|---|---|---|---|---|---|
| obterFerramenta | [ferramentas.test.ts](src/lib/ferramentas.test.ts) — campos e tabelas | vazio e ID ausente | — | — | N/A |
| valoresIniciais | [ferramentas.test.ts](src/lib/ferramentas.test.ts) — prepara campos; cópia independente do exemplo | — (objeto) | N/A | N/A | N/A |
| campoObrigatorio | [ferramentas.test.ts](src/lib/ferramentas.test.ts) — campos obrigatórios e opcionais | N/A (decide obrigatoriedade) | N/A | N/A | N/A |
| calcularFerramenta | [ferramentas.test.ts](src/lib/ferramentas.test.ts) e [ferramentas.novas.test.ts](src/lib/ferramentas.novas.test.ts) — exemplos das 25 ferramentas e campos inválidos | vazio e texto | sim | sim | divisores de entrada zero rejeitados |
| obterFaixaVelocidade | [ferramentas.test.ts](src/lib/ferramentas.test.ts) — consulta e validação | texto e índice ausente | zero é índice válido | índice negativo | N/A |
| obterTabelaEletrodos | [ferramentas.test.ts](src/lib/ferramentas.test.ts) — tamanho e conteúdo consultado | — (sem argumentos) | N/A | N/A | N/A |
| obterTabelaRoscas | [ferramentas.test.ts](src/lib/ferramentas.test.ts) — busca M10 e pesquisa vazia | vazio é consulta válida | N/A | N/A | N/A |
| calcularVolumeMaterial | [materiais.test.ts](src/lib/materiais.test.ts) — formas e entradas inválidas | — (number) | comprimento zero rejeitado | dimensão negativa rejeitada | N/A |
| calcularPesoMaterial | [materiais.test.ts](src/lib/materiais.test.ts) — pesos e entradas inválidas | — (number) | diâmetro/quantidade zero rejeitados | quantidade negativa rejeitada | N/A |
| parseNumero | [numeros.test.ts](src/lib/numeros.test.ts) — vazio, texto, infinito e decimais | rejeita vazio e texto | aceito como número válido | aceito como número válido | N/A |
| exigirPositivo | [numeros.test.ts](src/lib/numeros.test.ts) — valores não positivos | — (number) | rejeitado | rejeitado | N/A |
| exigirInteiroPositivo | [numeros.test.ts](src/lib/numeros.test.ts) — inteiros e formatação | — (number) | rejeitado | rejeitado | N/A |
| formatarNumero | [numeros.test.ts](src/lib/numeros.test.ts) — pt-BR, -0 e infinito | — (number) | formatado | valores negativos finitos são válidos; -0 normalizado | N/A |
| pesquisarRoscas | [roscas.test.ts](src/lib/roscas.test.ts) — consultas normal, vazia e sem resultado | vazio retorna tabela; texto sem correspondência retorna lista vazia | N/A | N/A | N/A |
| buscarRosca | [roscas.test.ts](src/lib/roscas.test.ts) — rejeita designação vazia ou ausente | vazio e texto sem correspondência rejeitados | N/A | designação -1 rejeitada | N/A |
| calcularAporteTermico | [soldagem.test.ts](src/lib/soldagem.test.ts) — aporte e entradas inválidas | — (number) | corrente/velocidade zero rejeitadas | corrente negativa rejeitada | velocidade zero rejeitada |
| calcularAreaFilete | [soldagem.test.ts](src/lib/soldagem.test.ts) — área e entradas inválidas | — (number) | rejeitado | rejeitado | N/A |
| calcularAreaChanfro | [soldagem.test.ts](src/lib/soldagem.test.ts) — área e entradas inválidas | — (number) | abertura/nariz zero permitidos; ângulo zero rejeitado | espessura negativa rejeitada | N/A; ângulo 180° também é rejeitado |
| calcularConsumoSolda | [soldagem.test.ts](src/lib/soldagem.test.ts) — consumo e entradas inválidas | — (number) | rendimento, velocidade e vazão zero rejeitados | área negativa rejeitada | rendimento e velocidade zero rejeitados |
| consultarCorrenteEletrodo | [soldagem.test.ts](src/lib/soldagem.test.ts) — consulta de tabela e entradas inválidas | combinação de texto inexistente rejeitada | diâmetro zero rejeitado | diâmetro negativo rejeitado | N/A |
| decodificarEletrodo | [soldagem.test.ts](src/lib/soldagem.test.ts) — códigos válidos, vazios e desconhecidos | vazio/desconhecido retorna não consta na tabela | N/A | N/A | N/A |
| calcularEngrenagem | [transmissao.test.ts](src/lib/transmissao.test.ts) — engrenagem e entradas inválidas | — (number) | dentes zero rejeitados | dentes negativos rejeitados | N/A |
| calcularParEngrenagens | [transmissao.test.ts](src/lib/transmissao.test.ts) — par e entradas inválidas | — (number) | z1 zero rejeitado | z1 negativo rejeitado | z1 zero rejeitado |
| calcularPolias | [transmissao.test.ts](src/lib/transmissao.test.ts) — correia e entradas inválidas | — (number) | D1 e distância entre centros zero rejeitadas | D1 negativo rejeitado | D1 e distância entre centros zero rejeitadas |
| potenciaParaW | [transmissao.test.ts](src/lib/transmissao.test.ts) — conversões e entradas inválidas | — (number) | rejeitado | rejeitado | N/A (fator fixo não nulo) |
| calcularTorquePotenciaRotacao | [transmissao.test.ts](src/lib/transmissao.test.ts) — três modos e entradas inválidas | — (number) | torque/rotação divisores zero rejeitados | torque negativo rejeitado | rotação/torque divisor zero rejeitados |
| converterPotencia | [transmissao.test.ts](src/lib/transmissao.test.ts) — conversão e entradas inválidas | — (number) | rejeitado | rejeitado | N/A (fatores de unidade fixos e não nulos) |
| calcularReducao | [transmissao.test.ts](src/lib/transmissao.test.ts) — redução e entradas inválidas | — (number) | relação/rendimento zero rejeitados | torque negativo rejeitado | relação zero rejeitada |
| converterUnidade | [unidades.test.ts](src/lib/unidades.test.ts) — conversões, zero/negativos e grandeza/unidade inválidas | — (number) | aceito | aceito | N/A (fatores válidos não nulos) |
| listarEquivalencias | [unidades.test.ts](src/lib/unidades.test.ts) — equivalências com zero/negativos e grupo inválido | — (number) | aceito | aceito | N/A (usa fatores válidos não nulos) |
| converterUnidadePositiva | [unidades.test.ts](src/lib/unidades.test.ts) — conversão positiva e entradas inválidas | — (number) | rejeitado | rejeitado | N/A (usa fatores válidos não nulos) |
| calcularRotacao | [usinagem.test.ts](src/lib/usinagem.test.ts) — rotação e entradas inválidas | — (number); interface testada | Vc e diâmetro zero rejeitados | rejeitado | diâmetro zero rejeitado |
| calcularVelocidadeCorte | [usinagem.test.ts](src/lib/usinagem.test.ts) — velocidade e entradas inválidas | — (number) | rotação zero rejeitada | diâmetro negativo rejeitado | N/A |
| calcularAvanco | [usinagem.test.ts](src/lib/usinagem.test.ts) — avanço e entradas inválidas | — (number); interface testada | número de dentes zero rejeitado | avanço negativo rejeitado | N/A |
| calcularTempoCorte | [usinagem.test.ts](src/lib/usinagem.test.ts) — tempo e entradas inválidas | — (number) | avanço zero rejeitado | percurso negativo rejeitado | avanço zero rejeitado |
| formatarTempoCorte | [usinagem.test.ts](src/lib/usinagem.test.ts) — tempo formatado e entradas inválidas | — (number) | permitido e formatado | rejeitado | N/A |
| lerHistorico | [historico.test.ts](src/lib/historico.test.ts) — lista vazia, limite, JSON inválido e falha de leitura | — (sem argumento) | N/A | N/A | N/A |
| guardarHistorico | [historico.test.ts](src/lib/historico.test.ts) — salva, deduplica e trata armazenamento indisponível | N/A (registro tipado) | N/A | N/A | N/A |
| escreverHistorico | [historico.test.ts](src/lib/historico.test.ts) — limite de 30, lista vazia e falha de armazenamento | N/A (lista tipada) | N/A | N/A | N/A |
| calcularConfiabilidade | [manutencao.test.ts](src/lib/manutencao.test.ts) — exemplo, reparo zero e dados inválidos | — (number) | reparo zero aceito; contagem/falha zero rejeitadas | rejeitado | número de falhas zero rejeitado |
| calcularLeituraPaquimetro | [metrologia.test.ts](src/lib/metrologia.test.ts) — resoluções e leituras; limites inválidos | vazio na integração; texto direto | resolução zero rejeitada; escala/traço zero válidos | rejeitado em resolução/escala/traço | N/A |
| calcularLeituraMicrometro | [metrologia.test.ts](src/lib/metrologia.test.ts) — leitura centesimal/milesimal e limites | vazio/texto em chamada tipada inválida | bainha/tambor zero válidos | rejeitado | N/A |
| gerarLeituraTreino | [metrologia.test.ts](src/lib/metrologia.test.ts) — saída determinística e fonte aleatória fora de faixa/não finita/textual | N/A (recebe função) | fonte zero válida | fonte negativa inválida | N/A |
| converterPolegadaMilimetro | [metrologia.test.ts](src/lib/metrologia.test.ts) — decimal, fração, misto, aproximação e entrada inválida | vazio/texto e denominador zero rejeitados | aceito | aceito | denominador fracionário zero rejeitado |
| calcularTorneamentoConico | [metrologia.test.ts](src/lib/metrologia.test.ts) — geometria, limite Lt e valores inválidos | vazio na integração; texto direto | D/d/L zero rejeitados | rejeitado | L zero rejeitado |
| calcularTaktCapacidade | [producao.test.ts](src/lib/producao.test.ts) — takt, capacidade, paradas zero e entradas inválidas | vazio na integração; texto direto | paradas zero aceitas; turno/demanda/ciclo zero rejeitados | rejeitado | turno/ciclo e demanda zero rejeitados |
| calcularLoteEconomico | [producao.test.ts](src/lib/producao.test.ts) — EOQ, dias editáveis e divisor inválido | vazio na integração; texto direto | demanda, custo de pedido/estoque e dias zero rejeitados | rejeitado | custo de estoque/dias zero rejeitados |
| calcularPontoPedido | [producao.test.ts](src/lib/producao.test.ts) — ES informado/calculado, zero e dados inválidos | vazio na integração; texto direto | estoque de segurança zero válido; consumo/prazo zero rejeitados | rejeitado | N/A (sem divisão) |
| calcularCustoUsinagem | [producao.test.ts](src/lib/producao.test.ts) — tempos, custo zero de insumos e entradas inválidas | vazio na integração; texto direto | material e ferramenta zero válidos; tempos divisor/ciclo zero rejeitados | rejeitado | ciclo zero rejeitado ao calcular peças/hora |
| calcularOee | [qualidade.test.ts](src/lib/qualidade.test.ts) — exemplo, alerta de desempenho e entradas inválidas | vazio na integração; texto direto | tempo operado, ciclo e peças produzidas zero rejeitados; paradas zero é permitido pela função | rejeitado | planejado, peças produzidas ou tempo operado divisor zero rejeitados |
| calcularCapabilidade | [qualidade.test.ts](src/lib/qualidade.test.ts) — média/sigma, amostra e dados inválidos | vazio na integração; texto direto e em medições | sigma zero rejeitado | limite invertido/sigma negativo rejeitados | sigma zero rejeitado |
| calcularVidaRolamento | [qualidade.test.ts](src/lib/qualidade.test.ts) — vida para esferas/rolos e parâmetros inválidos | vazio na integração; texto direto | C, P ou rotação zero rejeitados | rejeitado | carga e rotação zero rejeitados |
| calcularCarbonoEquivalente | [soldagem.novas.test.ts](src/lib/soldagem.novas.test.ts) — fórmula, composição zero e valores inválidos | vazio na integração; texto direto | composição toda zero aceita | rejeitado | N/A |
| calcularCustoSoldaMetro | [soldagem.novas.test.ts](src/lib/soldagem.novas.test.ts) — casos com/sem gás, fator e entradas inválidas | vazio na integração; texto direto | vazão/preço de gás e acréscimo zero aceitos; cateto/rendimento/velocidade/fator zero rejeitados | rejeitado | rendimento/velocidade/fator zero rejeitados |

As funções que recebem `number` não aceitam vazio como chamada bem tipada; a interface converte as entradas com `parseNumero` e os testes de integração exercitam campos vazios/textuais. As funções que recebem texto verificam vazio ou texto sem correspondência conforme seu contrato. Divisores fornecidos pelo usuário — por exemplo diâmetro, avanço, rotação, dentes, ciclo, rendimento, velocidade e quantidade — têm teste com zero quando inválido. Onde zero é permitido, a matriz indica aceitação; funções sem divisor externo aparecem como N/A.

As declarações somente de tipo e a constante ferramentas não são funções e, por isso, não aparecem como linhas da matriz.

## Verificações

- npm run build — aprovado. tsc -b e Vite concluíram sem erros de TypeScript; build de produção gerado em dist.
- npm run test — aprovado: 15 arquivos e 51 testes.
- Casos numéricos da especificação cobertos com toBeCloseTo na precisão indicada; a auditoria acima detalha testes de validação, conversões, exemplos de tela e entradas inválidas.
- Casos numéricos das especificações cobertos com a precisão indicada; testes da rodada incluem exemplos para as 13 ferramentas novas e entradas inválidas.
- Conferência visual: Home, 25 ferramentas, `/sobre`, `/historico` e 404 em 390 px e 1280 px, claro/escuro. Não houve rolagem horizontal, NaN/Infinity/texto `undefined`; campos numéricos mantiveram fonte mínima de 16 px e alvos de toque de 44 px.
- Os exemplos das 25 ferramentas foram calculados. Histórico, busca, favoritos, recentes, valor médio de corte, treino, fórmulas, diagramas e retorno da rota inexistente foram conferidos; console sem erros nem avisos.
- A prévia de impressão do OEE foi impressa em PDF A4 de uma página e revisada visualmente: título/data, entradas, resultados, memória de cálculo e aviso de uso presentes, sem botões ou quebras internas.
- Seis capturas finais: `home-claro-desktop.jpg`, `home-escuro-desktop.jpg`, `home-escuro-mobile.jpg`, `paquimetro-claro-desktop.jpg`, `oee-escuro-desktop.jpg` e `sobre-claro-desktop.jpg`, em `docs/capturas/`.
- `npm run build` e `npm run test` foram executados após os ajustes finais; `.gitignore` contém `node_modules/` e `dist/`.
- Pendente: o modo offline real com a rede desligada não foi verificado. As tabelas de velocidade de corte e corrente de eletrodo seguem `TODO-CONFERIR`.
