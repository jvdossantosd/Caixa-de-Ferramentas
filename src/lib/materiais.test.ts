import { describe, expect, it } from 'vitest';
import { calcularPesoMaterial, calcularVolumeMaterial } from './materiais';

describe('materiais', () => {
  it('calcula pesos de barra, chapa e tubo', () => {
    expect(calcularPesoMaterial('redonda', { d: 20 }, 1000, 7.85, 1).kgPorPeca).toBeCloseTo(2.466, 3);
    expect(calcularPesoMaterial('chata', { e: 1, l: 1000 }, 1000, 7.85, 1).kgPorPeca).toBeCloseTo(7.85, 2);
    expect(calcularPesoMaterial('tubo', { D: 50, e: 3 }, 1000, 7.85, 1).kgPorPeca).toBeCloseTo(3.477, 3);
  });
  it('calcula demais formas e rejeita entrada inválida', () => {
    expect(calcularVolumeMaterial('redonda', { d: 2 }, 3)).toBeCloseTo(3 * Math.PI, 8);
    expect(calcularVolumeMaterial('quadrada', { a: 2 }, 3)).toBe(12); expect(calcularVolumeMaterial('sextavada', { s: 2 }, 1)).toBeCloseTo(3.464, 3);
    expect(calcularVolumeMaterial('chata', { e: 2, l: 3 }, 4)).toBe(24);
    expect(calcularVolumeMaterial('tubo', { D: 10, e: 2 }, 5)).toBeCloseTo(80 * Math.PI, 8);
    expect(() => calcularVolumeMaterial('tubo', { D: 3, e: 3 }, 100)).toThrow(); expect(() => calcularPesoMaterial('redonda', { d: 0 }, 1, 7.85, 1)).toThrow();
    expect(() => calcularVolumeMaterial('redonda', { d: -1 }, 1)).toThrow();
    expect(() => calcularVolumeMaterial('redonda', { d: 1 }, 0)).toThrow();
    expect(() => calcularPesoMaterial('redonda', { d: 1 }, 1, 7.85, 0)).toThrow();
    expect(() => calcularPesoMaterial('redonda', { d: 1 }, 1, 7.85, -1)).toThrow();
  });
});
