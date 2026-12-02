export function parseNumero(texto: string): number {
  const limpo = texto.trim().replace(',', '.');
  if (!limpo || !/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(limpo)) {
    throw new Error('Digite um número válido.');
  }
  const numero = Number(limpo);
  if (!Number.isFinite(numero)) throw new Error('O número precisa ser finito.');
  return Object.is(numero, -0) ? 0 : numero;
}

export function exigirPositivo(valor: number, campo: string, permitirZero = false): number {
  if (!Number.isFinite(valor)) throw new Error(`${campo}: informe um número finito.`);
  if (permitirZero ? valor < 0 : valor <= 0) {
    throw new Error(`${campo}: informe um valor ${permitirZero ? 'maior ou igual a zero' : 'maior que zero'}.`);
  }
  return Object.is(valor, -0) ? 0 : valor;
}

export function exigirInteiroPositivo(valor: number, campo: string): number {
  exigirPositivo(valor, campo);
  if (!Number.isInteger(valor)) throw new Error(`${campo}: informe um número inteiro.`);
  return valor;
}

export function formatarNumero(valor: number, casas = 3): string {
  if (!Number.isFinite(valor)) return '—';
  const seguro = Object.is(valor, -0) ? 0 : valor;
  return new Intl.NumberFormat('pt-BR', { maximumFractionDigits: casas }).format(seguro);
}
