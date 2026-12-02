import { densidades } from '../data/densidades';
import { faixasEletrodos } from '../data/eletrodos';
import { gruposUnidades } from '../data/fatoresUnidades';
import { velocidadesCorte } from '../data/velocidadesCorte';
import type { DefCampo } from './tiposFerramenta';
import { pesquisarRoscas } from './roscas';
import { calcularPesoMaterial } from './materiais';
import { exigirInteiroPositivo, exigirPositivo, formatarNumero, parseNumero } from './numeros';
import { calcularAporteTermico, calcularAreaChanfro, calcularAreaFilete, calcularConsumoSolda, consultarCorrenteEletrodo, decodificarEletrodo, calcularCarbonoEquivalente, calcularCustoSoldaMetro } from './soldagem';
import { calcularAvanco, calcularRotacao, calcularTempoCorte, calcularVelocidadeCorte, formatarTempoCorte } from './usinagem';
import { converterUnidade, listarEquivalencias } from './unidades';
import { calcularEngrenagem, calcularParEngrenagens, calcularPolias, calcularReducao, calcularTorquePotenciaRotacao, converterPotencia, potenciaParaW } from './transmissao';
import { calcularLeituraMicrometro, calcularLeituraPaquimetro, calcularTorneamentoConico, converterPolegadaMilimetro } from './metrologia';
import { calcularCustoUsinagem, calcularLoteEconomico, calcularPontoPedido, calcularTaktCapacidade } from './producao';
import { calcularConfiabilidade } from './manutencao';
import { calcularCapabilidade, calcularOee, calcularVidaRolamento } from './qualidade';

import { ferramentas, type FerramentaId, type FerramentaInfo } from '../data/ferramentas';
export { ferramentas, type FerramentaId, type FerramentaInfo } from '../data/ferramentas';
export type Saida = { titulo: string; valor: string | number; unidade?: string };
export type ResultadoFerramenta = { saidas: Saida[]; formula: string[]; avisos?: string[]; tabela?: { cabecalhos: string[]; linhas: string[][] } };
type Dados = Record<string, string>;

export function obterFerramenta(id: string): FerramentaInfo {
  const item = ferramentas.find((f) => f.id === id);
  if (!item) throw new Error('Ferramenta não encontrada.');
  return item;
}

export function valoresIniciais(item: FerramentaInfo): Dados { return { ...(item.inicial ?? item.exemplo) }; }

export function campoObrigatorio(campo: DefCampo, valores: Dados): boolean {
  return typeof campo.obrigatorio === 'function' ? campo.obrigatorio(valores) : campo.obrigatorio ?? (campo.tipo !== 'texto' && campo.tipo !== 'textarea' && campo.tipo !== 'selecao');
}

function n(valores: Dados, chave: string): number { return parseNumero(valores[chave] ?? ''); }
function fmt(valor: number, casas = 3): string { return formatarNumero(valor, casas); }
function fmtFixo(valor: number, casas: number): string { return new Intl.NumberFormat('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas }).format(valor); }
function saida(titulo: string, valor: number | string, unidade?: string, casas?: number): Saida { return { titulo, valor: typeof valor === 'number' ? casas === undefined ? fmt(valor) : fmtFixo(valor, casas) : valor, unidade }; }
function moeda(valor: number): string { return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(valor); }
function percentual(valor: number): string { return fmtFixo(valor, 2); }

export function calcularFerramenta(id: FerramentaId, v: Dados): ResultadoFerramenta {
  if (id === 'paquimetro-micrometro') {
    if (v.instrumento === 'paquimetro') {
      const p = calcularLeituraPaquimetro(n(v, 'resolucao'), n(v, 'escala'), n(v, 'traco'));
      return { saidas: [saida('Leitura do paquímetro', p.leitura, 'mm', 2)], formula: ['Leitura = escala fixa + traço coincidente · resolução', `${fmt(n(v, 'escala'))} + ${fmt(n(v, 'traco'), 0)} · ${fmt(p.resolucao)} = ${fmtFixo(p.leitura, 2)} mm`] };
    }
    const milesimal = v.precisao === 'milesimal'; const traco = milesimal ? n(v, 'tracoBainha') : 0; const p = calcularLeituraMicrometro(n(v, 'bainha'), v.meio === 'sim', n(v, 'tambor'), milesimal, traco);
    return { saidas: [saida('Leitura do micrômetro', p.leitura, 'mm', milesimal ? 3 : 2)], formula: ['Leitura = bainha + traço de meio milímetro + tambor · 0,01 + nônio da bainha · 0,001 (se milesimal)', `${fmt(n(v, 'bainha'), 0)} + ${v.meio === 'sim' ? '0,5' : '0'} + ${fmt(n(v, 'tambor'), 0)} · 0,01${milesimal ? ` + ${fmt(traco, 0)} · 0,001` : ''} = ${fmtFixo(p.leitura, milesimal ? 3 : 2)} mm`] };
  }
  if (id === 'polegada-milimetro') {
    const p = converterPolegadaMilimetro(v.medida ?? '', v.unidade as 'pol' | 'mm', n(v, 'denominador'));
    return { saidas: [saida('Polegadas decimais', p.polegadas, 'pol', 4), saida('Milímetros', p.milimetros, 'mm', 3), saida('Fração mais próxima', p.fracao), saida('Erro da fração', p.erroPol, 'pol', 4), saida('Erro da fração', p.erroMm, 'mm', 4)], formula: ['1 pol = 25,4 mm (exato)', `Medida informada: ${v.medida} ${v.unidade}; ${fmt(p.polegadas, 6)} pol · 25,4 = ${fmt(p.milimetros, 4)} mm`, `Fração: arredondar(${fmt(p.polegadas, 6)} · ${fmt(n(v, 'denominador'), 0)}) / ${fmt(n(v, 'denominador'), 0)} = ${p.fracao}; erro = fração − medida original` ] };
  }
  if (id === 'torneamento-conico') {
    const Lt = v.Lt?.trim() ? n(v, 'Lt') : undefined; const p = calcularTorneamentoConico(n(v, 'D'), n(v, 'd'), n(v, 'L'), Lt);
    return { saidas: [saida('Conicidade C', p.conicidade, 'C', 4), saida('Razão', `1:${fmt(p.razao, 2)}`), saida('Semiângulo α/2', p.semiAngulo, '°', 4), saida('Ângulo total α', p.anguloTotal, '°', 4), ...(p.deslocamento === undefined ? [] : [saida('Deslocamento do cabeçote móvel S', p.deslocamento, 'mm', 2)])], formula: ['C = (D − d) / L; α/2 = atan((D − d) / (2·L)); S = (D − d)/2 · (Lt/L)', `C = (${fmt(n(v, 'D'))} − ${fmt(n(v, 'd'))}) / ${fmt(n(v, 'L'))} = ${fmt(p.conicidade, 4)}; razão 1:${fmt(p.razao, 2)}`, `α/2 = atan((${fmt(n(v, 'D'))} − ${fmt(n(v, 'd'))}) / (2·${fmt(n(v, 'L'))})) = ${fmt(p.semiAngulo, 4)}°; α = ${fmt(p.anguloTotal, 4)}°`, ...(p.deslocamento === undefined ? [] : [`S = (${fmt(n(v, 'D'))} − ${fmt(n(v, 'd'))})/2 · (${fmt(Lt!)} / ${fmt(n(v, 'L'))}) = ${fmt(p.deslocamento, 2)} mm`])] };
  }
  if (id === 'takt-capacidade') {
    const ciclo = v.ciclo?.trim() ? n(v, 'ciclo') : undefined; const p = calcularTaktCapacidade(n(v, 'turno'), n(v, 'paradas'), n(v, 'demanda'), ciclo);
    return { saidas: [saida('Tempo disponível', p.disponivel, 'min'), saida('Takt time', p.takt, 'min/un'), saida('Takt time', p.taktSegundos, 's/un', 0), ...(p.capacidade === undefined ? [] : [saida('Capacidade', p.capacidade, 'un/turno'), saida('Demanda atendida', p.atendeDemanda ? 'Sim' : 'Não')])], formula: ['Tempo disponível = duração do turno − paradas; takt = tempo disponível / demanda', `${fmt(n(v, 'turno'))} − ${fmt(n(v, 'paradas'))} = ${fmt(p.disponivel)} min; ${fmt(p.disponivel)} / ${fmt(n(v, 'demanda'))} = ${fmt(p.takt)} min/un = ${fmt(p.taktSegundos, 0)} s/un`, ...(ciclo === undefined ? [] : [`Capacidade = ${fmt(p.disponivel)} / ${fmt(ciclo)} = ${fmt(p.capacidade!)} un/turno`])], avisos: p.capacidade !== undefined && !p.atendeDemanda ? ['A capacidade calculada é menor que a demanda do turno.'] : [] };
  }
  if (id === 'lote-economico') {
    const p = calcularLoteEconomico(n(v, 'demanda'), n(v, 'pedido'), n(v, 'estoque'), n(v, 'dias'));
    return { saidas: [saida('Lote econômico Qeco', p.quantidade, 'un', 3), saida('Pedidos por ano', p.pedidosAno, 'pedidos/ano', 3), saida('Intervalo entre pedidos', p.intervaloDias, 'dias', 1), saida('Custo anual de pedido e estoque', moeda(p.custoAnual), 'por ano')], formula: ['Qeco = √(2·D·S/H); pedidos = D/Qeco; intervalo = dias/ano ÷ pedidos', `Qeco = √(2·${fmt(n(v, 'demanda'))}·${moeda(n(v, 'pedido'))}/${moeda(n(v, 'estoque'))}) = ${fmt(p.quantidade, 3)} un`, `Pedidos = ${fmt(n(v, 'demanda'))}/${fmt(p.quantidade, 3)} = ${fmt(p.pedidosAno, 3)}; intervalo = ${fmt(n(v, 'dias'), 0)}/${fmt(p.pedidosAno, 3)} = ${fmt(p.intervaloDias, 1)} dias`, `Custo anual = pedidos·S + (Qeco/2)·H = ${moeda(p.custoAnual)} (sem custo de compra)`] };
  }
  if (id === 'ponto-pedido') {
    const calculado = v.modoES === 'calculado'; const es = calculado ? undefined : n(v, 'ES'); const detalhes = calculado ? { consumoMaximo: n(v, 'consumoMaximo'), prazoMaximo: n(v, 'prazoMaximo') } : undefined; const p = calcularPontoPedido(n(v, 'consumoMedio'), n(v, 'prazoMedio'), es, detalhes);
    return { saidas: [saida('Estoque de segurança ES', p.estoqueSeguranca, 'un'), saida('Ponto de pedido PP', p.pontoPedido, 'un')], formula: [calculado ? 'ES = consumo máximo · prazo máximo − consumo médio · prazo médio' : 'ES informado pelo usuário', ...(calculado ? [`ES = ${fmt(n(v, 'consumoMaximo'))}·${fmt(n(v, 'prazoMaximo'))} − ${fmt(n(v, 'consumoMedio'))}·${fmt(n(v, 'prazoMedio'))} = ${fmt(p.estoqueSeguranca)} un`] : []), `PP = consumo médio · prazo médio + ES = ${fmt(n(v, 'consumoMedio'))}·${fmt(n(v, 'prazoMedio'))} + ${fmt(p.estoqueSeguranca)} = ${fmt(p.pontoPedido)} un`] };
  }
  if (id === 'custo-usinagem') {
    const p = calcularCustoUsinagem(n(v, 'tc'), n(v, 'tnp'), n(v, 'setup'), n(v, 'lote'), n(v, 'maquina'), n(v, 'material'), n(v, 'ferramenta'));
    return { saidas: [saida('Tempo de ciclo', p.ciclo, 'min/peça'), saida('Tempo por peça com preparação', p.tempoPecaPreparada, 'min/peça'), saida('Custo por peça', moeda(p.custoPeca), 'por peça'), saida('Tempo total do lote', p.tempoLote, 'min'), saida('Produção sem preparação', p.pecasHora, 'peças/h')], formula: ['Ciclo = tc + tnp; tempo/peça = ciclo + preparação/lote', `${fmt(n(v, 'tc'))} + ${fmt(n(v, 'tnp'))} = ${fmt(p.ciclo)} min; ${fmt(p.ciclo)} + ${fmt(n(v, 'setup'))}/${fmt(n(v, 'lote'), 0)} = ${fmt(p.tempoPecaPreparada)} min/peça`, `Custo = tempo/60 · custo máquina-hora + material + ferramenta = ${moeda(p.custoPeca)} por peça`, `Tempo lote = preparação + lote · ciclo = ${fmt(p.tempoLote)} min; 60/ciclo = ${fmt(p.pecasHora)} peças/h`] };
  }
  if (id === 'mtbf-mttr') {
    const missao = v.missao?.trim() ? n(v, 'missao') : undefined; const p = calcularConfiabilidade(n(v, 'operacao'), n(v, 'reparo'), n(v, 'falhas'), missao);
    return { saidas: [saida('MTBF', p.mtbf, 'h'), saida('MTTR', p.mttr, 'h'), saida('Disponibilidade', percentual(p.disponibilidade), '%'), ...(p.confiabilidade === undefined ? [] : [saida('Confiabilidade R(t)', percentual(p.confiabilidade), '%')])], formula: ['MTBF = operação/falhas; MTTR = reparo/falhas; A = MTBF/(MTBF+MTTR)', `MTBF = ${fmt(n(v, 'operacao'))}/${fmt(n(v, 'falhas'), 0)} = ${fmt(p.mtbf)} h; MTTR = ${fmt(n(v, 'reparo'))}/${fmt(n(v, 'falhas'), 0)} = ${fmt(p.mttr)} h; A = ${percentual(p.disponibilidade)}%`, ...(p.confiabilidade === undefined ? [] : [`R(t) = e^(−t/MTBF) = e^(−${fmt(missao!)}/${fmt(p.mtbf)}) = ${percentual(p.confiabilidade)}%`])], avisos: p.confiabilidade === undefined ? [] : ['A confiabilidade calculada supõe taxa de falha constante.'] };
  }
  if (id === 'oee') {
    const p = calcularOee(n(v, 'planejado'), n(v, 'paradas'), n(v, 'cicloIdeal'), n(v, 'produzidas'), n(v, 'boas'));
    return { saidas: [saida('Disponibilidade', percentual(p.disponibilidade), '%'), saida('Desempenho', percentual(p.desempenho), '%'), saida('Qualidade', percentual(p.qualidade), '%'), saida('OEE', percentual(p.oee), '%')], formula: ['Disponibilidade = (planejado − paradas)/planejado; desempenho = ciclo ideal·produzidas/(planejado−paradas); qualidade = boas/produzidas', `A = (${fmt(n(v, 'planejado'))} − ${fmt(n(v, 'paradas'))})/${fmt(n(v, 'planejado'))} = ${percentual(p.disponibilidade)}%; P = ${fmt(n(v, 'cicloIdeal'))}·${fmt(n(v, 'produzidas'), 0)}/(${fmt(n(v, 'planejado'))}−${fmt(n(v, 'paradas'))}) = ${percentual(p.desempenho)}%`, `Q = ${fmt(n(v, 'boas'), 0)}/${fmt(n(v, 'produzidas'), 0)} = ${percentual(p.qualidade)}%; OEE = A·P·Q = ${percentual(p.oee)}%`], avisos: p.alertaDesempenho ? ['Desempenho acima de 100%; o ciclo ideal pode estar incorreto.'] : [] };
  }
  if (id === 'capabilidade') {
    let medicoes: number[] | undefined;
    if (v.modo === 'medicoes') { const partes = (v.medicoes ?? '').trim().split(/[;\s]+/).filter(Boolean); medicoes = partes.map((parte) => parseNumero(parte)); }
    const p = calcularCapabilidade(n(v, 'LIE'), n(v, 'LSE'), v.modo === 'resumo' ? n(v, 'media') : undefined, v.modo === 'resumo' ? n(v, 'sigma') : undefined, medicoes);
    return { saidas: [saida('Média μ', p.media), saida('Desvio-padrão', p.desvio), saida('Cp', p.cp), saida('Cpk', p.cpk)], formula: medicoes ? [`μ = ${fmt(p.media)}; s amostral (divisor n−1) = ${fmt(p.desvio)}; n = ${p.quantidade}`, `Cp = (${fmt(n(v, 'LSE'))}−${fmt(n(v, 'LIE'))})/(6·${fmt(p.desvio)}) = ${fmt(p.cp)}; Cpk = menor distância à especificação/(3·s) = ${fmt(p.cpk)}`] : [`Cp = (${fmt(n(v, 'LSE'))}−${fmt(n(v, 'LIE'))})/(6·${fmt(p.desvio)}) = ${fmt(p.cp)}`, `Cpk = min((${fmt(n(v, 'LSE'))}−${fmt(p.media)})/(3·${fmt(p.desvio)}), (${fmt(p.media)}−${fmt(n(v, 'LIE'))})/(3·${fmt(p.desvio)})) = ${fmt(p.cpk)}`], avisos: ['Cp e Cpk supõem processo estável e dados aproximadamente normais; poucas medições dão estimativas pouco confiáveis. O critério mínimo aceitável depende do cliente ou da norma aplicada.'] };
  }
  if (id === 'vida-rolamento') {
    const p = calcularVidaRolamento(n(v, 'C'), n(v, 'P'), n(v, 'n'), v.tipo as 'esferas' | 'rolos');
    return { saidas: [saida('Vida básica L10', p.l10, 'milhões de rotações'), saida('Vida básica L10h', p.l10h, 'h', 1)], formula: [`L10 = (C/P)^p; p = ${fmt(p.expoente, 4)}`, `L10 = (${fmt(n(v, 'C'))}/${fmt(n(v, 'P'))})^${fmt(p.expoente, 4)} = ${fmt(p.l10)} milhões de rotações`, `L10h = L10·1.000.000/(60·n) = ${fmt(p.l10h, 1)} h`], avisos: ['Vida básica para 90% de confiabilidade, sem fatores de ajuste; não substitui o cálculo do fabricante.'] };
  }
  if (id === 'carbono-equivalente') {
    const e = { C: n(v, 'C'), Mn: n(v, 'Mn'), Cr: n(v, 'Cr'), Mo: n(v, 'Mo'), V: n(v, 'V'), Ni: n(v, 'Ni'), Cu: n(v, 'Cu') }; const ce = calcularCarbonoEquivalente(e);
    return { saidas: [saida('Carbono equivalente CE', ce, '%', 3)], formula: ['CE = C + Mn/6 + (Cr + Mo + V)/5 + (Ni + Cu)/15', `CE = ${fmt(e.C)} + ${fmt(e.Mn)}/6 + (${fmt(e.Cr)}+${fmt(e.Mo)}+${fmt(e.V)})/5 + (${fmt(e.Ni)}+${fmt(e.Cu)})/15 = ${fmt(ce, 3)}%`], avisos: ['CE é apenas um indicador de soldabilidade. A necessidade de pré-aquecimento depende de espessura, processo, hidrogênio e da EPS/WPS.'] };
  }
  if (id === 'custo-solda-metro') {
    const entrada = { cateto: n(v, 'cateto'), acrescimo: n(v, 'acrescimo'), densidade: n(v, 'densidade'), rendimento: n(v, 'rendimento'), precoConsumivel: n(v, 'precoConsumivel'), velocidade: n(v, 'velocidade'), vazaoGas: n(v, 'vazaoGas'), precoGas: n(v, 'precoGas'), fatorTrabalho: n(v, 'fatorTrabalho'), custoHoraSoldador: n(v, 'custoHoraSoldador') }; const p = calcularCustoSoldaMetro(entrada);
    return { saidas: [saida('Massa depositada', p.massaGramasMetro, 'g/m', 1), saida('Consumo do consumível', p.consumoKgMetro, 'kg/m', 5), saida('Custo do consumível', moeda(p.custoConsumivel), '/m'), saida('Tempo de arco', p.tempoArco, 'min/m', 3), saida('Gás estimado', p.gasLitros, 'L/m', 1), saida('Custo do gás', moeda(p.custoGas), '/m'), saida('Tempo total', p.tempoTotal, 'min/m', 3), saida('Mão de obra', moeda(p.maoDeObra), '/m'), saida('Custo total', moeda(p.custoTotal), '/m')], formula: ['A = a²/2; massa depositada = A·(1 + acréscimo/100)·densidade', `A = ${fmt(entrada.cateto)}²/2 = ${fmt(p.area, 2)} mm²; massa = ${fmt(p.massaGramasMetro, 1)} g/m; consumo = massa/(rendimento/100)/1000 = ${fmt(p.consumoKgMetro, 5)} kg/m`, `Consumível = consumo·preço = ${moeda(p.custoConsumivel)}; arco = 1000/velocidade = ${fmt(p.tempoArco, 3)} min/m`, `Gás = vazão·arco/1000·preço = ${moeda(p.custoGas)}; tempo total = arco/(fator/100) = ${fmt(p.tempoTotal, 3)} min/m`, `Mão de obra = tempo total/60·custo hora = ${moeda(p.maoDeObra)}; total = ${moeda(p.custoTotal)}/m`] };
  }
  if (id === 'rotacao') {
    const modo = v.modo;
    const d = n(v, 'd');
    const diametroRotulo = v.operacao === 'torneamento' ? 'diâmetro da peça' : 'diâmetro da ferramenta';
    if (modo === 'rotacao') { const vc = n(v, 'vc'); const resultado = calcularRotacao(vc, d); return { saidas: [saida('Rotação calculada', resultado, 'rpm', 1)], formula: ['n = 1000 · Vc / (π · D)', `n = 1000 · ${fmt(vc)} / (π · ${fmt(d)}) = ${fmt(resultado, 1)} rpm`], avisos: ['Valores de partida; ajuste conforme máquina, rigidez, refrigeração e catálogo da ferramenta.'] }; }
    const rotacao = n(v, 'n'); const resultado = calcularVelocidadeCorte(d, rotacao);
    return { saidas: [saida('Velocidade de corte calculada', resultado, 'm/min', 1)], formula: ['Vc = π · D · n / 1000', `Vc = π · ${fmt(d)} · ${fmt(rotacao)} / 1000 = ${fmt(resultado, 1)} m/min`], avisos: [`D representa o ${diametroRotulo}.`, 'Valores de partida; ajuste conforme máquina, rigidez, refrigeração e catálogo da ferramenta.'] };
  }
  if (id === 'avanco') {
    const fresamento = v.modo === 'fresamento'; const f = n(v, fresamento ? 'fz' : 'f'); const dentes = fresamento ? exigirInteiroPositivo(n(v, 'z'), 'z') : undefined; const rotacao = n(v, 'n'); const percurso = n(v, 'L');
    const vf = calcularAvanco({ modo: fresamento ? 'fresamento' : 'linear', f, z: dentes, n: rotacao }); const tempo = calcularTempoCorte(percurso, vf);
    return { saidas: [saida('Avanço linear Vf', vf, 'mm/min'), saida('Tempo de corte', tempo, 'min'), saida('Tempo de corte formatado', formatarTempoCorte(tempo))], formula: [fresamento ? 'Vf = fz · z · n' : 'Vf = f · n', `Vf = ${fmt(f)}${dentes ? ` · ${dentes}` : ''} · ${fmt(rotacao)} = ${fmt(vf)} mm/min`, 'tc = L / Vf', `tc = ${fmt(percurso)} / ${fmt(vf)} = ${fmt(tempo)} min (${formatarTempoCorte(tempo)})`], avisos: ['L deve incluir aproximação e saída da ferramenta.'] };
  }
  if (id === 'engrenagens') {
    const modulo = n(v, 'm');
    if (v.modo === 'par') { const z1 = n(v, 'z1'), z2 = n(v, 'z2'), n1 = n(v, 'n1'); const p = calcularParEngrenagens(modulo, z1, z2, n1); return { saidas: [saida('Relação i', p.relacao, 'i', 1), saida('Rotação movida n2', p.n2, 'rpm', 0), saida('Distância entre centros a', p.distancia, 'mm', 0)], formula: ['i = z2 / z1; n2 = n1 / i; a = m · (z1 + z2) / 2', `i = ${z2} / ${z1} = ${fmt(p.relacao)}; n2 = ${fmt(n1)} / ${fmt(p.relacao)} = ${fmt(p.n2)} rpm`, `a = ${fmt(modulo)} · (${z1} + ${z2}) / 2 = ${fmt(p.distancia)} mm`], avisos: p.aviso ? [p.aviso] : [] }; }
    const z = n(v, 'z'); const g = calcularEngrenagem(modulo, z);
    return { saidas: [saida('Diâmetro primitivo dp', g.dp, 'mm', 0), saida('Diâmetro externo de', g.de, 'mm', 0), saida('Diâmetro interno df', g.df, 'mm', 0), saida('Passo p', g.passo, 'mm'), saida('Altura do dente h', g.altura, 'mm', 1)], formula: ['dp = m·z; de = m·(z+2); df = m·(z−2,5); p = π·m; h = 2,25·m', `m = ${fmt(modulo)} mm; z = ${z} → dp ${fmt(g.dp)}, de ${fmt(g.de)}, df ${fmt(g.df)}, p ${fmt(g.passo)}, h ${fmt(g.altura)} mm`], avisos: g.aviso ? [g.aviso] : [] };
  }
  if (id === 'polias') {
    const d1 = n(v, 'd1'), d2 = n(v, 'd2'), n1 = n(v, 'n1'), c = n(v, 'C'); const p = calcularPolias(d1, d2, n1, c);
    return { saidas: [saida('Relação i', p.relacao, 'i', 1), saida('Rotação movida n2', p.n2, 'rpm', 0), saida('Velocidade da correia', p.velocidade, 'm/s'), saida('Comprimento aproximado', p.comprimento, 'mm', 1)], formula: ['i = D2 / D1; n2 = n1 / i; v = π·D1·n1 / (60·1000)', `i = ${fmt(d2)} / ${fmt(d1)} = ${fmt(p.relacao)}; n2 = ${fmt(n1)} / ${fmt(p.relacao)} = ${fmt(p.n2)} rpm`, `v = π·${fmt(d1)}·${fmt(n1)} / 60000 = ${fmt(p.velocidade)} m/s`, 'L = 2C + (π/2)(D1+D2) + (D2−D1)²/(4C)', `L = 2·${fmt(c)} + (π/2)·(${fmt(d1)}+${fmt(d2)}) + (${fmt(d2)}−${fmt(d1)})²/(4·${fmt(c)}) = ${fmtFixo(p.comprimento, 1)} mm`], avisos: [p.aviso] };
  }
  if (id === 'potencia') {
    const modo = v.modo as 'torque' | 'potencia' | 'rotacao'; const unidadeP = v.unidadeP as 'W' | 'kW' | 'cv' | 'hp';
    const potenciaW = v.P ? potenciaParaW(n(v, 'P'), unidadeP) : undefined;
    const calculado = calcularTorquePotenciaRotacao(modo, v.T ? n(v, 'T') : undefined, potenciaW, v.n ? n(v, 'n') : undefined);
    const valorPrincipal = calculado.unidade === 'N·m' ? fmt(calculado.valor, 2) : calculado.valor;
    const saidas: Saida[] = [saida(`Resultado: ${modo}`, valorPrincipal, calculado.unidade)];
    let formula = [calculado.formula];
    if (v.P) {
      const emCv = converterPotencia(n(v, 'P'), unidadeP, 'cv');
      const cvFormatado = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(emCv);
      saidas.push(saida('Potência equivalente', cvFormatado, 'cv'));
      formula.push(`${fmt(n(v, 'P'))} ${unidadeP} = ${fmt(potenciaW!, 1)} W; ${fmt(potenciaW!, 1)} / 735,49875 = ${cvFormatado} cv`);
    }
    if (modo === 'torque') formula.push(`T = ${fmt(potenciaW!)} · 60 / (2π · ${fmt(n(v, 'n'))}) = ${fmt(calculado.valor, 2)} N·m`);
    if (modo === 'potencia') formula.push(`P = ${fmt(n(v, 'T'))} · 2π · ${fmt(n(v, 'n'))} / 60 = ${fmt(calculado.valor)} W`);
    if (modo === 'rotacao') formula.push(`n = ${fmt(potenciaW!)} · 60 / (2π · ${fmt(n(v, 'T'))}) = ${fmt(calculado.valor)} rpm`);
    const redCampos = ['T1', 'n1', 'i', 'eta'];
    if (redCampos.every((chave) => v[chave]?.trim())) {
      const reducao = calcularReducao(n(v, 'T1'), n(v, 'n1'), n(v, 'i'), n(v, 'eta'));
      saidas.push(saida('Redução — n2', reducao.rotacao2, 'rpm'), saida('Redução — T2', reducao.torque2, 'N·m'), saida('Redução — P2', reducao.potencia2, 'W'));
      formula = [...formula, 'Redução: n2 = n1/i; T2 = T1·i·η; P2 = P1·η', `n2 = ${fmt(n(v, 'n1'))}/${fmt(n(v, 'i'))} = ${fmt(reducao.rotacao2)} rpm; T2 = ${fmt(n(v, 'T1'))}·${fmt(n(v, 'i'))}·${fmt(n(v, 'eta'))} = ${fmt(reducao.torque2)} N·m; P2 = ${fmt(reducao.potencia1)}·${fmt(n(v, 'eta'))} = ${fmt(reducao.potencia2)} W`];
    }
    return { saidas, formula };
  }
  if (id === 'corrente-eletrodo') {
    const dados = consultarCorrenteEletrodo(v.eletrodo ?? '', n(v, 'diametro'));
    return { saidas: [saida('Faixa de corrente', `${fmt(dados.minimo, 0)}–${fmt(dados.maximo, 0)}`, 'A'), saida('Valor central sugerido', dados.central, 'A')], formula: ['Valor central = (corrente mínima + corrente máxima) / 2', `(${fmt(dados.minimo, 0)} + ${fmt(dados.maximo, 0)}) / 2 = ${fmt(dados.central, 1)} A`], avisos: ['A faixa impressa na embalagem do eletrodo do fabricante tem prioridade.'] };
  }
  if (id === 'aporte-termico') {
    const p = calcularAporteTermico(n(v, 'eta'), n(v, 'V'), n(v, 'I'), n(v, 'v'));
    return { saidas: [saida('Aporte térmico HI', p.kjMm, 'kJ/mm'), saida('Aporte térmico', p.kjCm, 'kJ/cm')], formula: ['HI = η · V · I · 60 / (1000 · v)', `HI = ${fmt(n(v, 'eta'))} · ${fmt(n(v, 'V'))} · ${fmt(n(v, 'I'))} · 60 / (1000 · ${fmt(n(v, 'v'))}) = ${fmt(p.kjMm)} kJ/mm`, `HI · 10 = ${fmt(p.kjCm)} kJ/cm`], avisos: ['O limite de aporte depende do procedimento de soldagem (EPS/WPS).'] };
  }
  if (id === 'consumo-solda') {
    const area = v.junta === 'filete' ? calcularAreaFilete(n(v, 'a')) : calcularAreaChanfro(n(v, 'e'), n(v, 'g'), n(v, 'r'), n(v, 'alfa'));
    const rendimento = n(v, 'rendimento'); const comp = n(v, 'comprimento'); const dens = n(v, 'densidade'); const acrescimo = n(v, 'acrescimo');
    const p = calcularConsumoSolda({ area, acrescimo, comprimento: comp, densidade: dens, rendimento, ...(v.velocidade ? { velocidade: n(v, 'velocidade') } : {}), ...(v.vazao ? { vazaoGas: n(v, 'vazao'), processo: v.processo as 'MIG/MAG' | 'TIG' } : {}) });
    const areaExibida = fmtFixo(area, v.junta === 'filete' ? 1 : 2);
    const formulaArea = v.junta === 'filete' ? `A = a²/2 = ${fmt(n(v, 'a'))}²/2 = ${areaExibida} mm²` : `A = g·e + (e−r)²·tan(α/2) = ${fmt(n(v, 'g'))}·${fmt(n(v, 'e'))} + (${fmt(n(v, 'e'))}−${fmt(n(v, 'r'))})²·tan(${fmt(n(v, 'alfa'))}°/2) = ${areaExibida} mm²`;
    const formulas = [formulaArea, `A total = A·(1 + ${fmt(acrescimo)} / 100) = ${fmt(p.areaTotal)} mm²`, `Massa depositada = ${fmt(p.areaTotal)}·${fmt(comp)}/1000·${fmt(dens)} = ${fmt(p.massaDepositada, 1)} g`, `Consumível = ${fmt(p.massaDepositada, 1)} / ${fmt(rendimento)} = ${fmt(p.massaConsumivel, 1)} g`];
    const saidas: Saida[] = [saida('Área da seção', areaExibida, 'mm²'), saida('Massa depositada', p.massaDepositada, 'g', 1), saida('Consumo de consumível', p.massaConsumivel, 'g', 1)];
    if (p.tempoArco !== undefined) { saidas.push(saida('Tempo de arco', p.tempoArco, 'min')); formulas.push(`Tempo de arco = ${fmt(comp)} / ${fmt(n(v, 'velocidade'))} = ${fmt(p.tempoArco)} min`); }
    if (p.volumeGas !== undefined) { saidas.push(saida('Volume estimado de gás', p.volumeGas, 'L')); formulas.push(`Volume de gás = ${fmt(n(v, 'vazao'))} · ${fmt(p.tempoArco ?? 0)} = ${fmt(p.volumeGas)} L`); }
    return { saidas, formula: formulas };
  }
  if (id === 'decodificador-aws') {
    const resposta = decodificarEletrodo(v.codigo ?? '');
    if (!resposta.encontrado) return { saidas: [saida('Código AWS', resposta.mensagem)], formula: ['Consulta ao dicionário de códigos previsto na tabela.'] };
    return { saidas: [saida('Resistência mínima à tração', resposta.resistencia), saida('Posições', resposta.posicao), saida('Tipo de revestimento', resposta.revestimento), saida('Corrente', resposta.corrente)], formula: ['E = eletrodo; os dois dígitos seguintes indicam resistência mínima à tração em ksi.', 'O terceiro dígito indica a posição; o último dígito corresponde ao tipo de revestimento e corrente.', `${resposta.codigo}: ${resposta.resistencia}; ${resposta.posicao}; ${resposta.revestimento}; ${resposta.corrente}`] };
  }
  if (id === 'peso-materiais') {
    const forma = v.forma as 'redonda' | 'quadrada' | 'sextavada' | 'chata' | 'tubo';
    const densidade = v.material === 'personalizado' ? n(v, 'densidade') : densidades[Number(v.material)]?.densidade;
    exigirPositivo(densidade ?? Number.NaN, 'Densidade');
    const dimensoes: Record<string, number> = {};
    for (const chave of ['d', 'a', 's', 'e', 'l', 'D']) if (v[chave]?.trim()) dimensoes[chave] = n(v, chave);
    const comprimento = n(v, 'L'), quantidade = n(v, 'N'); const p = calcularPesoMaterial(forma, dimensoes, comprimento, densidade!, quantidade);
    const expressaoVolume = forma === 'redonda' ? `π·${fmt(n(v, 'd'))}²/4·${fmt(comprimento)}` : forma === 'quadrada' ? `${fmt(n(v, 'a'))}²·${fmt(comprimento)}` : forma === 'sextavada' ? '(√3/2)·' + `${fmt(n(v, 's'))}²·${fmt(comprimento)}` : forma === 'chata' ? `${fmt(n(v, 'e'))}·${fmt(n(v, 'l'))}·${fmt(comprimento)}` : `π·${fmt(n(v, 'e'))}·(${fmt(n(v, 'D'))}−${fmt(n(v, 'e'))})·${fmt(comprimento)}`;
    const formula = forma === 'redonda' ? 'V = π·d²/4·L' : forma === 'quadrada' ? 'V = a²·L' : forma === 'sextavada' ? 'V = (√3/2)·s²·L' : forma === 'chata' ? 'V = e·l·L' : 'V = π·e·(D−e)·L';
    return { saidas: [saida('Peso por peça', p.kgPorPeca, 'kg'), saida('Peso por metro', p.kgPorMetro, 'kg/m'), saida('Peso total', p.kgTotal, 'kg')], formula: [formula, `V = ${expressaoVolume} = ${fmt(p.volumeMm3)} mm³`, `m = V·densidade; densidade = ${fmt(densidade!)} g/cm³; peso por peça = ${fmt(p.kgPorPeca)} kg`, `Peso total = ${fmt(p.kgPorPeca)}·${fmt(quantidade, 0)} = ${fmt(p.kgTotal)} kg`] };
  }
  if (id === 'conversor') {
    const grupo = gruposUnidades.find((g) => g.id === v.grupo)!;
    const valor = n(v, 'valor'); const convertido = converterUnidade(valor, grupo.id, v.de ?? '', v.para ?? '');
    const origem = grupo.unidades.find((u) => u.id === v.de)!; const destino = grupo.unidades.find((u) => u.id === v.para)!;
    const equivalencias = listarEquivalencias(valor, grupo.id, v.de);
    const formulasTemperatura: Record<string, string> = { C: 'K = °C + 273,15; °F = °C·9/5 + 32', F: '°C = (°F − 32)·5/9', K: '°C = K − 273,15' };
    const fatorOrigem = origem.fator; const fatorDestino = destino.fator;
    const memoria = grupo.temperatura ? (formulasTemperatura[v.de ?? 'C'] ?? 'Conversão de temperatura via °C.') : `${fmt(valor)}·${fmt(fatorOrigem, 8)} ${grupo.base} / ${fmt(fatorDestino, 8)} = ${fmt(convertido)} ${destino.rotulo}`;
    return { saidas: [saida('Conversão', convertido, destino.rotulo)], formula: [`Valor base: ${grupo.base}; conversão entre unidades pela unidade base.`, `${memoria}; ${fmt(valor)} ${origem.rotulo} = ${fmt(convertido)} ${destino.rotulo}`], tabela: { cabecalhos: ['Unidade', 'Equivalência'], linhas: equivalencias.map((item) => [item.unidade, fmt(item.valor)]) } };
  }
  if (id === 'roscas') {
    const resultados = pesquisarRoscas(v.consulta ?? '');
    return { saidas: [saida('Roscas encontradas', resultados.length)], formula: ['Passo e broca apresentados diretamente da tabela. A broca não é calculada.'], tabela: { cabecalhos: ['Rosca', 'Série', 'Passo [mm]', 'Broca para macho [mm]'], linhas: resultados.map((item) => [item.designacao, item.serie, fmt(item.passo), fmt(item.broca)]) } };
  }
  throw new Error('Ferramenta sem cálculo configurado.');
}

export function obterFaixaVelocidade(indice: string, ferramenta: string): { minimo: number; maximo: number; medio: number } {
  const material = velocidadesCorte[Number(indice)];
  if (!material || (ferramenta !== 'hss' && ferramenta !== 'metalDuro')) throw new Error('Selecione material e ferramenta da tabela.');
  const [minimo, maximo] = material[ferramenta]; return { minimo, maximo, medio: (minimo + maximo) / 2 };
}

export function obterTabelaEletrodos() { return faixasEletrodos.map((item) => ({ ...item, central: (item.minimo + item.maximo) / 2 })); }

export function obterTabelaRoscas(consulta: string) { return pesquisarRoscas(consulta).map((item) => ({ ...item })); }
