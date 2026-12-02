import { describe, expect, it } from 'vitest';
import { calcularAvanco, calcularRotacao, calcularTempoCorte, calcularVelocidadeCorte, formatarTempoCorte } from './usinagem';

describe('usinagem', () => {
  it('calcula rotação e velocidade de corte', () => { expect(calcularRotacao(30, 20)).toBeCloseTo(477.5, 1); expect(calcularVelocidadeCorte(50, 1000)).toBeCloseTo(157.1, 1); });
  it('calcula avanço e tempo para fresamento e torneamento', () => {
    expect(calcularAvanco({ modo: 'fresamento', f: 0.05, z: 4, n: 1200 })).toBeCloseTo(240, 0);
    expect(calcularTempoCorte(120, 240)).toBeCloseTo(0.5, 1); expect(formatarTempoCorte(0.5)).toBe('0 min 30 s');
    expect(calcularAvanco({ modo: 'linear', f: 0.2, n: 500 })).toBeCloseTo(100, 0); expect(calcularTempoCorte(150, 100)).toBeCloseTo(1.5, 1);
  });
  it('rejeita entrada inválida e protege os divisores', () => {
    expect(() => calcularRotacao(0, 20)).toThrow(); expect(() => calcularRotacao(30, 0)).toThrow(); expect(() => calcularRotacao(-1, 20)).toThrow();
    expect(() => calcularVelocidadeCorte(-1, 2)).toThrow(); expect(() => calcularVelocidadeCorte(1, 0)).toThrow();
    expect(() => calcularAvanco({ modo: 'fresamento', f: 0.1, z: 0, n: 10 })).toThrow(); expect(() => calcularAvanco({ modo: 'linear', f: -0.1, n: 10 })).toThrow();
    expect(() => calcularTempoCorte(1, 0)).toThrow(); expect(() => calcularTempoCorte(-1, 1)).toThrow();
    expect(formatarTempoCorte(0)).toBe('0 min 00 s'); expect(() => formatarTempoCorte(-1)).toThrow();
  });
});
