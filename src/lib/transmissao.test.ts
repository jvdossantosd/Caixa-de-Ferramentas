import { describe, expect, it } from 'vitest';
import { calcularEngrenagem, calcularParEngrenagens, calcularPolias, calcularReducao, calcularTorquePotenciaRotacao, converterPotencia, potenciaParaW } from './transmissao';

describe('transmissao', () => {
  it('calcula engrenagem e par', () => {
    const g = calcularEngrenagem(2, 20); expect(g.dp).toBeCloseTo(40, 0); expect(g.de).toBeCloseTo(44, 0); expect(g.df).toBeCloseTo(35, 0); expect(g.passo).toBeCloseTo(6.283, 3); expect(g.altura).toBeCloseTo(4.5, 1);
    expect(calcularEngrenagem(2, 16).aviso).toMatch(/rebaixamento/);
    const p = calcularParEngrenagens(2, 20, 40, 1000); expect(p.relacao).toBeCloseTo(2.0, 1); expect(p.distancia).toBeCloseTo(60, 0); expect(p.n2).toBeCloseTo(500, 0);
  });
  it('calcula polias e transmissão por correia', () => { const p = calcularPolias(100, 250, 1750, 500); expect(p.relacao).toBeCloseTo(2.5, 1); expect(p.n2).toBeCloseTo(700, 0); expect(p.velocidade).toBeCloseTo(9.163, 3); expect(p.comprimento).toBeCloseTo(1561.0, 1); expect(calcularPolias(100, 250, 100, 200).aviso).toMatch(/fora da faixa/); });
  it('calcula torque, potência, rotação e conversões', () => { expect(calcularTorquePotenciaRotacao('torque', undefined, 5000, 1750).valor).toBeCloseTo(27.28, 2); expect(calcularTorquePotenciaRotacao('potencia', 10, undefined, 1000).valor).toBeCloseTo(1047.198, 3); expect(calcularTorquePotenciaRotacao('rotacao', 10, 1000).valor).toBeCloseTo(954.93, 2); expect(potenciaParaW(1, 'cv')).toBeCloseTo(735.49875, 5); expect(converterPotencia(5, 'kW', 'cv')).toBeCloseTo(6.80, 2); expect(() => potenciaParaW(1, 'inválida' as 'cv')).toThrow(/Unidade/); });
  it('rejeita entradas inválidas e protege os divisores', () => {
    expect(() => calcularEngrenagem(2, 0)).toThrow(); expect(() => calcularEngrenagem(2, -1)).toThrow();
    expect(() => calcularParEngrenagens(2, 0, 40, 1000)).toThrow(); expect(() => calcularParEngrenagens(2, -1, 40, 1000)).toThrow();
    expect(() => calcularPolias(100, 250, 100, 100)).toThrow(); expect(() => calcularPolias(100, 250, 100, 0)).toThrow(); expect(() => calcularPolias(0, 250, 100, 500)).toThrow(); expect(() => calcularPolias(-1, 250, 100, 500)).toThrow();
    expect(() => calcularReducao(1, 1, 0, 0.9)).toThrow(); expect(() => calcularReducao(-1, 1, 1, 0.9)).toThrow(); expect(() => calcularReducao(1, 1, 1, 1.1)).toThrow();
    expect(() => calcularReducao(1, 1, 1, 0)).toThrow();
    expect(() => calcularTorquePotenciaRotacao('potencia', 0, undefined, 1)).toThrow();
    expect(() => calcularTorquePotenciaRotacao('potencia', -1, undefined, 1)).toThrow();
    expect(() => calcularTorquePotenciaRotacao('torque', undefined, 100, 0)).toThrow();
    expect(() => calcularTorquePotenciaRotacao('rotacao', 0, 100)).toThrow();
    expect(() => potenciaParaW(0, 'cv')).toThrow(); expect(() => potenciaParaW(-1, 'cv')).toThrow();
    expect(() => converterPotencia(0, 'kW', 'cv')).toThrow(); expect(() => converterPotencia(-1, 'kW', 'cv')).toThrow();
    expect(() => converterPotencia(1, 'kW', 'inválida' as 'cv')).toThrow();
  });
});
