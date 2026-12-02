import { describe, expect, it } from 'vitest';
import { calcularFerramenta, ferramentas, valoresIniciais, campoObrigatorio, obterFerramenta, obterFaixaVelocidade, obterTabelaEletrodos, obterTabelaRoscas } from './ferramentas';

describe('apresentação dos cálculos das doze ferramentas', () => {
  it('calcula e mostra memória de cálculo para cada exemplo da interface', () => {
    const rotacao = calcularFerramenta('rotacao', valoresIniciais(ferramentas[0]!));
    expect(rotacao.saidas[0]?.valor).toBe('477,5'); expect(rotacao.formula.join(' ')).toContain('477,5 rpm');
    const avanco = calcularFerramenta('avanco', valoresIniciais(ferramentas[1]!));
    expect(avanco.saidas[0]?.valor).toBe('240'); expect(avanco.saidas[1]?.valor).toBe('0,5');
    const engrenagens = calcularFerramenta('engrenagens', valoresIniciais(ferramentas[2]!));
    expect(engrenagens.saidas[0]?.valor).toBe('40');
    const polias = calcularFerramenta('polias', valoresIniciais(ferramentas[3]!));
    expect(polias.saidas[2]?.valor).toBe('9,163'); expect(polias.saidas[3]?.valor).toBe('1.561,0');
    const potencia = calcularFerramenta('potencia', valoresIniciais(ferramentas[4]!));
    expect(potencia.saidas[0]?.valor).toBe('27,28'); expect(potencia.formula.join(' ')).toContain('6,80 cv');
    const corrente = calcularFerramenta('corrente-eletrodo', valoresIniciais(ferramentas[5]!));
    expect(corrente.saidas[1]?.valor).toBe('70');
    const aporte = calcularFerramenta('aporte-termico', valoresIniciais(ferramentas[6]!));
    expect(aporte.saidas[0]?.valor).toBe('0,768');
    const consumo = calcularFerramenta('consumo-solda', valoresIniciais(ferramentas[7]!));
    expect(consumo.saidas[2]?.valor).toBe('235,5');
    const aws = calcularFerramenta('decodificador-aws', valoresIniciais(ferramentas[8]!));
    expect(aws.saidas[2]?.valor).toBe('básico com pó de ferro');
    const peso = calcularFerramenta('peso-materiais', valoresIniciais(ferramentas[9]!));
    expect(peso.saidas[0]?.valor).toBe('2,466');
    const conversao = calcularFerramenta('conversor', valoresIniciais(ferramentas[10]!));
    expect(conversao.saidas[0]?.valor).toBe('25,4'); expect(conversao.tabela?.linhas[0]?.[1]).toBe('25,4');
    const roscas = calcularFerramenta('roscas', valoresIniciais(ferramentas[11]!));
    expect(roscas.saidas[0]?.valor).toBe('2'); expect(roscas.tabela?.linhas[0]?.[3]).toBe('8,5');
  });

  it('rejeita entrada numérica inválida no cálculo da interface', () => {
    expect(() => calcularFerramenta('rotacao', { ...ferramentas[0]!.exemplo, vc: '0' })).toThrow(/Vc/);
    expect(() => calcularFerramenta('rotacao', { ...ferramentas[0]!.exemplo, vc: '' })).toThrow();
    expect(() => calcularFerramenta('rotacao', { ...ferramentas[0]!.exemplo, vc: 'texto' })).toThrow();
    expect(() => calcularFerramenta('rotacao', { ...ferramentas[0]!.exemplo, vc: '-1' })).toThrow();
    expect(() => calcularFerramenta('rotacao', { ...ferramentas[0]!.exemplo, d: '0' })).toThrow();
  });

  it('prepara campos e tabelas de consulta com valores validados', () => {
    const rotacao = obterFerramenta('rotacao');
    expect(campoObrigatorio(rotacao.campos.find((campo) => campo.id === 'vc')!, rotacao.exemplo)).toBe(true);
    expect(campoObrigatorio(rotacao.campos.find((campo) => campo.id === 'n')!, rotacao.exemplo)).toBe(false);
    expect(obterFaixaVelocidade('0', 'hss')).toEqual({ minimo: 25, maximo: 35, medio: 30 });
    expect(obterTabelaEletrodos()).toHaveLength(8);
    expect(obterTabelaRoscas('M10')).toHaveLength(2);
    expect(obterTabelaRoscas('')).toHaveLength(obterTabelaRoscas('M').length);
    expect(() => obterFerramenta('ausente')).toThrow(/não encontrada/);
    expect(() => obterFerramenta('')).toThrow(/não encontrada/);
    expect(() => obterFaixaVelocidade('99', 'hss')).toThrow(/material e ferramenta/);
    expect(() => obterFaixaVelocidade('-1', 'hss')).toThrow(/material e ferramenta/);
    expect(() => obterFaixaVelocidade('texto', 'hss')).toThrow(/material e ferramenta/);
    expect(() => obterFaixaVelocidade('0', 'desconhecida')).toThrow(/material e ferramenta/);
    const valores = valoresIniciais(rotacao); valores.vc = '1';
    expect(rotacao.exemplo.vc).toBe('30');
  });
});
