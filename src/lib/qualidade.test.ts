import { describe, expect, it } from 'vitest';
import { calcularCapabilidade, calcularOee, calcularVidaRolamento } from './qualidade';

describe('qualidade', () => {
  it('calcula OEE e sinaliza desempenho acima de 100%', () => {
    expect(calcularOee(480, 60, 1, 380, 361)).toMatchObject({ disponibilidade: 87.5, desempenho: expect.closeTo(90.476, 3), qualidade: 95, oee: expect.closeTo(75.21, 2), alertaDesempenho: false });
    expect(calcularOee(10, 1, 2, 10, 9).alertaDesempenho).toBe(true);
  });
  it('calcula Cp e Cpk com resumo e medições amostrais', () => {
    expect(calcularCapabilidade(9.95, 10.05, 10.01, .01)).toMatchObject({ cp: expect.closeTo(1.667, 3), cpk: expect.closeTo(1.333, 3) });
    const valores = [10, 10.02, 9.98, 10.01, 10.03, 9.99, 10, 10.02, 10.01, 10];
    expect(calcularCapabilidade(9.95, 10.05, undefined, undefined, valores)).toMatchObject({ media: expect.closeTo(10.006, 3), desvio: expect.closeTo(.01506, 5), cp: expect.closeTo(1.107, 3), cpk: expect.closeTo(.974, 3) });
  });
  it('calcula vida L10 para esferas e rolos', () => {
    expect(calcularVidaRolamento(14000, 2000, 1500, 'esferas')).toMatchObject({ l10: 343, l10h: expect.closeTo(3811.1, 1) });
    expect(calcularVidaRolamento(14000, 2000, 1500, 'rolos')).toMatchObject({ l10: expect.closeTo(656.14, 2), l10h: expect.closeTo(7290.4, 1) });
  });
  it('rejeita entrada vazia, zero impróprio, negativa, texto e divisores zero', () => {
    for (const args of [[0, 0, 0, 0, 0], [-1, 0, 1, 1, 1], [480, 480, 1, 1, 1], [480, 0, 1, 0, 0], [480, 0, 1, 1, 2], ['texto' as unknown as number, 0, 1, 1, 1]]) expect(() => calcularOee(...args as [number, number, number, number, number])).toThrow();
    expect(() => calcularOee(480, -1, 1, 380, 361)).toThrow();
    expect(() => calcularCapabilidade(1, 1, 1, 1)).toThrow(); expect(() => calcularCapabilidade(1, 2, 1, 0)).toThrow(); expect(() => calcularCapabilidade(1, 2, 1, -1)).toThrow(); expect(() => calcularCapabilidade(1, 2, undefined, undefined, [1])).toThrow(); expect(() => calcularCapabilidade(1, 2, undefined, undefined, [1, 'texto' as unknown as number])).toThrow(); expect(() => calcularCapabilidade('texto' as unknown as number, 2, 1, 1)).toThrow();
    for (const args of [[0, 0, 0, 'esferas'], [-1, 1, 1, 'esferas'], [1, 0, 1, 'esferas'], [1, 1, 0, 'esferas'], ['texto' as unknown as number, 1, 1, 'esferas'], [1, 1, 1, 'invalido']]) expect(() => calcularVidaRolamento(...args as [number, number, number, 'esferas'])).toThrow();
  });
});
