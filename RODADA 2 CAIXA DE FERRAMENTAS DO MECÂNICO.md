# RODADA 2: CAIXA DE FERRAMENTAS DO MECÂNICO

*Melhorias antes de publicar. Prompt de execução para o Codex, para rodar sobre o projeto que já existe na pasta atual.*

## 0. MISSÃO E MODO DE TRABALHO

O projeto Caixa de Ferramentas do Mecânico já existe nesta pasta: 12 ferramentas, build e testes passando. Esta rodada o deixa pronto para publicar: acabamento, credibilidade dos dados, recursos de uso real e 13 ferramentas novas. Comece lendo AGENTS.md, PLANO.md, README.md e RELATORIO-FINAL.md e siga as convenções que o código já usa (nomes, componentes, rotas, estilo). Se existir ESPECIFICACAO.md, as regras dele continuam valendo; em caso de conflito, este documento tem prioridade.

**Escopo desta execução: FASES R1 a R6 (todas), na ordem da seção 7.** Para rodar só uma parte, troque esta linha (por exemplo: “somente R1 a R3”); nesse caso, pare ao final da última fase pedida, depois de rodar build e testes.

Como trabalhar:

1. **Autonomia.** Não faça perguntas nem peça confirmação entre etapas. Se faltar uma informação não essencial, escolha a opção mais conservadora, siga em frente e registre a decisão no relatório. Só interrompa por um bloqueio real e, nesse caso, diga exatamente o que eu preciso fazer.
2. **Persistência.** Só encerre o turno quando o escopo estiver concluído e verificado (seção 8) ou houver um bloqueio real. Não pare no meio para dar status parcial. Prefira entregar menos coisas completas a muitas pela metade: se algo não puder ser concluído com testes, deixe de fora e registre.
3. **Pasta e segurança.** Trabalhe só na pasta atual. Não instale pacotes globais, não use comandos destrutivos (rm -rf fora do projeto, git reset --hard e similares) e não faça commit nem push.
4. **Terminal sem travar.** Nunca rode comando interativo; use flags não interativas. Nunca deixe processo preso em primeiro plano: testes com vitest run (sem watch); servidor de desenvolvimento ou de pré-visualização só em segundo plano e encerrado ao terminar.
5. **Rede.** Instalar dependências ou rodar o Lighthouse com npx exige internet. Se falhar por rede ou sandbox, peça aprovação para rodar fora do sandbox; se não for possível, pare e informe o comando exato que devo rodar.
6. **Não quebrar o que funciona.** Rode build e testes antes de mexer (linha de base) e ao final de cada fase. Não altere fórmulas, tabelas nem testes existentes, exceto o que esta rodada pede de forma explícita (R1.4).
7. **Verificação honesta.** Nunca diga que algo está pronto sem ter rodado o comando que prova isso. Os valores esperados da seção 6 foram calculados e conferidos: se um teste novo falhar, o erro está no código; não altere o valor esperado nem a precisão para fazê-lo passar.
8. **Memória do projeto.** Acrescente ao PLANO.md uma seção “Rodada 2” com o checklist das fases e mantenha-a atualizada; atualize o AGENTS.md ao final. Se o contexto for compactado, recomece lendo esses arquivos.

## 1. REGRAS QUE CONTINUAM VALENDO

1. Nunca invente valor técnico. Fórmulas e valores vêm deste documento ou já estão no projeto: nada de pesquisa na web nem de memória para completar ou “corrigir”. Se faltar dado confiável, deixe o campo para o usuário preencher e marque // TODO-CONFERIR. As ferramentas novas não têm tabelas: todo número vem do usuário, exceto as constantes citadas.
2. Cálculos são funções puras e tipadas em src/lib, cada uma com teste. Nunca exibir NaN, Infinity ou -0. Validar antes de calcular, com mensagem junto ao campo. Aceitar vírgula e ponto; exibir em pt-BR; todo campo e resultado com unidade; inputMode decimal. Valores monetários são em reais e aparecem no formato de moeda pt-BR (símbolo R$).
3. Identificadores em português sem acento; comentários em português explicando a fórmula; sem console.log; sem código morto; build sem avisos de TypeScript.
4. Sem backend, banco de dados, login, analytics, anúncios nem bibliotecas de componentes prontos. Mantenha o visual autoral (painel de máquina-ferramenta, os dois temas).
5. Toda ferramenta usa o FerramentaLayout (Usar exemplo, Limpar, campos, resultado DRO, “Como foi calculado”, Copiar resultado, aviso) e guarda os últimos valores digitados.

## 2. R1: ACABAMENTO DO QUE JÁ EXISTE (sem funcionalidade nova)

- **R1.1 Linha de base.** Rode build e testes e anote o resultado.
- **R1.2 Lighthouse.** Na build de produção (npm run build e npm run preview em segundo plano), meça mobile e desktop antes de mexer e depois das correções. Meta: 90 ou mais em desempenho, acessibilidade, boas práticas e SEO. Corrija o que for apontado, incluindo: carregar só os pesos e subconjuntos de fonte usados (pacotes `@fontsource`, latin e latin-ext) com font-display swap; não carregar JavaScript que a Home não usa. Se não for possível medir, registre “não medido”; nunca estime.
- **R1.3 Conferência visual das 12 ferramentas atuais**, a 390 px e 1280 px, nos dois temas, incluindo peso, conversor e roscas, que ainda não foram vistos em 390 px. Sem rolagem horizontal da página (tabelas largas rolam dentro do próprio contêiner), alvos de toque de pelo menos 44 px, inputs com fonte de pelo menos 16 px, nenhum NaN. Se houver navegador (no app do Codex, o plugin Browser), salve de 4 a 6 boas capturas em docs/capturas/ (Home e ferramentas variadas, tema escuro e claro) e use 3 delas no README. Sem navegador, registre “não realizado”.
- **R1.4 Mudança de especificação no conversor (7.11).** Ele passa a aceitar zero e números negativos em todas as grandezas (a conversão é linear e o sinal não importa); continua rejeitando vazio, texto e valores não finitos. É uma decisão minha, não um conserto: atualize os testes que hoje exigem rejeição de zero e de negativos nessa ferramenta.
- **R1.5 Acessibilidade.** Navegação completa por teclado na Home e nas 12 ferramentas (ordem de foco, foco visível, atalho “/”), labels, aria-live no resultado, contraste AA nos dois temas, prefers-reduced-motion. Se possível, rode o axe-core no navegador e corrija as violações.
- **R1.6 Detalhes.** document.title por rota no formato “Ferramenta · Caixa de Ferramentas do Mecânico”; página 404 amigável com link para a Home; revisão de ortografia e acentuação em toda a interface; console do navegador sem erros nem avisos em todas as rotas.

## 3. R2: CREDIBILIDADE DOS DADOS

- **R2.1 Metadados nas tabelas** de src/data (velocidadesCorte, eletrodos, densidades, fatoresUnidades, roscasMetricas): fonte, status (“a conferir”, “valor de referência” ou “conferido”), conferidoPor e conferidoEm (nulos por enquanto). Preencha só o que é verdade: fonte = “valores informados na especificação do projeto; não vêm de norma nem de catálogo”, exceto fatoresUnidades (“definições exatas das unidades”). Status “a conferir” para velocidadesCorte e eletrodos (as duas com TODO-CONFERIR) e “valor de referência” para as demais. Não invente fontes, nomes nem datas.
- **R2.2 Bloco “Fonte e conferência”** na tela, abaixo de cada ferramenta que usa tabela, com esses metadados (se houver conferidoPor e conferidoEm: “Conferido por X em DD/MM/AAAA”).
- **R2.3 docs/CONFERENCIA.md:** para cada tabela, o arquivo, o que conferir, onde conferir (catálogo do fabricante, instrutor ou norma) e campos em branco para eu preencher (conferido por, em, fonte consultada). Explique em poucas linhas como atualizar os metadados depois.
- **R2.4 Página /sobre (“Sobre os dados e limites”)**, com React.lazy e link no rodapé e no menu (não é uma ferramenta): o que é o site; como os cálculos são feitos (fórmula e valores substituídos); a lista das tabelas com o status (lida dos metadados); limites de uso (valores de referência para estudo e consulta; não substituem normas, catálogos de fabricantes nem a EPS/WPS); privacidade (tudo roda no navegador; o armazenamento local guarda só tema, favoritos, recentes, últimos valores e histórico; sem cookies de rastreamento nem analytics); créditos com NOME\_AUTOR. Se existir a constante opcional LINK\_FEEDBACK em src/config.ts (vazia por padrão), mostre o link “Relatar erro ou sugestão”; se estiver vazia, não mostre.

## 4. R3: USO REAL

- **R3.1 Imprimir / salvar em PDF.** Botão no FerramentaLayout que chama window.print(). Estilos `@media print` e `@page` A4 (margem de cerca de 14 mm): fundo branco e texto preto (tema claro forçado, sem chanfros nem sombras), cabeçalho com nome do site, ferramenta e data/hora, entradas com unidades, resultado, “Como foi calculado” completo, avisos e o rodapé de uso; sem menu, botões nem animações; sem quebra de página dentro dos passos da fórmula. Durante a impressão, o document.title é o nome da ferramenta (vira o nome do PDF).
- **R3.2 Histórico.** Botão “Salvar no histórico” em cada ferramenta (ferramenta, entradas como digitadas, resumo do resultado, data/hora; no máximo 30, mais novo primeiro, sem duplicar consecutivos idênticos). Página /historico (React.lazy, link no menu) com “Reabrir” (abre a ferramenta com as entradas preenchidas), “Excluir” e “Limpar histórico” (com confirmação). localStorage sempre em try/catch, com mensagem amigável se estiver indisponível.
- **R3.3 PWA instalável e offline.** Manifest (nome, short\_name, lang pt-BR, display standalone, start\_url, cores do tema escuro), ícones de 192 e 512 px em PNG (e uma versão maskable) gerados a partir do logo SVG existente com uma ferramenta pontual de devDependency (registre a escolha). Service worker com precache do build (HTML, JS, CSS, fontes, ícones) que entrega o index.html para as rotas do app quando offline, registrado só em produção, com aviso discreto “Nova versão disponível. Recarregar” quando houver atualização. Prefira vite-plugin-pwa se for compatível com a versão do Vite instalada; senão, escreva o service worker à mão e gere a lista de arquivos no build. O site precisa continuar funcionando se o service worker falhar. Se houver navegador, teste o modo offline (build, preview e rede desligada); senão, registre “não verificado”.
- **R3.4 vercel.json.** Mantenha o rewrite para /index.html e acrescente cabeçalhos: cache longo e immutable para os arquivos com hash em /assets/; no-cache para o service worker e o manifest; X-Content-Type-Options nosniff, Referrer-Policy strict-origin-when-cross-origin e X-Frame-Options DENY. Valide o JSON.

## 5. FERRAMENTAS NOVAS (7.13 a 7.25)

Categorias novas na Home, no menu e na busca: Metrologia e desenho, Produção (PCP) e Manutenção e qualidade; 7.24 e 7.25 entram em Soldagem. Código novo em src/lib (por exemplo metrologia.ts, producao.ts, manutencao.ts e qualidade.ts; 7.24 e 7.25 em soldagem.ts), com testes ao lado. Diagrama SVG só em 7.13 e 7.15, reagindo aos valores e respeitando prefers-reduced-motion.

### METROLOGIA E DESENHO

**7.13 Leitura de paquímetro e micrômetro**

- Paquímetro: resolução = 1 mm / nº de divisões do nônio; seletor 0,1 mm (10 divisões), 0,05 mm (20) ou 0,02 mm (50). Entradas: escala fixa \[mm, inteiro ≥ 0\] (traço imediatamente antes do zero do nônio) e traço do nônio que coincide \[inteiro de 0 a divisões − 1\]. Leitura \[mm\] = escala fixa + traço · resolução.
- Micrômetro centesimal: leitura \[mm\] = bainha \[mm inteiros\] + 0,5 (se o traço de meio milímetro estiver visível) + tambor \[inteiro de 0 a 49\] · 0,01. Opção milesimal: soma traço do nônio da bainha \[inteiro de 0 a 9\] · 0,001.
- Diagrama SVG da escala e do nônio (ou do tambor) reagindo aos valores. Aba “Treino”: sorteia uma leitura (gerador puro e testável, que recebe a fonte de números aleatórios), desenha a escala, o aluno digita a leitura e o site confere e mostra a conta.

**7.14 Polegada fracionária, polegada decimal e milímetro**

- 1 pol = 25,4 mm (exato). mm = pol · 25,4; pol = mm / 25,4. Aceitar polegada como decimal, fração (3/8) ou número misto (1 1/4).
- Fração mais próxima: n = arredondar(pol · d), com denominador máximo d à escolha (2, 4, 8, 16, 32, 64 ou 128), simplificada pelo mdc. Mostrar o erro em mm e em pol (fração − valor original).

**7.15 Torneamento cônico**

- Entradas: D (maior) \[mm\], d (menor) \[mm\], L (comprimento do cone) \[mm\]; D > d > 0 e L > 0. Conicidade C = (D − d) / L, mostrada também como razão 1:x com x = L / (D − d). Semiângulo α/2 = atan((D − d) / (2·L)) em graus (ângulo do carro superior); ângulo total α = 2 · (α/2).
- Opcional: comprimento total da peça Lt \[mm\], com Lt ≥ L. Deslocamento do cabeçote móvel S \[mm\] = (D − d) / 2 · (Lt / L).
- Diagrama SVG do cone com as cotas D, d e L e o ângulo.

### PRODUÇÃO (PCP)

**7.16 Takt time e capacidade**

- Tempo disponível \[min\] = duração do turno − paradas programadas. Takt \[min/un\] = tempo disponível / demanda por turno \[un\]; mostrar também em s/un.
- Opcional: capacidade \[un/turno\] = tempo disponível / tempo de ciclo \[min/un\]; avisar se a capacidade for menor que a demanda.

**7.17 Lote econômico (EOQ)**

- Qeco \[un\] = √(2·D·S / H), com D = demanda anual \[un/ano\], S = custo por pedido \[reais/pedido\], H = custo de manter uma unidade por ano \[reais/(un·ano)\].
- Saídas: pedidos por ano = D / Qeco; intervalo entre pedidos \[dias\] = 365 / (D / Qeco) (dias por ano editável, padrão 365); custo anual de pedir e manter \[reais\] = (D / Qeco)·S + (Qeco / 2)·H (sem o custo de compra).

**7.18 Ponto de pedido e estoque de segurança**

- Ponto de pedido PP \[un\] = consumo médio diário \[un/dia\] · prazo de reposição \[dias\] + estoque de segurança \[un\].
- Estoque de segurança: informado pelo usuário ou calculado por ES = consumo máximo · prazo máximo − consumo médio · prazo médio.

**7.19 Tempo de ciclo e custo por peça (usinagem)**

- Entradas: tempo de corte por peça tc \[min\], tempo não produtivo por peça tnp \[min\] (carga, descarga, troca), preparação (setup) do lote \[min\], tamanho do lote \[un\], custo da máquina-hora \[reais/h\], material por peça \[reais\] e ferramenta por peça \[reais\] (os dois podem ser zero).
- Tempo de ciclo = tc + tnp \[min\]. Tempo por peça com preparação = tempo de ciclo + preparação / lote \[min\]. Custo por peça \[reais\] = (tempo por peça com preparação / 60) · custo da máquina-hora + material + ferramenta. Tempo total do lote \[min\] = preparação + lote · tempo de ciclo. Peças por hora (sem preparação) = 60 / tempo de ciclo.

### MANUTENÇÃO E QUALIDADE

**7.20 MTBF, MTTR e disponibilidade**

- MTBF \[h\] = tempo total de operação / nº de falhas. MTTR \[h\] = tempo total de reparo / nº de falhas. Disponibilidade \[%\] = 100 · MTBF / (MTBF + MTTR).
- Opcional: tempo de missão t \[h\] → confiabilidade R(t) = e^(−t / MTBF) \[%\], com aviso de que vale para taxa de falha constante.
- Nº de falhas é inteiro ≥ 1; tempo de reparo pode ser zero.

**7.21 OEE (eficiência global do equipamento)**

- Entradas: tempo planejado \[min\], paradas \[min\], ciclo ideal \[min/peça\], peças produzidas, peças boas.
- Disponibilidade = (planejado − paradas) / planejado. Desempenho = ciclo ideal · produzidas / (planejado − paradas). Qualidade = boas / produzidas. OEE = disponibilidade · desempenho · qualidade; mostrar os quatro em %.
- Validar paradas < planejado e boas ≤ produzidas; avisar se o desempenho passar de 100% (ciclo ideal provavelmente errado).

**7.22 Capabilidade do processo (Cp e Cpk)**

- Entradas: limite inferior LIE e limite superior LSE \[mesma unidade\], com LSE > LIE. Dois modos: informar média μ e desvio-padrão σ (σ > 0), ou colar as medições (separadas por espaço, ponto e vírgula ou quebra de linha, já que a vírgula é decimal; mínimo 2), calculando μ e s (desvio-padrão amostral, divisor n − 1).
- Cp = (LSE − LIE) / (6σ). Cpk = menor entre (LSE − μ) / (3σ) e (μ − LIE) / (3σ).
- Aviso fixo: Cp e Cpk supõem processo estável e dados aproximadamente normais; poucas medições dão estimativas pouco confiáveis; o critério mínimo aceitável depende do cliente ou da norma aplicada. Não escreva limites numéricos de “bom” ou “ruim”.

**7.23 Vida de rolamento (L10)**

- Entradas: capacidade de carga dinâmica C \[N\] e carga dinâmica equivalente P \[N\] (ambas do catálogo do fabricante), rotação n \[rpm\] e tipo: esferas (p = 3) ou rolos (p = 10/3), expoentes da vida básica da ISO 281.
- L10 \[milhões de rotações\] = (C / P)^p. L10h \[h\] = L10 · 10^6 / (60 · n).
- Aviso: vida básica (90% de confiabilidade), sem fatores de ajuste; não substitui o cálculo do fabricante.

### SOLDAGEM (NOVAS)

**7.24 Carbono equivalente (IIW)**

- CE \[%\] = C + Mn/6 + (Cr + Mo + V)/5 + (Ni + Cu)/15, com a composição em % em massa (todos ≥ 0).
- Aviso: o CE é só um indicador de soldabilidade; a necessidade de pré-aquecimento depende de espessura, processo, hidrogênio e da EPS/WPS. Não indique “precisa ou não de pré-aquecimento”.

**7.25 Custo de solda por metro**

- Entradas: cateto do filete a \[mm\] (área A = a² / 2, como em 7.8), acréscimo \[%\] (padrão 10, editável), densidade \[g/cm³\] (padrão 7,85), rendimento do consumível \[%\], preço do consumível \[reais/kg\], velocidade de soldagem \[mm/min\], vazão de gás \[L/min\] e preço do gás \[reais/m³\] (ambos podem ser zero), fator de trabalho \[%\] (maior que 0 e até 100) e custo hora do soldador \[reais/h\]. Os preços e o fator de trabalho não têm padrão: o usuário informa (Usar exemplo preenche).
- Massa depositada \[g/m\] = A · (1 + acréscimo/100) · densidade. Consumo \[kg/m\] = massa / rendimento / 1000. Custo do consumível \[reais/m\] = consumo · preço.
- Tempo de arco \[min/m\] = 1000 / velocidade. Custo do gás \[reais/m\] = vazão · tempo de arco / 1000 · preço do gás. Tempo total \[min/m\] = tempo de arco / (fator/100). Mão de obra \[reais/m\] = tempo total / 60 · custo hora. Custo total \[reais/m\] = consumível + gás + mão de obra.

## 6. CASOS DE TESTE OBRIGATÓRIOS (novas ferramentas)

Estes valores foram calculados e conferidos. Use toBeCloseTo com o mesmo número de casas decimais do valor esperado. Além deles, teste entradas inválidas (vazio, zero onde não for permitido, negativo, texto, divisão por zero) em TODAS as funções novas e confirme que Usar exemplo reproduz o primeiro caso de cada ferramenta.

- 7.13: paquímetro 0,05 mm, escala fixa 12, traço 7 → 12,35 mm; 0,02 mm, escala 23, traço 31 → 23,62 mm. Micrômetro: bainha 7, meio milímetro visível, tambor 23 → 7,73 mm; com nônio milesimal traço 4 → 7,734 mm.
- 7.14: 3/8 pol → 9,525 mm; 1 1/4 pol → 31,75 mm; 10 mm → 0,3937 pol; fração mais próxima de 10 mm com denominador máximo 64 → 25/64 (erro −0,0781 mm); com máximo 8 → 3/8 (erro −0,475 mm).
- 7.15: D 40, d 30, L 50 → C = 0,2 (razão 1:5); semiângulo 5,7106°; ângulo total 11,4212°; com Lt 200 → S = 20 mm.
- 7.16: turno 480 min, paradas 30, demanda 90 → disponível 450 min; takt 5 min/un (300 s/un); ciclo 4,5 min → capacidade 100 un/turno; ciclo 6 min → 75 un/turno (aviso).
- 7.17: D 1200, S 50, H 2 → Qeco = 244,949 un; 4,899 pedidos/ano; intervalo 74,5 dias; custo anual 489,90 reais.
- 7.18: consumo 20 un/dia, prazo 5 dias, ES 30 → PP = 130. Com ES calculado: consumo máximo 28, prazo máximo 6, médios 20 e 5 → ES = 68; PP = 168.
- 7.19: tc 3,0; tnp 1,0; preparação 60; lote 100; máquina 120 reais/h; material 5,00; ferramenta 0,50 → ciclo 4,0 min; tempo por peça 4,6 min; custo 14,70 reais/peça; lote 460 min; 15 peças/h.
- 7.20: operação 720 h, reparo 12 h, 4 falhas → MTBF 180 h; MTTR 3 h; disponibilidade 98,36%; t = 24 h → R = 87,52%.
- 7.21: planejado 480, paradas 60, ciclo ideal 1,0, produzidas 380, boas 361 → disponibilidade 87,5%; desempenho 90,48%; qualidade 95%; OEE 75,21%.
- 7.22: LIE 9,95; LSE 10,05; μ 10,01; σ 0,01 → Cp = 1,667; Cpk = 1,333. Medições 10,00; 10,02; 9,98; 10,01; 10,03; 9,99; 10,00; 10,02; 10,01; 10,00 → μ = 10,006; s = 0,01506; Cp = 1,107; Cpk = 0,974.
- 7.23: C 14000, P 2000, n 1500, esferas → L10 = 343 milhões de rotações; L10h = 3811,1 h. Rolos → L10 = 656,14; L10h = 7290,4 h.
- 7.24: C 0,20; Mn 1,20; Cr 0,10; Mo 0,02; V 0,00; Ni 0,05; Cu 0,10 → CE = 0,434.
- 7.25: filete 6 mm, acréscimo 0%, densidade 7,85 → massa 141,3 g/m. (a) Eletrodo revestido: rendimento 60%, 20,00 reais/kg, 150 mm/min, sem gás, fator 40%, 50,00 reais/h → consumo 0,2355 kg/m; consumível 4,71; tempo de arco 6,667 min/m; mão de obra 13,89; total 18,60 reais/m. (b) Arame sólido: rendimento 95%, 18,00 reais/kg, 300 mm/min, 15 L/min de gás a 60,00 reais/m³, fator 40%, 50,00 reais/h → consumo 0,14874 kg/m; arame 2,68; gás 3,00 (50 L/m); mão de obra 6,94; total 12,62 reais/m.

## 7. PROCESSO E ENTREGA

1. **Fases**, nesta ordem, com build e testes ao final de cada uma (corrija tudo antes de seguir e atualize o PLANO.md):
   - R1: seção 2. R2: seção 3. R3: seção 4.
   - R4: ferramentas de Metrologia e desenho (7.13 a 7.15) e Produção (7.16 a 7.19).
   - R5: ferramentas de Manutenção e qualidade (7.20 a 7.23) e Soldagem (7.24 e 7.25).
   - R6: fechamento. Home, menu e busca com as novas categorias; conferência visual das ferramentas novas, da Home, de /sobre, de /historico e da pré-visualização de impressão a 390 px e 1280 px nos dois temas; Lighthouse de novo (comparando com a linha de base); README (ferramentas, fórmulas, impressão, histórico, PWA, capturas); AGENTS.md; tabela função → teste atualizada com as funções novas.
2. **Entrega.** RELATORIO-RODADA-2.md (não sobrescreva o RELATORIO-FINAL.md) com: o que foi feito, o que ficou de fora, decisões, notas do Lighthouse antes e depois (ou “não medido”), situação da conferência visual, itens TODO-CONFERIR (arquivo e linha), resultado de build e testes (comandos e resumo da saída) e a tabela função → teste das funções novas.
3. **Resposta final no chat.** Curta (até uns 10 linhas): o que foi entregue, resultado de build e testes, o que ficou pendente e onde está o relatório.

## 8. CRITÉRIOS DE CONCLUSÃO

Só considere concluído quando tudo abaixo for verdadeiro (ou estiver explicado no relatório):

- As 25 ferramentas abrem sem erro, estão na Home, no menu e na busca, e cada uma tem Usar exemplo, Limpar, Como foi calculado, Copiar resultado, Imprimir / salvar em PDF e Salvar no histórico.
- Build sem erros nem avisos de TypeScript e testes passando, com todos os casos da seção 6 e do projeto original; toda função nova tem teste de entrada inválida.
- O conversor aceita zero e negativos (R1.4) e os testes foram atualizados.
- /sobre, /historico e a página 404 funcionam; as tabelas mostram “Fonte e conferência”; docs/CONFERENCIA.md existe.
- O site instala e abre offline em produção (manifest e service worker), ou isso está registrado como “não verificado”; vercel.json válido com os cabeçalhos.
- Lighthouse medido (ou “não medido” no relatório); nenhuma nota estimada.
- AGENTS.md, PLANO.md, README.md e RELATORIO-RODADA-2.md atualizados.
