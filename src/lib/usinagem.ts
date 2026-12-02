import { exigirInteiroPositivo, exigirPositivo } from './numeros';

// n = 1000·Vc/(π·D), com Vc em m/min e D em mm.
export function calcularRotacao(vc: number, diametro: number): number {
  exigirPositivo(vc, 'Vc'); exigirPositivo(diametro, 'Diâmetro');
  return (1000 * vc) / (Math.PI * diametro);
}

// Vc = π·D·n/1000; a divisão converte a velocidade periférica para m/min.
export function calcularVelocidadeCorte(diametro: number, rotacao: number): number {
  exigirPositivo(diametro, 'Diâmetro'); exigirPositivo(rotacao, 'Rotação');
  return (Math.PI * diametro * rotacao) / 1000;
}

// O avanço linear combina avanço por rotação ou por dente com a rotação do eixo.
export function calcularAvanco(entrada: { modo: 'linear' | 'fresamento'; f: number; z?: number; n: number }): number {
  exigirPositivo(entrada.f, entrada.modo === 'fresamento' ? 'fz' : 'f'); exigirPositivo(entrada.n, 'n');
  if (entrada.modo === 'fresamento') return entrada.f * exigirInteiroPositivo(entrada.z ?? Number.NaN, 'z') * entrada.n;
  return entrada.f * entrada.n;
}

// O tempo de corte é o percurso total dividido pelo avanço linear.
export function calcularTempoCorte(percurso: number, avanco: number): number {
  exigirPositivo(percurso, 'Percurso'); exigirPositivo(avanco, 'Avanço');
  return percurso / avanco;
}

export function formatarTempoCorte(minutos: number): string {
  exigirPositivo(minutos, 'Tempo', true);
  const totalSegundos = Math.round(minutos * 60);
  return `${Math.floor(totalSegundos / 60)} min ${String(totalSegundos % 60).padStart(2, '0')} s`;
}
