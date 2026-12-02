import { describe, expect, it } from 'vitest';
import { exigirInteiroPositivo, exigirPositivo, formatarNumero, parseNumero } from './numeros';

describe('numeros', () => {
  it('aceita vírgula e ponto decimal', () => { expect(parseNumero('1,5')).toBe(1.5); expect(parseNumero('1.5')).toBe(1.5); });
  it('rejeita vazio, texto, infinito e valores não positivos', () => {
    for (const entrada of ['', 'abc', 'Infinity']) expect(() => parseNumero(entrada)).toThrow();
    for (const entrada of [0, -2, Number.NaN, Number.POSITIVE_INFINITY]) expect(() => exigirPositivo(entrada, 'D')).toThrow();
  });
  it('valida inteiros e formata em pt-BR sem -0', () => {
    expect(parseNumero('0')).toBe(0); expect(parseNumero('-2')).toBe(-2);
    expect(() => exigirInteiroPositivo(0, 'z')).toThrow(); expect(() => exigirInteiroPositivo(-1, 'z')).toThrow();
    expect(() => exigirInteiroPositivo(2.5, 'z')).toThrow(/inteiro/);
    expect(formatarNumero(-0)).toBe('0');
    expect(formatarNumero(1.5)).toBe('1,5');
    expect(formatarNumero(Number.POSITIVE_INFINITY)).toBe('—');
  });
});
