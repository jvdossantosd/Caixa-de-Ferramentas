# Caixa de Ferramentas do Mecânico

SPA em português para consulta e cálculo de mecânica industrial, usinagem, metrologia, produção, manutenção, qualidade e soldagem. As 25 ferramentas e páginas auxiliares rodam no navegador, sem servidor de aplicação, APIs externas, cookies de rastreamento ou analytics.

## Como executar

Ambiente verificado: Node.js 24.19.0 e npm 11.17.0.

```bash
npm install
npm run dev
```

Para checar tipos, gerar a versão de produção e executar os testes:

```bash
npm run build
npm run test
```

`npm run preview` serve os arquivos gerados em `dist`. O build produz o service worker; o registro dele só ocorre em produção. `vercel.json` direciona as rotas para `index.html`.

## Ferramentas e fórmulas

### Usinagem

- **Rotação e velocidade de corte:** `n = 1000·Vc/(π·D)` e `Vc = π·D·n/1000`; inclui faixas de partida HSS e metal duro.
- **Avanço e tempo:** torneamento/furação `Vf = f·n`; fresamento `Vf = fz·z·n`; `tc = L/Vf`.

### Transmissão

- **Engrenagens:** `dp=m·z`, `de=m·(z+2)`, `df=m·(z−2,5)`, `p=π·m`, `h=2,25·m`; par: `i=z2/z1`, `n2=n1/i`, `a=m·(z1+z2)/2`.
- **Polias e correias:** `i=D2/D1`, `n2=n1/i`, `v=π·D1·n1/60000`; comprimento aproximado conforme a ferramenta.
- **Torque, potência e rotação:** `P=T·2π·n/60`; converte W, kW, cv e hp e estima a redução com rendimento.

### Soldagem

- **Corrente por eletrodo:** faixas tabeladas de E6013 e E7018.
- **Aporte térmico:** `HI=η·V·I·60/(1000·v)` em kJ/mm e kJ/cm.
- **Consumo de solda:** área de filete ou chanfro V, acréscimo de seção, massa depositada, rendimento do consumível e opções de tempo e gás.
- **Decodificador AWS:** consulta dos códigos E6010, E6011, E6013, E7018 e E7024.
- **Carbono equivalente IIW:** `CE=C+Mn/6+(Cr+Mo+V)/5+(Ni+Cu)/15`; informa limites de interpretação, sem recomendar pré-aquecimento.
- **Custo por metro:** estima massa, consumível, gás e mão de obra a partir dos dados informados pelo usuário.

### Metrologia e desenho

- **Paquímetro e micrômetro:** leitura pela escala fixa, nônio, tambor e opção milesimal; inclui treino de leitura.
- **Polegada e milímetro:** conversão exata por `1 pol=25,4 mm`, leitura decimal, fracionária ou mista e aproximação fracionária com erro exibido.
- **Torneamento cônico:** `C=(D−d)/L`, razão `1:x`, semiângulo e ângulo total; calcula deslocamento do cabeçote móvel quando informado `Lt`.

### Produção (PCP)

- **Takt e capacidade:** tempo disponível = turno − paradas; takt = tempo disponível/demanda; capacidade = tempo disponível/ciclo.
- **Lote econômico (EOQ):** `Qeco=√(2·D·S/H)`, frequência, intervalo entre pedidos e custo anual de pedir e manter.
- **Ponto de pedido:** `PP=consumo médio·prazo+estoque de segurança`; o estoque de segurança pode ser informado ou estimado por máximos e médias.
- **Ciclo e custo de usinagem:** soma corte, tempo não produtivo e setup por lote; calcula custo por peça, tempo do lote e peças por hora.

### Manutenção e qualidade

- **MTBF, MTTR e disponibilidade:** usa tempo de operação, reparo e número de falhas; opcionalmente estima confiabilidade para taxa de falha constante.
- **OEE:** apresenta disponibilidade, desempenho, qualidade e OEE e sinaliza desempenho acima de 100%.
- **Cp e Cpk:** aceita média e desvio-padrão ou medições; calcula o desvio amostral e informa os limites de interpretação.
- **Vida L10 de rolamento:** estima milhões de rotações e horas para esferas ou rolos a partir da capacidade e carga do catálogo.

### Materiais e medidas

- **Peso de materiais:** calcula volumes de barras redondas, quadradas, sextavadas, chatas, chapas e tubos; densidades tabeladas ou personalizadas.
- **Conversor:** comprimento, força, pressão, torque, potência, velocidade e temperatura. Comprimentos, forças, pressões e demais conversões aceitam zero e valores negativos quando a conversão é linear.
- **Roscas métricas ISO:** consulta das séries grossa e fina; a broca é apresentada pela tabela e não calculada.

Os exemplos usam os valores da especificação. Resultados apresentam unidades, fórmula, substituição dos valores e avisos aplicáveis. Os campos aceitam vírgula ou ponto decimal e a interface formata números em pt-BR.

## Recursos de uso

- Rotas das ferramentas carregadas sob demanda; busca, menu por categoria, favoritos, recentes e tema claro/escuro.
- Os últimos valores ficam no armazenamento local. O histórico mantém até 30 cálculos, sem duplicatas consecutivas, e permite reabrir, excluir ou limpar registros.
- **Imprimir / salvar em PDF** gera folha A4 com as entradas, resultados, memória de cálculo, avisos e nota de uso.
- Manifest e ícones PNG instaláveis. O service worker precacheia o build e fornece a SPA offline; no relatório da rodada, o teste com rede realmente desligada ficou registrado como não verificado.
- A página `/sobre` descreve fontes, status e limites dos dados; `/historico` apresenta os cálculos salvos. Rotas inexistentes mostram uma página 404 com retorno à Home.

### Capturas

![Home em tema claro no desktop](docs/capturas/home-claro-desktop.jpg)

![Leitura de paquímetro em tema claro](docs/capturas/paquimetro-claro-desktop.jpg)

![OEE calculado em tema escuro](docs/capturas/oee-escuro-desktop.jpg)

As seis capturas finais, incluindo Home mobile e desktop em tema escuro e a página Sobre em tema claro, ficam em `docs/capturas/`. Para gerá-las novamente, com o preview local em `http://127.0.0.1:4173/`, execute `node scripts/capture-screenshots.mjs "C:\caminho\para\chrome.exe"`.

Os ícones são gerados a partir do logo SVG com a ferramenta pontual `sharp` (devDependency): `node scripts/generate-icons.mjs`.

## Fontes e limites

Os valores de referência destinam-se a estudo e consulta; não substituem normas aplicáveis, catálogos de fabricantes nem EPS/WPS. As faixas de velocidade de corte em `src/data/velocidadesCorte.ts` e de corrente de eletrodos em `src/data/eletrodos.ts` estão marcadas `TODO-CONFERIR`. O roteiro para revisar as tabelas está em [docs/CONFERENCIA.md](docs/CONFERENCIA.md); os metadados atuais são mostrados nas ferramentas e em `/sobre`.

## Publicação na Vercel

1. Importe o projeto na Vercel e selecione o preset **Vite**.
2. Configure `npm run build` como comando de build e `dist` como diretório de saída.
3. `vercel.json` mantém o rewrite SPA e os cabeçalhos de cache e segurança.

## Estrutura

- `src/lib/`: cálculos puros e testes unitários.
- `src/data/`: tabelas da especificação e respectivos metadados de fonte.
- `src/components/`: controles, layout e diagramas SVG.
- `src/pages/`: Home, histórico, Sobre e páginas lazy das ferramentas.
- `scripts/`: geração dos ícones e captura das telas do preview.
- `AGENTS.md`, `PLANO.md`, `RELATORIO-FINAL.md` e `RELATORIO-RODADA-2.md`: instruções, plano e registros de verificação.

## Créditos

Criado por João Victor dos Santos Duarte. O nome exibido no rodapé é mantido em `NOME_AUTOR` em `src/config.ts`.
