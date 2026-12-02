function validar(valor: unknown, nome: string, zeroPermitido = false): number {
  if (typeof valor !== 'number' || !Number.isFinite(valor)) throw new Error(`${nome}: informe um número válido.`);
  if (zeroPermitido ? valor < 0 : valor <= 0) throw new Error(`${nome}: o valor deve ser ${zeroPermitido ? 'maior ou igual a zero' : 'maior que zero'}.`);
  return Object.is(valor, -0) ? 0 : valor;
}
function inteiro(valor: unknown, nome: string, minimo: number): number {
  const numero = validar(valor, nome, minimo === 0);
  if (!Number.isInteger(numero) || numero < minimo) throw new Error(`${nome}: informe um número inteiro igual ou maior que ${minimo}.`);
  return numero;
}

// A leitura do paquímetro soma a escala fixa ao traço coincidente multiplicado pela resolução.
export function calcularLeituraPaquimetro(resolucao: number, escalaFixa: number, traco: number) {
  const divisores: Record<number, number> = { 0.1: 10, 0.05: 20, 0.02: 50 };
  validar(resolucao, 'Resolução'); inteiro(escalaFixa, 'Escala fixa', 0); inteiro(traco, 'Traço coincidente', 0);
  const divisao = divisores[resolucao];
  if (!divisao) throw new Error('Resolução: selecione 0,1 mm, 0,05 mm ou 0,02 mm.');
  if (traco >= divisao) throw new Error('Traço coincidente: deve ser menor que o número de divisões do nônio.');
  return { resolucao, divisao, leitura: escalaFixa + traco * resolucao };
}

// A leitura do micrômetro soma bainha, meio milímetro, tambor centesimal e nônio milesimal opcional.
export function calcularLeituraMicrometro(bainha: number, meioMilimetro: boolean, tambor: number, milesimal = false, tracoBainha = 0) {
  inteiro(bainha, 'Bainha', 0); inteiro(tambor, 'Tambor', 0); inteiro(tracoBainha, 'Traço do nônio da bainha', 0);
  if (tambor > 49) throw new Error('Tambor: informe um inteiro de 0 a 49.');
  if (milesimal && tracoBainha > 9) throw new Error('Traço do nônio da bainha: informe um inteiro de 0 a 9.');
  if (!milesimal && tracoBainha !== 0) throw new Error('Traço do nônio da bainha: só se aplica à opção milesimal.');
  return { leitura: bainha + (meioMilimetro ? 0.5 : 0) + tambor * 0.01 + (milesimal ? tracoBainha * 0.001 : 0), incremento: milesimal ? 0.001 : 0.01 };
}

// O gerador recebe sua fonte aleatória para que a mesma questão possa ser reproduzida em testes.
export function gerarLeituraTreino(aleatorio: () => number) {
  const sortear = () => { const valor = aleatorio(); if (!Number.isFinite(valor) || valor < 0 || valor >= 1) throw new Error('A fonte aleatória deve retornar um número entre 0 e 1.'); return valor; };
  const resolucoes = [0.1, 0.05, 0.02] as const;
  const resolucao = resolucoes[Math.floor(sortear() * resolucoes.length)]!;
  const divisao = Math.round(1 / resolucao);
  const escalaFixa = Math.floor(sortear() * 100);
  const traco = Math.floor(sortear() * divisao);
  return { resolucao, escalaFixa, traco, leitura: escalaFixa + traco * resolucao };
}

function lerPolegada(texto: string): number {
  const bruto = texto.trim();
  if (!bruto) throw new Error('Medida: informe um valor.');
  const misto = bruto.match(/^(-?\d+)\s+(\d+)\/(\d+)$/);
  if (misto) {
    const [, inteiroTexto, numeradorTexto, denominadorTexto] = misto;
    const denominador = Number(denominadorTexto);
    if (!denominador) throw new Error('Fração: o denominador não pode ser zero.');
    const sinal = inteiroTexto!.startsWith('-') ? -1 : 1;
    return sinal * (Math.abs(Number(inteiroTexto)) + Number(numeradorTexto) / denominador);
  }
  const fracao = bruto.match(/^(-?\d+)\/(\d+)$/);
  if (fracao) {
    const denominador = Number(fracao[2]);
    if (!denominador) throw new Error('Fração: o denominador não pode ser zero.');
    return Number(fracao[1]) / denominador;
  }
  const numero = Number(bruto.replace(',', '.'));
  if (!Number.isFinite(numero)) throw new Error('Medida: informe um decimal, fração ou número misto válido.');
  return numero;
}
function mdc(a: number, b: number): number { return b === 0 ? Math.abs(a) : mdc(b, a % b); }
function exibirFracao(valor: number, denominador: number): string {
  const total = Math.round(Math.abs(valor) * denominador);
  const todo = Math.floor(total / denominador); const resto = total % denominador; const divisor = mdc(resto, denominador) || 1;
  const sinal = valor < 0 ? '−' : '';
  if (!resto) return `${sinal}${todo}`;
  return `${sinal}${todo ? `${todo} ` : ''}${resto / divisor}/${denominador / divisor}`;
}

// A conversão usa 25,4 mm por polegada e arredonda a fração ao denominador selecionado.
export function converterPolegadaMilimetro(medida: string, unidade: 'pol' | 'mm', denominadorMaximo: number) {
  const opcoes = [2, 4, 8, 16, 32, 64, 128];
  if (!opcoes.includes(denominadorMaximo)) throw new Error('Denominador máximo inválido.');
  let pol: number;
  if (unidade === 'pol') pol = lerPolegada(medida);
  else if (unidade === 'mm') { const mm = Number(medida.trim().replace(',', '.')); if (!medida.trim() || !Number.isFinite(mm)) throw new Error('Medida: informe um número válido em milímetros.'); pol = mm / 25.4; }
  else throw new Error('Selecione polegadas ou milímetros.');
  if (!Number.isFinite(pol)) throw new Error('Medida fora da faixa válida.');
  const mm = pol * 25.4;
  const aproximada = Math.round(pol * denominadorMaximo) / denominadorMaximo;
  const erroPol = aproximada - pol;
  return { polegadas: pol, milimetros: mm, fracao: exibirFracao(aproximada, denominadorMaximo), erroPol: Object.is(erroPol, -0) ? 0 : erroPol, erroMm: Object.is(erroPol * 25.4, -0) ? 0 : erroPol * 25.4 };
}

// Conicidade, ângulos e deslocamento seguem as relações geométricas especificadas para o cone.
export function calcularTorneamentoConico(D: number, d: number, L: number, Lt?: number) {
  validar(D, 'D'); validar(d, 'd'); validar(L, 'L');
  if (D <= d) throw new Error('D deve ser maior que d.');
  if (Lt !== undefined) { validar(Lt, 'Comprimento total'); if (Lt < L) throw new Error('Comprimento total deve ser igual ou maior que L.'); }
  const diferenca = D - d; const conicidade = diferenca / L; const semiAngulo = Math.atan(diferenca / (2 * L)) * 180 / Math.PI;
  return { conicidade, razao: L / diferenca, semiAngulo, anguloTotal: 2 * semiAngulo, deslocamento: Lt === undefined ? undefined : diferenca / 2 * (Lt / L) };
}
