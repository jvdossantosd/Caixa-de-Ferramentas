import { describe, expect, it } from 'vitest';
import { converterUnidade, converterUnidadePositiva, listarEquivalencias } from './unidades';

describe('unidades', () => {
  it('converte comprimento, pressão, potência e força', () => {
    expect(converterUnidade(1, 'comprimento', 'pol', 'mm')).toBeCloseTo(25.4, 1);
    expect(converterUnidadePositiva(25, 'comprimento', 'mm', 'm')).toBe(0.025);
    expect(converterUnidade(1, 'pressao', 'bar', 'psi')).toBeCloseTo(14.504, 3);
    expect(converterUnidade(1, 'potencia', 'cv', 'kW')).toBeCloseTo(0.7355, 4);
    expect(converterUnidade(1, 'forca', 'kgf', 'N')).toBeCloseTo(9.80665, 5);
  });
  it('converte temperatura e lista equivalências', () => {
    expect(converterUnidade(0, 'temperatura', 'C', 'K')).toBe(273.15); expect(converterUnidade(0, 'temperatura', 'C', 'F')).toBe(32);
    expect(converterUnidade(0, 'comprimento', 'mm', 'm')).toBe(0); expect(converterUnidade(-1, 'comprimento', 'mm', 'm')).toBe(-0.001);
    expect(converterUnidade(-2, 'pressao', 'bar', 'Pa')).toBe(-200000); expect(converterUnidade(-1, 'potencia', 'kW', 'W')).toBe(-1000);
    expect(converterUnidade(-40, 'temperatura', 'C', 'F')).toBe(-40);
    expect(listarEquivalencias(1, 'comprimento')).toHaveLength(5);
    expect(listarEquivalencias(0, 'comprimento')[0]?.valor).toBe(0); expect(listarEquivalencias(-1, 'comprimento')[0]?.valor).toBe(-1);
    expect(listarEquivalencias(1, 'comprimento', 'pol')[0]?.valor).toBe(25.4);
  });
  it('rejeita entradas inválidas', () => {
    expect(() => converterUnidade(1, 'desconhecida', 'a', 'b')).toThrow(); expect(() => converterUnidade(1, 'comprimento', 'mm', 'psi')).toThrow();
    expect(() => converterUnidade(Number.NaN, 'comprimento', 'mm', 'm')).toThrow();
    expect(() => converterUnidadePositiva(0, 'comprimento', 'mm', 'm')).toThrow(); expect(() => converterUnidadePositiva(-1, 'comprimento', 'mm', 'm')).toThrow();
    expect(() => listarEquivalencias(1, 'nope')).toThrow();
  });
});
