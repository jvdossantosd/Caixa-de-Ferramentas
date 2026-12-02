import { describe, expect, it } from 'vitest';
import { calcularConfiabilidade } from './manutencao';

describe('manutenção', () => {
  it('calcula MTBF, MTTR, disponibilidade e confiabilidade', () => {
    expect(calcularConfiabilidade(720, 12, 4, 24)).toMatchObject({ mtbf: 180, mttr: 3, disponibilidade: expect.closeTo(98.36, 2), confiabilidade: expect.closeTo(87.52, 2) });
  });
  it('permite reparo zero e rejeita entradas inválidas', () => {
    expect(calcularConfiabilidade(10, 0, 1)).toEqual({ mtbf: 10, mttr: 0, disponibilidade: 100 });
    for (const args of [[0, 0, 1], [-1, 0, 1], [1, -1, 1], [1, 0, 0], [1, 0, 1.5], ['texto' as unknown as number, 0, 1], [1, 0, 1, -1]]) expect(() => calcularConfiabilidade(...args as [number, number, number, number?])).toThrow();
  });
});
