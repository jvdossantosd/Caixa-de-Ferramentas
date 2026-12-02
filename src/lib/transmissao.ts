import { exigirInteiroPositivo, exigirPositivo } from './numeros';

// Calcula os diâmetros e alturas do dente pelas relações do sistema módulo especificadas.
export function calcularEngrenagem(modulo: number, dentes: number) {
  exigirPositivo(modulo, 'Módulo'); exigirInteiroPositivo(dentes, 'Número de dentes');
  return { dp: modulo * dentes, de: modulo * (dentes + 2), df: modulo * (dentes - 2.5), passo: Math.PI * modulo, altura: 2.25 * modulo, aviso: dentes < 17 ? 'Risco de rebaixamento do pé do dente para menos de 17 dentes (20°).' : '' };
}

// A relação depende da contagem de dentes; a rotação movida e a distância usam essa relação e o módulo comum.
export function calcularParEngrenagens(modulo: number, z1: number, z2: number, n1: number) {
  exigirPositivo(modulo, 'Módulo'); exigirInteiroPositivo(z1, 'z1'); exigirInteiroPositivo(z2, 'z2'); exigirPositivo(n1, 'n1');
  const relacao = z2 / z1;
  return { relacao, n2: n1 / relacao, distancia: modulo * (z1 + z2) / 2, aviso: `${z1 < 17 || z2 < 17 ? 'Risco de rebaixamento do pé do dente para menos de 17 dentes (20°).' : ''}` };
}

// Aplica as expressões fornecidas para velocidade e comprimento aproximado de correia aberta.
export function calcularPolias(d1: number, d2: number, n1: number, centros: number) {
  exigirPositivo(d1, 'D1'); exigirPositivo(d2, 'D2'); exigirPositivo(n1, 'n1'); exigirPositivo(centros, 'Distância entre centros');
  if (centros <= (d1 + d2) / 2) throw new Error('A distância entre centros deve ser maior que a soma dos raios das polias.');
  const relacao = d2 / d1;
  const velocidade = (Math.PI * d1 * n1) / (60 * 1000);
  const comprimento = 2 * centros + (Math.PI / 2) * (d1 + d2) + (d2 - d1) ** 2 / (4 * centros);
  return { relacao, n2: n1 / relacao, velocidade, comprimento, aviso: centros < 0.7 * (d1 + d2) || centros > 2 * (d1 + d2) ? 'Distância fora da faixa recomendada (0,7 a 2 vezes a soma dos diâmetros).' : 'Comprimento aproximado; consulte o catálogo do fabricante.' };
}

export type UnidadePotencia = 'W' | 'kW' | 'cv' | 'hp';
export function potenciaParaW(valor: number, unidade: UnidadePotencia): number {
  exigirPositivo(valor, 'Potência');
  const fatores: Record<UnidadePotencia, number> = { W: 1, kW: 1000, cv: 735.49875, hp: 745.69987158 };
  if (!(unidade in fatores)) throw new Error('Unidade de potência inválida.');
  return valor * fatores[unidade];
}

// Isola a grandeza solicitada a partir de P = T·2π·n/60.
export function calcularTorquePotenciaRotacao(modo: 'torque' | 'potencia' | 'rotacao', torque?: number, potenciaW?: number, rotacao?: number) {
  if (modo === 'torque') {
    exigirPositivo(potenciaW ?? Number.NaN, 'Potência'); exigirPositivo(rotacao ?? Number.NaN, 'Rotação');
    return { valor: (potenciaW! * 60) / (2 * Math.PI * rotacao!), unidade: 'N·m', formula: 'T = P · 60 / (2π · n)' };
  }
  if (modo === 'potencia') {
    exigirPositivo(torque ?? Number.NaN, 'Torque'); exigirPositivo(rotacao ?? Number.NaN, 'Rotação');
    return { valor: torque! * 2 * Math.PI * rotacao! / 60, unidade: 'W', formula: 'P = T · 2π · n / 60' };
  }
  exigirPositivo(torque ?? Number.NaN, 'Torque'); exigirPositivo(potenciaW ?? Number.NaN, 'Potência');
  return { valor: (potenciaW! * 60) / (2 * Math.PI * torque!), unidade: 'rpm', formula: 'n = P · 60 / (2π · T)' };
}

// Converte a potência pela escala em watts como unidade intermediária.
export function converterPotencia(valor: number, de: UnidadePotencia, para: UnidadePotencia): number {
  const base = potenciaParaW(valor, de);
  return base / potenciaParaW(1, para);
}

// A redução altera rotação e torque pela relação e potência pelo rendimento.
export function calcularReducao(torque1: number, rotacao1: number, relacao: number, rendimento: number) {
  exigirPositivo(torque1, 'T1'); exigirPositivo(rotacao1, 'n1'); exigirPositivo(relacao, 'Relação');
  exigirPositivo(rendimento, 'Rendimento');
  if (rendimento > 1) throw new Error('O rendimento deve estar entre 0 e 1.');
  const rotacao2 = rotacao1 / relacao;
  const torque2 = torque1 * relacao * rendimento;
  const potencia1 = torque1 * 2 * Math.PI * rotacao1 / 60;
  return { rotacao2, torque2, potencia1, potencia2: potencia1 * rendimento };
}
