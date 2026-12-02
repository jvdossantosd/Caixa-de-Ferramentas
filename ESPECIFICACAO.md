# PROJETO: CAIXA DE FERRAMENTAS DO MECÂNICO

*Especificação e instruções de execução para o Codex.*

## 0. MISSÃO E MODO DE TRABALHO

Você é o Codex e vai construir este projeto do zero, de ponta a ponta, na pasta atual. Este documento é a especificação completa e a fonte de verdade. Se existir um arquivo ESPECIFICACAO.md na pasta, ele contém este mesmo texto: releia-o sempre que precisar conferir uma fórmula, um valor ou um caso de teste.

**Escopo desta execução: FASES 1 a 5 (todas), na ordem da seção 10.** Para rodar só uma parte, troque esta linha (por exemplo: “somente a FASE 1”); nesse caso, pare ao final da fase pedida, depois de rodar build e testes.

Como trabalhar:

1. **Autonomia.** Não faça perguntas durante a execução nem peça confirmação entre etapas. Se faltar uma informação que não seja essencial, escolha a opção mais conservadora, siga em frente e registre a decisão em RELATORIO-FINAL.md. Só interrompa por um bloqueio real (por exemplo, não conseguir instalar dependências) e, nesse caso, diga exatamente o que eu preciso fazer.
2. **Persistência.** Só encerre o turno quando o escopo acima estiver concluído e verificado (seção 11) ou quando houver um bloqueio real. Não pare no meio do caminho para dar status parcial.
3. **Pasta e segurança.** Crie o projeto na própria pasta atual, sem subpasta. Não altere nada fora dela, não instale pacotes globais, não use comandos destrutivos (rm -rf fora do projeto, git reset --hard e similares) e não faça commit nem push.
4. **Terminal sem travar.** Nunca rode comando interativo (que espera uma resposta digitada): use flags não interativas ou crie os arquivos à mão. Nunca deixe um processo preso em primeiro plano: o script de teste usa vitest run (sem modo watch), e servidor de desenvolvimento ou de pré-visualização só roda em segundo plano e é encerrado ao terminar.
5. **Rede.** Instalar dependências exige internet. Se o npm install falhar por restrição de rede ou de sandbox, peça aprovação para rodar o comando fora do sandbox; se não for possível, pare e informe o comando exato que devo rodar no meu terminal.
6. **Verificação honesta.** Nunca diga que algo está pronto sem ter rodado o comando que prova isso. Os valores esperados da seção 8 foram conferidos à mão: se um teste falhar, o erro está no código; não altere o valor esperado nem a precisão do teste para fazê-lo passar.
7. **Memória do projeto.** Crie e mantenha AGENTS.md e PLANO.md (seção 10). Se o contexto for compactado ou a sessão for retomada, recomece lendo esses dois arquivos.

## 1. OBJETIVO

Criar um site (SPA) com calculadoras e tabelas de consulta para estudantes e profissionais de mecânica industrial, usinagem e soldagem. Deve ser rápido, funcionar muito bem no celular (uso em oficina), rodar 100% no navegador (sem backend, sem APIs externas) e estar todo em português do Brasil (interface, comentários, README e relatório). Será publicado na Vercel.

O público é aluno de Técnico em Mecânica Industrial e de curso de Soldador. Por isso cada ferramenta deve mostrar COMO o resultado foi calculado (fórmula + valores substituídos), e não só o número final.

## 2. REGRAS DE OURO

1. Nunca invente valor técnico. Use somente as fórmulas e os dados deste documento: nada de pesquisa na web nem de memória para completar ou “corrigir” valores. Se faltar um dado confiável, deixe o campo para o usuário preencher e marque no código com // TODO-CONFERIR. Se achar que um valor deste documento está errado, mantenha-o, marque // TODO-CONFERIR e registre a dúvida no relatório final.
2. Cálculos são funções puras (sem React, sem efeitos colaterais), tipadas, em src/lib, cada uma com teste unitário.
3. Nunca exibir NaN, Infinity, -0 ou resultado de entrada inválida. Validar antes de calcular (número finito e maior que zero quando fizer sentido) e mostrar a mensagem de erro junto ao campo.
4. Aceitar vírgula e ponto como separador decimal (“1,5” e “1.5”). Exibir sempre no formato pt-BR (Intl.NumberFormat). Campos com inputMode="decimal". Guardar o texto digitado no estado e converter só ao calcular.
5. Todo campo mostra sua unidade; todo resultado mostra sua unidade.
6. Entregar funcionando: npm run build sem erros nem avisos de TypeScript, npm run test passando, sem código morto, sem console.log.
7. Identificadores em português sem acento (ex.: calcularRotacao). Comentários em português explicando a fórmula usada.
8. Não criar ferramentas além das listadas. Não usar backend, banco de dados, login, analytics nem anúncios.

## 3. STACK

- Vite + React + TypeScript (strict) + Tailwind CSS + react-router-dom + Vitest. Use as versões estáveis mais recentes que sejam compatíveis entre si e com o Node instalado: rode node -v e npm -v antes de escolher; se o Node for antigo demais para a versão atual do Vite, use a versão do Vite compatível e anote isso no relatório. Configure o Tailwind pelo método oficial da versão instalada, sem misturar sintaxes de versões diferentes.
- Scripts no package.json: dev, build (checagem de tipos + vite build), preview e test (vitest run). Devem funcionar em Windows, macOS e Linux (nada de sintaxe exclusiva de bash).
- Crie o projeto sem comandos interativos: use um gerador com flags não interativas ou escreva package.json, vite.config.ts, tsconfig e index.html à mão. Se a pasta já tiver ESPECIFICACAO.md ou AGENTS.md, não apague nem sobrescreva esses arquivos.
- Fontes por pacotes @fontsource (sem Google Fonts externo): Barlow Condensed (títulos), IBM Plex Sans (texto), JetBrains Mono (números).
- Ícones: lucide-react ou SVG próprio. PROIBIDO usar bibliotecas de componentes prontos (MUI, shadcn, Chakra etc.): o visual precisa ser autoral.
- Uma rota por ferramenta, carregada com React.lazy. Incluir vercel.json com rewrite de todas as rotas para /index.html.
- localStorage só para tema, favoritos, recentes e últimos valores digitados, sempre dentro de try/catch.

## 4. ESTRUTURA DE PASTAS

- Raiz: AGENTS.md, PLANO.md, README.md, RELATORIO-FINAL.md, vercel.json e os arquivos de configuração do projeto.
- src/lib/ — cálculos puros: numeros.ts (parse, format, validação), usinagem.ts, transmissao.ts, soldagem.ts, materiais.ts, unidades.ts, roscas.ts
- src/data/ — tabelas: velocidadesCorte.ts, eletrodos.ts, densidades.ts, fatoresUnidades.ts, roscasMetricas.ts
- src/components/ — ui/ (Campo, Resultado, FormulaPasso, Seletor, BotaoCopiar, Aviso), layout/ (Cabecalho, MenuLateral, Rodape, FerramentaLayout), diagramas/
- src/pages/ — Home + uma página por ferramenta
- src/config.ts — constantes do site, incluindo NOME\_AUTOR (usado no rodapé e no README)
- Testes ao lado de cada arquivo de lib, com o sufixo .test.ts (por exemplo, numeros.test.ts).

## 5. DESIGN (autoral; não pode parecer template)

Conceito: “painel de máquina-ferramenta”. Industrial, técnico, sóbrio.

- Tema escuro (padrão): fundo #0F1114, superfície #171A1F, borda #2B3038, texto #E8EAED, texto secundário #9AA3AE, acento âmbar-segurança #FFB400, erro #FF5C5C.
- Tema claro (“papel técnico”): fundo #F3F0E8 com malha milimetrada sutil feita em CSS, superfície #FBFAF6, borda #CFC9BA, texto #1A2430, acento #B86E00. Texto sobre fundo claro usa um tom mais escuro do acento para manter contraste AA.
- Alternância de tema no cabeçalho; respeitar prefers-color-scheme na primeira visita.
- Resultados principais em estilo “display digital” de máquina (DRO): fonte mono, tabular-nums, tamanho grande, âmbar sobre fundo quase preto, unidade menor ao lado, brilho discreto.
- Formas: cantos chanfrados (clip-path) em cards e botões, em vez de arredondados; linhas de cota finas como detalhe decorativo; faixa zebrada amarelo/preto em UM único lugar (borda do cabeçalho), nunca espalhada.
- Logo SVG próprio: porca sextavada com um dente de engrenagem. Favicon SVG.
- Home: busca (atalho “/”), ferramentas agrupadas por categoria em cards, seções “Favoritas” (estrela) e “Recentes”.
- Desktop: menu lateral por categoria e ferramenta em 2 colunas (entradas à esquerda; resultado e “como foi calculado” à direita). Celular: coluna única, resultado logo abaixo dos campos, alvos de toque de pelo menos 44px, fonte dos inputs de pelo menos 16px.
- EVITAR: gradientes roxos/azuis genéricos, cards brancos arredondados com sombra difusa, cara de dashboard SaaS, emojis como ícones, textos em inglês na interface.

## 6. PADRÃO DE TODA FERRAMENTA (componente FerramentaLayout)

Título + descrição de uma linha → botões “Usar exemplo” (preenche com o caso de teste da seção 8) e “Limpar” → campos com unidade → painel de resultado (DRO) → bloco “Como foi calculado” (fórmula escrita, depois com os valores substituídos, depois o resultado) → botão “Copiar resultado” (texto formatado) → aviso de uso quando aplicável. Os últimos valores digitados de cada ferramenta ficam salvos. Nas ferramentas sem caso de teste (7.6, 7.9 e 7.12), o exemplo é uma linha da própria tabela.

## 7. FERRAMENTAS (implementar nesta ordem)

### USINAGEM

**7.1 Rotação e velocidade de corte**

- Modo A: n \[rpm\] = 1000 · Vc / (π · D). Entradas: Vc \[m/min\], D \[mm\].
- Modo B: Vc \[m/min\] = π · D · n / 1000. Entradas: D \[mm\], n \[rpm\].
- Seletor de operação (torneamento, fresamento, furação) que só muda o rótulo de D (“diâmetro da peça” ou “diâmetro da ferramenta”).
- Tabela de Vc inicial (data/velocidadesCorte.ts), material x ferramenta, com botão “usar valor médio” que preenche Vc e mostra a faixa. Valores conservadores de partida, em m/min (HSS | metal duro):
  - Aço baixo carbono (até 0,3% C): 25-35 | 120-200
  - Aço médio carbono (0,3 a 0,6% C): 20-30 | 100-160
  - Aço liga / temperado e revenido: 12-20 | 70-130
  - Aço inoxidável austenítico: 10-18 | 80-140
  - Ferro fundido cinzento: 18-28 | 80-150
  - Alumínio e ligas: 60-120 | 200-500
  - Latão: 50-100 | 150-300
  - Bronze: 30-60 | 100-200
- Aviso: valores de partida; ajustar conforme máquina, rigidez, refrigeração e catálogo da ferramenta. Marcar a tabela com // TODO-CONFERIR.

**7.2 Avanço e tempo de usinagem**

- Torneamento e furação: Vf \[mm/min\] = f \[mm/rot\] · n.
- Fresamento: Vf \[mm/min\] = fz \[mm/dente\] · z · n.
- Tempo de corte: tc \[min\] = L / Vf (L = percurso total em mm, incluindo aproximação e saída). Mostrar também em min:s.

### TRANSMISSÃO

**7.3 Engrenagem cilíndrica de dentes retos (sistema módulo, ângulo de pressão 20°)**

- Entradas: m \[mm\], z. Saídas: diâmetro primitivo dp = m·z; diâmetro externo de = m·(z+2); diâmetro interno df = m·(z-2,5); passo p = π·m; altura do dente h = 2,25·m.
- Par de engrenagens (mesmo módulo). Entradas: m \[mm\] (comum às duas), z1 (motora), z2 (movida), n1 \[rpm\]. Saídas: i = z2/z1; n2 = n1/i; distância entre centros a = m·(z1+z2)/2.
- Aviso se z < 17 (risco de rebaixamento do pé do dente com 20°).

**7.4 Polias e correias**

- i = D2/D1; n2 = n1/i; velocidade da correia v \[m/s\] = π · D1 · n1 / (60 · 1000), com D1 em mm.
- Comprimento aproximado da correia aberta: L = 2C + (π/2)·(D1+D2) + (D2-D1)² / (4C), com C = distância entre centros \[mm\].
- Validação: C > (D1+D2)/2 (as polias não podem se tocar). Aviso se C < 0,7·(D1+D2) ou C > 2·(D1+D2) (fora da faixa recomendada).
- Aviso: valor aproximado; o comprimento comercial vem do catálogo do fabricante.

**7.5 Torque, potência e rotação**

- P \[W\] = T \[N·m\] · 2π · n / 60. O usuário escolhe qual grandeza calcular (T, P ou n); as outras duas são entradas.
- Potência aceita em W, kW, cv (1 cv = 735,49875 W) e hp (1 hp = 745,69987158 W). Internamente usar 60000/(2π) ≈ 9549,3 (não arredondar para 9550).
- Bloco “Redução”: dados T1, n1, i e rendimento η (padrão 95%): n2 = n1/i; T2 = T1 · i · η; P2 = P1 · η.

### SOLDAGEM

**7.6 Corrente por diâmetro de eletrodo revestido**

- Tabela (data/eletrodos.ts) para E6013 e E7018, diâmetros 2,5 / 3,25 / 4,0 / 5,0 mm. Mostrar a faixa e o valor central sugerido. Faixas típicas aproximadas (A):
  - E6013: 2,5 mm = 50-90 | 3,25 mm = 80-130 | 4,0 mm = 110-180 | 5,0 mm = 150-250
  - E7018: 2,5 mm = 70-110 | 3,25 mm = 90-150 | 4,0 mm = 130-200 | 5,0 mm = 180-260
- Destaque fixo na tela: “A faixa impressa na embalagem do eletrodo do fabricante tem prioridade.” Marcar com // TODO-CONFERIR.

**7.7 Aporte térmico**

- HI \[kJ/mm\] = η · V · I · 60 / (1000 · v), com v em mm/min. Mostrar também em kJ/cm (HI x 10).
- Entradas: processo, V \[V\], I \[A\], v \[mm/min\]. η padrão por processo (editável): eletrodo revestido 0,8; MIG/MAG 0,8; arame tubular 0,8; TIG 0,6.
- Nota: o limite de aporte depende do procedimento de soldagem (EPS/WPS).

**7.8 Estimativa de consumo de solda**

- Área da seção a preencher: filete (cateto a, em mm): A = a²/2. Junta de topo em V (espessura e, abertura de raiz g, nariz r, ângulo total do chanfro α): A = g·e + (e-r)²·tan(α/2).
- Área total = A · (1 + acréscimo/100), acréscimo padrão de 10% (reforço do cordão), editável.
- Massa depositada \[g\] = Área total \[mm²\] · comprimento \[mm\] / 1000 · densidade \[g/cm³\] (aço: 7,85).
- Consumo de consumível = massa depositada / rendimento. Rendimentos padrão editáveis: eletrodo revestido 60%; arame tubular 85%; MIG/MAG arame sólido 95%; TIG (vareta) 95%.
- Opcional: velocidade de soldagem \[mm/min\] → tempo de arco \[min\] = comprimento / velocidade. Para MIG/MAG e TIG: volume de gás \[L\] = vazão \[L/min\] · tempo de arco (vazões sugeridas, editáveis: MIG/MAG 12-18 L/min; TIG 6-12 L/min).

**7.9 Decodificador de eletrodo AWS**

- Dicionário em data/eletrodos.ts para E6010, E6011, E6013, E7018 e E7024. Explicar cada dígito: “E” = eletrodo; 60 ou 70 = resistência mínima à tração em ksi (60 ksi ≈ 414 MPa; 70 ksi ≈ 483 MPa); terceiro dígito 1 = todas as posições, 2 = plana e filete horizontal; último dígito = tipo de revestimento e corrente.
  - E6010: celulósico sódico, CC+
  - E6011: celulósico potássico, CA ou CC+
  - E6013: rutílico, CA ou CC
  - E7018: básico com pó de ferro, CA ou CC+
  - E7024: rutílico com pó de ferro, CA ou CC
- Código fora da lista: mostrar “não consta na tabela” (sem inventar).

### MATERIAIS E MEDIDAS

**7.10 Peso de materiais**

- Seções: barra redonda (V = π·d²/4·L), quadrada (a²·L), sextavada (s = medida entre faces; V = (√3/2)·s²·L), chata/chapa (e·l·c), tubo redondo (V = π·e·(D-e)·L). Entradas em mm; m = V · densidade.
- Densidades \[g/cm³\]: aço carbono 7,85; inox 304 7,93; alumínio 2,70; latão 8,50; cobre 8,96; bronze 8,80; ferro fundido cinzento 7,20; opção de densidade personalizada.
- Saídas: peso por peça \[kg\], peso por metro \[kg/m\] e total para N peças.

**7.11 Conversor de unidades**

- Grandezas: comprimento, força, pressão, torque, potência, velocidade, temperatura. Converter sempre via unidade-base, com fatores exatos: 1 pol = 25,4 mm; 1 pé = 304,8 mm; 1 kgf = 9,80665 N; 1 lbf = 4,4482216152605 N; 1 bar = 100000 Pa; 1 psi = 6894,757293168 Pa; 1 kgf/cm² = 98066,5 Pa; 1 atm = 101325 Pa; 1 kgf·m = 9,80665 N·m; 1 lbf·ft = 1,3558179483314 N·m; 1 cv = 735,49875 W; 1 hp = 745,69987158227 W; 1 pé/min = 0,00508 m/s; K = °C + 273,15; °F = °C · 9/5 + 32.
- Use somente as unidades citadas acima, as unidades-base do SI e seus prefixos decimais exatos (mm, cm, m, kW, kPa, MPa etc.); não acrescente unidades cujo fator não esteja neste documento.
- Botão de inverter (⇄) e tabela com todas as equivalências de uma só vez.

**7.12 Roscas métricas ISO**

- Tabela pesquisável (data/roscasMetricas.ts) com passo e broca para macho. NÃO calcular a broca: usar os valores da tabela.
  - Grossa (rosca: passo / broca, em mm): M3 0,5/2,5 | M4 0,7/3,3 | M5 0,8/4,2 | M6 1,0/5,0 | M8 1,25/6,8 | M10 1,5/8,5 | M12 1,75/10,2 | M14 2,0/12,0 | M16 2,0/14,0 | M18 2,5/15,5 | M20 2,5/17,5 | M22 2,5/19,5 | M24 3,0/21,0 | M27 3,0/24,0 | M30 3,5/26,5
  - Fina (rosca: broca em mm; o passo é o número depois do x): M8x1 7,0 | M10x1,25 8,8 | M12x1,5 10,5 | M14x1,5 12,5 | M16x1,5 14,5 | M18x1,5 16,5 | M20x1,5 18,5 | M24x2 22,0

## 8. CASOS DE TESTE OBRIGATÓRIOS (Vitest, com toBeCloseTo)

Estes valores foram conferidos à mão contra as fórmulas deste documento. Use toBeCloseTo com o mesmo número de casas decimais do valor esperado. Se um teste falhar, corrija o código, não o valor esperado.

- 7.1: Vc 30 m/min e D 20 mm → n = 477,5 rpm. D 50 mm e n 1000 rpm → Vc = 157,1 m/min.
- 7.2: fresamento fz 0,05, z 4, n 1200 → Vf = 240 mm/min; L 120 mm → 0,5 min (30 s). Torneamento f 0,2 e n 500 → Vf = 100 mm/min; L 150 mm → 1,5 min.
- 7.3: m 2 e z 20 → dp 40; de 44; df 35; p 6,283; h 4,5 (mm). Par z1 20 e z2 40, m 2 → i = 2,0; a = 60 mm.
- 7.4: D1 100, D2 250, n1 1750, C 500 → i = 2,5; n2 = 700 rpm; v = 9,163 m/s; L = 1561,0 mm.
- 7.5: 5 kW a 1750 rpm → T = 27,28 N·m; 5 kW = 6,80 cv.
- 7.7: MAG (η 0,8), 24 V, 200 A, 300 mm/min → 0,768 kJ/mm. TIG (η 0,6), 12 V, 120 A, 100 mm/min → 0,518 kJ/mm.
- 7.8: filete cateto 6 mm x 1000 mm, aço, acréscimo 0% → área 18,0 mm²; depositado 141,3 g; eletrodo revestido (60%) 235,5 g; arame sólido (95%) 148,7 g. Chanfro V: e 10, α 60°, g 2, r 1,5 → 61,71 mm².
- 7.10: barra redonda aço Ø20 x 1000 mm → 2,466 kg; chapa aço 1000 x 1000 x 1 mm → 7,85 kg; tubo redondo Ø50 x 3 x 1000 mm → 3,477 kg.
- 7.11: 1 pol = 25,4 mm; 1 bar = 14,504 psi; 1 cv = 0,7355 kW; 1 kgf = 9,80665 N.
- Entradas inválidas (vazio, zero, negativo, texto, divisão por zero) devem retornar erro claro em TODAS as funções.

## 9. QUALIDADE

- Acessibilidade: labels associados aos campos, aria-live="polite" no resultado, foco visível, navegação completa por teclado, contraste WCAG AA, respeitar prefers-reduced-motion.
- SEO básico: title, meta description, theme-color e Open Graph.
- Rodapé em todas as páginas: “Valores de referência para estudo e consulta. Não substituem normas, catálogos de fabricantes nem a EPS/WPS. Criado por João Victor dos Santos Duarte.” O nome vem da constante NOME\_AUTOR em src/config.ts.
- Meta de Lighthouse: 90 ou mais em desempenho e acessibilidade. Meça se for viável neste ambiente; se não for, registre “não medido” no relatório e não estime nem invente a nota.

## 10. PROCESSO E ENTREGA

1. **Antes de escrever o código do produto**, crie os dois arquivos abaixo e depois siga direto, sem esperar aprovação:
   - AGENTS.md (curto, até uns 60 linhas): objetivo em uma frase; comandos (instalar, dev, build, test); estrutura de pastas; resumo das regras de ouro (seção 2); o que significa “pronto” (seção 11); e a instrução de ler PLANO.md ao retomar o trabalho. Se já existir, complemente sem apagar o que há. Não copie este documento inteiro para dentro dele.
   - PLANO.md: checklist por fase e por ferramenta (7.1 a 7.12), com as seções “Progresso”, “Decisões” e “Problemas e pendências”. Marque cada item ao concluí-lo.
2. **Fases:**
   - FASE 1 - Fundação: projeto, Tailwind, tokens dos dois temas, fontes, layout (cabeçalho, menu, rodapé), Home com busca/favoritas/recentes, lib/numeros.ts, componentes base, vercel.json, Vitest.
   - FASE 2 - Usinagem (7.1, 7.2) e Transmissão (7.3 a 7.5).
   - FASE 3 - Soldagem (7.6 a 7.9).
   - FASE 4 - Materiais e medidas (7.10 a 7.12).
   - FASE 5 - Acabamento: diagramas SVG que reagem aos valores (peça com cota do diâmetro, par de engrenagens girando na proporção da relação, polias com correia; animações respeitando prefers-reduced-motion), responsivo, acessibilidade, meta tags, README. Se sobrar tempo: PWA instalável.
3. **Ao final de CADA fase**, rode npm run build e npm run test, corrija tudo antes de seguir e atualize o PLANO.md. Não avance com build quebrado nem com teste falhando.
4. **Conferência visual.** Se houver um navegador disponível (no app do Codex, o navegador integrado pelo plugin Browser), suba o site em segundo plano (npm run build e npm run preview), abra-o e confira em 1280px e em 390px de largura, nos dois temas: a Home e pelo menos três ferramentas de grupos diferentes. Verifique: sem rolagem horizontal em 390px, alvos de toque de pelo menos 44px, nenhum NaN na tela, contraste legível e diagramas acompanhando os valores. Salve capturas em docs/capturas/ quando conseguir. Se não houver navegador, não finja ter conferido: escreva “conferência visual não realizada” no relatório e liste o que devo olhar manualmente. Se Playwright ou outro navegador headless já estiver disponível e liberado no ambiente, pode usá-lo para essas checagens, sem obrigação de adicioná-lo ao projeto. Encerre o servidor ao terminar.
5. **Entrega.** README.md (como rodar, estrutura, fórmulas usadas, como publicar na Vercel: preset Vite, build npm run build, saída dist) e RELATORIO-FINAL.md com: o que foi feito, o que ficou de fora, decisões tomadas, lista dos itens TODO-CONFERIR (arquivo e linha), resultado do build e dos testes (comandos rodados e resumo da saída) e a situação da conferência visual e do Lighthouse. Se algo não foi verificado, diga isso claramente.
6. **Resposta final no chat.** Curta (até uns 10 linhas): o que foi entregue, resultado do build e dos testes, o que ficou pendente e onde está o RELATORIO-FINAL.md. O detalhe fica nos arquivos, não na mensagem.

## 11. CRITÉRIOS DE CONCLUSÃO

Só considere a tarefa concluída quando tudo abaixo for verdadeiro (ou estiver explicado no relatório):

- As 12 ferramentas existem, cada uma com sua rota carregada com React.lazy, aparecem na Home e no menu e abrem sem erro.
- Toda função de cálculo em src/lib tem teste; todos os casos da seção 8 passam; entradas inválidas retornam erro claro em todas as funções.
- npm run build termina sem erros nem avisos de TypeScript e npm run test passa; não há console.log nem código morto.
- Nenhum valor técnico veio de fora deste documento; todo dado incerto está com // TODO-CONFERIR e listado no relatório.
- Em todas as ferramentas funcionam: “Usar exemplo”, “Limpar”, “Como foi calculado”, “Copiar resultado” e a memória dos últimos valores. Tema claro/escuro, favoritas e recentes funcionam na Home.
- Os diagramas da Fase 5 existem e respeitam prefers-reduced-motion.
- vercel.json, rodapé em todas as páginas e meta tags estão presentes.
- AGENTS.md, PLANO.md, README.md e RELATORIO-FINAL.md existem e estão atualizados.
