import { eletrodosAws, faixasEletrodos } from '../data/eletrodos';
import { exigirPositivo } from './numeros';

export type ProcessoSoldagem = 'eletrodo revestido' | 'MIG/MAG' | 'arame tubular' | 'TIG';
// Calcula HI na unidade kJ/mm e converte para kJ/cm multiplicando por dez.
export function calcularAporteTermico(eficiencia: number, tensao: number, corrente: number, velocidade: number) {
  exigirPositivo(eficiencia, 'Eficiência'); exigirPositivo(tensao, 'Tensão'); exigirPositivo(corrente, 'Corrente'); exigirPositivo(velocidade, 'Velocidade');
  if (eficiencia > 1) throw new Error('A eficiência deve estar entre 0 e 1.');
  const kjMm = (eficiencia * tensao * corrente * 60) / (1000 * velocidade);
  return { kjMm, kjCm: kjMm * 10 };
}

// A seção triangular do filete tem área igual à metade do cateto ao quadrado.
export function calcularAreaFilete(cateto: number): number {
  exigirPositivo(cateto, 'Cateto');
  return cateto ** 2 / 2;
}

// Aplica diretamente a fórmula geométrica fornecida para o chanfro em V.
export function calcularAreaChanfro(e: number, abertura: number, nariz: number, angulo: number): number {
  exigirPositivo(e, 'Espessura'); exigirPositivo(abertura, 'Abertura de raiz', true); exigirPositivo(nariz, 'Nariz', true); exigirPositivo(angulo, 'Ângulo');
  if (nariz >= e) throw new Error('O nariz deve ser menor que a espessura.');
  if (angulo >= 180) throw new Error('O ângulo total deve ser menor que 180°.');
  return abertura * e + (e - nariz) ** 2 * Math.tan((angulo * Math.PI / 180) / 2);
}

// Soma o reforço, calcula a massa depositada e divide pelo rendimento do consumível.
export function calcularConsumoSolda(entrada: {
  area: number; acrescimo: number; comprimento: number; densidade: number; rendimento: number;
  velocidade?: number; vazaoGas?: number; processo?: ProcessoSoldagem;
}) {
  exigirPositivo(entrada.area, 'Área'); exigirPositivo(entrada.acrescimo, 'Acréscimo', true); exigirPositivo(entrada.comprimento, 'Comprimento');
  exigirPositivo(entrada.densidade, 'Densidade'); exigirPositivo(entrada.rendimento, 'Rendimento');
  if (entrada.rendimento > 1) throw new Error('O rendimento deve estar entre 0 e 1.');
  const areaTotal = entrada.area * (1 + entrada.acrescimo / 100);
  const massaDepositada = areaTotal * entrada.comprimento / 1000 * entrada.densidade;
  const massaConsumivel = massaDepositada / entrada.rendimento;
  let tempoArco: number | undefined;
  let volumeGas: number | undefined;
  if (entrada.velocidade !== undefined) {
    exigirPositivo(entrada.velocidade, 'Velocidade de soldagem');
    tempoArco = entrada.comprimento / entrada.velocidade;
    if (entrada.vazaoGas !== undefined && (entrada.processo === 'MIG/MAG' || entrada.processo === 'TIG')) {
      exigirPositivo(entrada.vazaoGas, 'Vazão de gás'); volumeGas = entrada.vazaoGas * tempoArco;
    }
  }
  return { areaTotal, massaDepositada, massaConsumivel, tempoArco, volumeGas };
}

export function consultarCorrenteEletrodo(eletrodo: string, diametro: number) {
  exigirPositivo(diametro, 'Diâmetro');
  const faixa = faixasEletrodos.find((item) => item.eletrodo === eletrodo && item.diametro === diametro);
  if (!faixa) throw new Error('Não há faixa de corrente para esta combinação na tabela.');
  return { minimo: faixa.minimo, maximo: faixa.maximo, central: (faixa.minimo + faixa.maximo) / 2 };
}

export function decodificarEletrodo(codigo: string) {
  const normalizado = codigo.trim().toUpperCase();
  if (!(normalizado in eletrodosAws)) return { encontrado: false as const, mensagem: 'não consta na tabela' };
  const dados = eletrodosAws[normalizado as keyof typeof eletrodosAws];
  const resistencia = normalizado.slice(1, 3);
  const posicao = normalizado[3] === '1' ? 'todas as posições' : 'plana e filete horizontal';
  return { encontrado: true as const, codigo: normalizado, resistencia: `${resistencia} ksi (≈ ${resistencia === '60' ? '414' : '483'} MPa)`, posicao, revestimento: dados.revestimento, corrente: dados.corrente };
}

function validarNaoNegativo(valor: unknown, nome: string, estrito = false): number {
  if (typeof valor !== 'number' || !Number.isFinite(valor)) throw new Error(`${nome}: informe um número válido.`);
  if (estrito ? valor <= 0 : valor < 0) throw new Error(`${nome}: valor inválido.`);
  return Object.is(valor, -0) ? 0 : valor;
}

// O carbono equivalente segue a fórmula IIW indicada para composição em porcentagem de massa.
export function calcularCarbonoEquivalente(composicao: { C: number; Mn: number; Cr: number; Mo: number; V: number; Ni: number; Cu: number }) {
  for (const [elemento, valor] of Object.entries(composicao)) validarNaoNegativo(valor, elemento);
  return composicao.C + composicao.Mn / 6 + (composicao.Cr + composicao.Mo + composicao.V) / 5 + (composicao.Ni + composicao.Cu) / 15;
}

// O custo linear soma consumível, gás e mão de obra ajustada pelo fator de trabalho.
export function calcularCustoSoldaMetro(entrada: { cateto: number; acrescimo: number; densidade: number; rendimento: number; precoConsumivel: number; velocidade: number; vazaoGas: number; precoGas: number; fatorTrabalho: number; custoHoraSoldador: number }) {
  const { cateto, acrescimo, densidade, rendimento, precoConsumivel, velocidade, vazaoGas, precoGas, fatorTrabalho, custoHoraSoldador } = entrada;
  validarNaoNegativo(cateto, 'Cateto', true); validarNaoNegativo(acrescimo, 'Acréscimo'); validarNaoNegativo(densidade, 'Densidade', true); validarNaoNegativo(rendimento, 'Rendimento', true); validarNaoNegativo(precoConsumivel, 'Preço do consumível'); validarNaoNegativo(velocidade, 'Velocidade', true); validarNaoNegativo(vazaoGas, 'Vazão de gás'); validarNaoNegativo(precoGas, 'Preço do gás'); validarNaoNegativo(fatorTrabalho, 'Fator de trabalho', true); validarNaoNegativo(custoHoraSoldador, 'Custo hora do soldador');
  if (rendimento > 100 || fatorTrabalho > 100) throw new Error('Rendimento e fator de trabalho não podem exceder 100%.');
  const area = cateto ** 2 / 2; const massa = area * (1 + acrescimo / 100) * densidade;
  const consumo = massa / (rendimento / 100) / 1000; const custoConsumivel = consumo * precoConsumivel;
  const tempoArco = 1000 / velocidade; const gasLitros = vazaoGas * tempoArco; const custoGas = gasLitros / 1000 * precoGas;
  const tempoTotal = tempoArco / (fatorTrabalho / 100); const maoDeObra = tempoTotal / 60 * custoHoraSoldador;
  return { area, massaGramasMetro: massa, consumoKgMetro: consumo, custoConsumivel, tempoArco, gasLitros, custoGas, tempoTotal, maoDeObra, custoTotal: custoConsumivel + custoGas + maoDeObra };
}
