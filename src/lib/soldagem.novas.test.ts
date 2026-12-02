import { describe, expect, it } from 'vitest';
import { calcularCarbonoEquivalente, calcularCustoSoldaMetro } from './soldagem';

describe('novos cálculos de soldagem', () => {
  it('calcula o CE conforme IIW', () => {
    expect(calcularCarbonoEquivalente({ C: .2, Mn: 1.2, Cr: .1, Mo: .02, V: 0, Ni: .05, Cu: .1 })).toBeCloseTo(.434, 3);
    expect(calcularCarbonoEquivalente({ C: 0, Mn: 0, Cr: 0, Mo: 0, V: 0, Ni: 0, Cu: 0 })).toBe(0);
  });
  it('estima os custos do eletrodo e do arame sólido por metro', () => {
    const comum = { cateto: 6, acrescimo: 0, densidade: 7.85, fatorTrabalho: 40, custoHoraSoldador: 50 };
    const eletrodo = calcularCustoSoldaMetro({ ...comum, rendimento: 60, precoConsumivel: 20, velocidade: 150, vazaoGas: 0, precoGas: 0 });
    expect(eletrodo).toMatchObject({ massaGramasMetro: expect.closeTo(141.3, 1), consumoKgMetro: expect.closeTo(.2355, 4), custoConsumivel: expect.closeTo(4.71, 2), tempoArco: expect.closeTo(6.667, 3), maoDeObra: expect.closeTo(13.89, 2), custoTotal: expect.closeTo(18.6, 2) });
    const arame = calcularCustoSoldaMetro({ ...comum, rendimento: 95, precoConsumivel: 18, velocidade: 300, vazaoGas: 15, precoGas: 60 });
    expect(arame).toMatchObject({ consumoKgMetro: expect.closeTo(.14874, 5), custoConsumivel: expect.closeTo(2.68, 2), gasLitros: expect.closeTo(50, 0), custoGas: 3, maoDeObra: expect.closeTo(6.94, 2), custoTotal: expect.closeTo(12.62, 2) });
  });
  it('rejeita composição inválida e parâmetros que causariam divisão por zero', () => {
    expect(() => calcularCarbonoEquivalente({ C: -1, Mn: 0, Cr: 0, Mo: 0, V: 0, Ni: 0, Cu: 0 })).toThrow();
    expect(() => calcularCarbonoEquivalente({ C: 'texto' as unknown as number, Mn: 0, Cr: 0, Mo: 0, V: 0, Ni: 0, Cu: 0 })).toThrow();
    const comum = { cateto: 6, acrescimo: 0, densidade: 7.85, rendimento: 60, precoConsumivel: 20, velocidade: 150, vazaoGas: 0, precoGas: 0, fatorTrabalho: 40, custoHoraSoldador: 50 };
    for (const entrada of [{ ...comum, cateto: 0 }, { ...comum, cateto: -1 }, { ...comum, rendimento: 0 }, { ...comum, velocidade: 0 }, { ...comum, fatorTrabalho: 0 }, { ...comum, precoGas: -1 }, { ...comum, custoHoraSoldador: 'texto' as unknown as number }]) expect(() => calcularCustoSoldaMetro(entrada)).toThrow();
  });
});
