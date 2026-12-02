function validar(valor: unknown, nome: string, minimo = 0, estrito = false): number {
  if (typeof valor !== 'number' || !Number.isFinite(valor)) throw new Error(`${nome}: informe um número válido.`);
  if (estrito ? valor <= minimo : valor < minimo) throw new Error(`${nome}: valor inválido.`);
  return Object.is(valor, -0) ? 0 : valor;
}

// MTBF/MTTR dividem os tempos pelo total de falhas; R(t) assume taxa de falha constante.
export function calcularConfiabilidade(operacao: number, reparo: number, falhas: number, missao?: number) {
  validar(operacao, 'Tempo total de operação', 0, true); validar(reparo, 'Tempo total de reparo'); validar(falhas, 'Número de falhas', 1);
  if (!Number.isInteger(falhas)) throw new Error('Número de falhas: informe um inteiro maior ou igual a 1.');
  const mtbf = operacao / falhas; const mttr = reparo / falhas; const disponibilidade = 100 * mtbf / (mtbf + mttr);
  if (missao === undefined) return { mtbf, mttr, disponibilidade };
  validar(missao, 'Tempo de missão');
  return { mtbf, mttr, disponibilidade, confiabilidade: Math.exp(-missao / mtbf) * 100 };
}
