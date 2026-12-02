import { describe, expect, it } from 'vitest';
import { calcularCustoUsinagem, calcularLoteEconomico, calcularPontoPedido, calcularTaktCapacidade } from './producao';

describe('produção', () => {
  it('calcula takt e capacidade', () => {
    expect(calcularTaktCapacidade(480, 30, 90, 4.5)).toMatchObject({ disponivel: 450, takt: 5, taktSegundos: 300, capacidade: 100, atendeDemanda: true });
    expect(calcularTaktCapacidade(480, 30, 90, 6)).toMatchObject({ capacidade: 75, atendeDemanda: false });
    expect(calcularTaktCapacidade(480, 0, 90)).toMatchObject({ disponivel: 480, takt: expect.closeTo(5.333, 3) });
    expect(() => calcularTaktCapacidade(480, 30, 90, 0)).toThrow();
    expect(() => calcularTaktCapacidade(480, 30, 90, -1)).toThrow();
  });
  it('calcula EOQ e custos do lote', () => {
    expect(calcularLoteEconomico(1200, 50, 2)).toMatchObject({ quantidade: expect.closeTo(244.949, 3), pedidosAno: expect.closeTo(4.899, 3), intervaloDias: expect.closeTo(74.5, 1), custoAnual: expect.closeTo(489.9, 2) });
    expect(calcularLoteEconomico(1200, 50, 2, 360).intervaloDias).toBeCloseTo(73.48, 2);
  });
  it('calcula ponto de pedido com estoque informado ou estimado', () => {
    expect(calcularPontoPedido(20, 5, 30)).toEqual({ estoqueSeguranca: 30, pontoPedido: 130 });
    expect(calcularPontoPedido(20, 5, undefined, { consumoMaximo: 28, prazoMaximo: 6 })).toEqual({ estoqueSeguranca: 68, pontoPedido: 168 });
    expect(calcularPontoPedido(20, 5, 0)).toEqual({ estoqueSeguranca: 0, pontoPedido: 100 });
  });
  it('calcula custo e tempos de usinagem', () => {
    expect(calcularCustoUsinagem(3, 1, 60, 100, 120, 5, .5)).toEqual({ ciclo: 4, tempoPecaPreparada: 4.6, custoPeca: 14.7, tempoLote: 460, pecasHora: 15 });
    expect(calcularCustoUsinagem(3, 1, 60, 100, 120, 0, 0).custoPeca).toBeCloseTo(9.2, 10);
  });
  it('rejeita vazio, zero, negativo, texto e divisões impossíveis', () => {
    for (const args of [[0, 0, 0], [-1, 0, 1], [480, 480, 1], ['texto' as unknown as number, 0, 1], [480, 0, 0]]) expect(() => calcularTaktCapacidade(...args as [number, number, number])).toThrow();
    for (const args of [[0, 1, 1], [1, 0, 1], [1, 1, 0], ['texto' as unknown as number, 1, 1]]) expect(() => calcularLoteEconomico(...args as [number, number, number])).toThrow();
    expect(() => calcularLoteEconomico(1200, 50, 2, 0)).toThrow();
    for (const args of [[0, 1, 0], [1, 0, 0], [1, 1, -1], ['texto' as unknown as number, 1, 0]]) expect(() => calcularPontoPedido(...args as [number, number, number])).toThrow();
    expect(() => calcularPontoPedido(1, 1)).toThrow();
    expect(() => calcularPontoPedido(20, 5, undefined, { consumoMaximo: 19, prazoMaximo: 6 })).toThrow();
    expect(() => calcularPontoPedido(20, 5, undefined, { consumoMaximo: 'texto' as unknown as number, prazoMaximo: 6 })).toThrow();
    for (const args of [[0, 0, 0, 1, 0, 0, 0], [1, -1, 0, 1, 0, 0, 0], [1, 0, 0, 0, 0, 0, 0], ['texto' as unknown as number, 0, 0, 1, 0, 0, 0]]) expect(() => calcularCustoUsinagem(...args as [number, number, number, number, number, number, number])).toThrow();
  });
});
