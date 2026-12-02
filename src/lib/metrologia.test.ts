import { describe, expect, it } from 'vitest';
import { calcularLeituraMicrometro, calcularLeituraPaquimetro, calcularTorneamentoConico, converterPolegadaMilimetro, gerarLeituraTreino } from './metrologia';

describe('metrologia', () => {
  it('lê paquímetros e micrômetros nos valores especificados', () => {
    expect(calcularLeituraPaquimetro(.05, 12, 7).leitura).toBeCloseTo(12.35, 2);
    expect(calcularLeituraPaquimetro(.02, 23, 31).leitura).toBeCloseTo(23.62, 2);
    expect(calcularLeituraMicrometro(7, true, 23).leitura).toBeCloseTo(7.73, 2);
    expect(calcularLeituraMicrometro(7, true, 23, true, 4).leitura).toBeCloseTo(7.734, 3);
    expect(calcularLeituraPaquimetro(.1, 0, 0).leitura).toBe(0);
    expect(calcularLeituraMicrometro(0, false, 0).leitura).toBe(0);
  });
  it('gera treino determinístico e rejeita fonte aleatória inválida', () => {
    expect(gerarLeituraTreino(() => .5)).toEqual({ resolucao: .05, escalaFixa: 50, traco: 10, leitura: 50.5 });
    expect(gerarLeituraTreino(() => 0)).toEqual({ resolucao: .1, escalaFixa: 0, traco: 0, leitura: 0 });
    for (const valor of [1, -0.1, Number.NaN, Number.POSITIVE_INFINITY, 'texto' as unknown as number]) {
      expect(() => gerarLeituraTreino(() => valor)).toThrow();
    }
  });
  it('converte polegadas decimais e fracionárias e aproxima a fração', () => {
    expect(converterPolegadaMilimetro('3/8', 'pol', 64).milimetros).toBeCloseTo(9.525, 3);
    expect(converterPolegadaMilimetro('1 1/4', 'pol', 64).milimetros).toBeCloseTo(31.75, 2);
    expect(converterPolegadaMilimetro('10', 'mm', 64).polegadas).toBeCloseTo(.3937, 4);
    expect(converterPolegadaMilimetro('10', 'mm', 64)).toMatchObject({ fracao: '25/64' });
    expect(converterPolegadaMilimetro('10', 'mm', 64).erroMm).toBeCloseTo(-.0781, 4);
    expect(converterPolegadaMilimetro('10', 'mm', 8)).toMatchObject({ fracao: '3/8' });
    expect(converterPolegadaMilimetro('10', 'mm', 8).erroMm).toBeCloseTo(-.475, 3);
    expect(converterPolegadaMilimetro('0', 'pol', 64).milimetros).toBe(0);
    expect(converterPolegadaMilimetro('-25,4', 'mm', 64).polegadas).toBe(-1);
  });
  it('calcula torneamento cônico', () => {
    expect(calcularTorneamentoConico(40, 30, 50, 200)).toMatchObject({ conicidade: .2, razao: 5, deslocamento: 20 });
    expect(calcularTorneamentoConico(40, 30, 50).semiAngulo).toBeCloseTo(5.7106, 4);
    expect(calcularTorneamentoConico(40, 30, 50).anguloTotal).toBeCloseTo(11.4212, 4);
  });
  it('rejeita entradas inválidas em cada cálculo', () => {
    for (const args of [[0, 0, 0], [-.05, 1, 1], [.05, -1, 1], [.05, 1, -1], ['texto' as unknown as number, 1, 1]]) expect(() => calcularLeituraPaquimetro(...args as [number, number, number])).toThrow();
    expect(() => calcularLeituraPaquimetro(.05, 1, 20)).toThrow();
    for (const args of [[-1, false, 0], [1, false, 50], [1, false, 1, true, 10], ['' as unknown as number, false, 1], ['texto' as unknown as number, false, 1]]) expect(() => calcularLeituraMicrometro(...args as [number, boolean, number, boolean?, number?])).toThrow();
    for (const args of [['', 'pol', 64], ['texto', 'pol', 64], ['3/0', 'pol', 64], ['10', 'mm', 0], ['10', 'mm', 64]]) { if (args[0] !== '10' || args[2] === 0) expect(() => converterPolegadaMilimetro(...args as [string, 'pol' | 'mm', number])).toThrow(); }
    for (const args of [[0, 0, 0], [40, 40, 50], [40, 30, 0], [40, 30, 50, 20], ['texto' as unknown as number, 30, 50]]) expect(() => calcularTorneamentoConico(...args as [number, number, number, number?])).toThrow();
  });
});
