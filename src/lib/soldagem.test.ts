import { describe, expect, it } from 'vitest';
import { calcularAporteTermico, calcularAreaChanfro, calcularAreaFilete, calcularConsumoSolda, consultarCorrenteEletrodo, decodificarEletrodo } from './soldagem';

describe('soldagem', () => {
  it('calcula aporte térmico', () => { expect(calcularAporteTermico(0.8, 24, 200, 300).kjMm).toBeCloseTo(0.768, 3); expect(calcularAporteTermico(0.6, 12, 120, 100).kjMm).toBeCloseTo(0.518, 3); });
  it('calcula área e consumo de solda', () => {
    expect(calcularAreaFilete(6)).toBe(18); expect(calcularAreaChanfro(10, 2, 1.5, 60)).toBeCloseTo(61.71, 2);
    const base = { area: 18, acrescimo: 0, comprimento: 1000, densidade: 7.85 };
    expect(calcularConsumoSolda({ ...base, rendimento: 0.6 }).massaDepositada).toBeCloseTo(141.3, 1);
    expect(calcularConsumoSolda({ ...base, rendimento: 0.6 }).massaConsumivel).toBeCloseTo(235.5, 1);
    expect(calcularConsumoSolda({ ...base, rendimento: 0.95 }).massaConsumivel).toBeCloseTo(148.7, 1);
    const comGas = calcularConsumoSolda({ ...base, rendimento: 0.95, velocidade: 100, vazaoGas: 15, processo: 'MIG/MAG' });
    expect(comGas.tempoArco).toBeCloseTo(10, 0); expect(comGas.volumeGas).toBeCloseTo(150, 0);
  });
  it('consulta tabela e decodifica eletrodo', () => { expect(consultarCorrenteEletrodo('E6013', 2.5).central).toBe(70); expect(decodificarEletrodo('E7018').revestimento).toBe('básico com pó de ferro'); expect(decodificarEletrodo('E9999').mensagem).toBe('não consta na tabela'); });
  it('rejeita entradas inválidas', () => {
    expect(() => calcularAporteTermico(0.8, 24, 0, 300)).toThrow(); expect(() => calcularAporteTermico(0.8, 24, 200, 0)).toThrow(); expect(() => calcularAporteTermico(0.8, 24, -1, 300)).toThrow();
    expect(() => calcularAreaFilete(0)).toThrow(); expect(() => calcularAreaFilete(-1)).toThrow();
    expect(calcularAreaChanfro(10, 0, 0, 60)).toBeGreaterThanOrEqual(0);
    expect(() => calcularAreaChanfro(10, 2, 10, 60)).toThrow(); expect(() => calcularAreaChanfro(-1, 2, 1, 60)).toThrow(); expect(() => calcularAreaChanfro(10, 2, 1, 0)).toThrow(); expect(() => calcularAreaChanfro(10, 2, 1, 180)).toThrow();
    expect(() => calcularConsumoSolda({ area: 1, acrescimo: 0, comprimento: 1, densidade: 1, rendimento: 0 })).toThrow(); expect(() => calcularConsumoSolda({ area: 1, acrescimo: 0, comprimento: 1, densidade: 1, rendimento: 0.5, velocidade: 0 })).toThrow();
    expect(() => calcularConsumoSolda({ area: 1, acrescimo: 0, comprimento: 1, densidade: 1, rendimento: 0.5, velocidade: 1, vazaoGas: 0, processo: 'MIG/MAG' })).toThrow();
    expect(() => calcularConsumoSolda({ area: -1, acrescimo: 0, comprimento: 1, densidade: 1, rendimento: 0.5 })).toThrow();
    expect(() => consultarCorrenteEletrodo('E6013', 0)).toThrow(); expect(() => consultarCorrenteEletrodo('E6013', -1)).toThrow(); expect(() => consultarCorrenteEletrodo('E9999', 2.5)).toThrow();
  });

  it('trata código AWS vazio e desconhecido sem falhar', () => {
    expect(decodificarEletrodo('').encontrado).toBe(false);
    expect(decodificarEletrodo('E9999').encontrado).toBe(false);
  });
});
