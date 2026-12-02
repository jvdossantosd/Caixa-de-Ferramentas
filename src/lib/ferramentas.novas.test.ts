import { describe, expect, it } from 'vitest';
import { calcularFerramenta } from './ferramentas';
import { ferramentas } from '../data/ferramentas';

const ids = ['paquimetro-micrometro', 'polegada-milimetro', 'torneamento-conico', 'takt-capacidade', 'lote-economico', 'ponto-pedido', 'custo-usinagem', 'mtbf-mttr', 'oee', 'capabilidade', 'vida-rolamento', 'carbono-equivalente', 'custo-solda-metro'] as const;

describe('integração dos exemplos das ferramentas novas', () => {
  it('executa Usar exemplo com o primeiro caso previsto para as treze ferramentas', () => {
    for (const id of ids) {
      const definicao = ferramentas.find((item) => item.id === id)!;
      expect(() => calcularFerramenta(id, definicao.exemplo), id).not.toThrow();
      expect(calcularFerramenta(id, definicao.exemplo).saidas.length, id).toBeGreaterThan(0);
    }
    expect(calcularFerramenta('paquimetro-micrometro', ferramentas.find((item) => item.id === 'paquimetro-micrometro')!.exemplo).saidas[0]?.valor).toBe('12,35');
    expect(calcularFerramenta('polegada-milimetro', ferramentas.find((item) => item.id === 'polegada-milimetro')!.exemplo).saidas[1]?.valor).toBe('9,525');
    expect(calcularFerramenta('takt-capacidade', ferramentas.find((item) => item.id === 'takt-capacidade')!.exemplo).saidas[1]?.valor).toBe('5');
  });
  it('calcula o nônio milesimal e o caso com gás da estimativa de solda', () => {
    expect(calcularFerramenta('paquimetro-micrometro', { ...ferramentas.find((item) => item.id === 'paquimetro-micrometro')!.exemplo, instrumento: 'micrometro', precisao: 'milesimal' }).saidas[0]?.valor).toBe('7,734');
    const p = calcularFerramenta('custo-solda-metro', { cateto: '6', acrescimo: '0', densidade: '7,85', rendimento: '95', precoConsumivel: '18', velocidade: '300', vazaoGas: '15', precoGas: '60', fatorTrabalho: '40', custoHoraSoldador: '50' });
    expect(p.saidas.at(-1)?.valor).toContain('12,62');
  });
  it('rejeita campos vazios, texto e valores zero ou negativos onde não são permitidos', () => {
    const campos: [typeof ids[number], string][] = [
      ['paquimetro-micrometro', 'resolucao'], ['polegada-milimetro', 'medida'], ['torneamento-conico', 'D'],
      ['takt-capacidade', 'turno'], ['lote-economico', 'estoque'], ['ponto-pedido', 'consumoMedio'],
      ['custo-usinagem', 'tc'], ['mtbf-mttr', 'operacao'], ['oee', 'planejado'], ['capabilidade', 'sigma'],
      ['vida-rolamento', 'C'], ['carbono-equivalente', 'C'], ['custo-solda-metro', 'cateto'],
    ];
    for (const [id, campo] of campos) {
      const base = { ...ferramentas.find((item) => item.id === id)!.exemplo };
      expect(() => calcularFerramenta(id, { ...base, [campo]: '' }), `${id}: vazio`).toThrow();
      expect(() => calcularFerramenta(id, { ...base, [campo]: 'texto' }), `${id}: texto`).toThrow();
    }
    for (const [id, campo] of campos.filter(([id]) => id !== 'carbono-equivalente' && id !== 'polegada-milimetro')) {
      const base = { ...ferramentas.find((item) => item.id === id)!.exemplo };
      expect(() => calcularFerramenta(id, { ...base, [campo]: '0' }), `${id}: zero`).toThrow();
      expect(() => calcularFerramenta(id, { ...base, [campo]: '-1' }), `${id}: negativo`).toThrow();
    }
    expect(() => calcularFerramenta('carbono-equivalente', { ...ferramentas.find((item) => item.id === 'carbono-equivalente')!.exemplo, C: '-1' })).toThrow();
    expect(() => calcularFerramenta('polegada-milimetro', { medida: '3/0', unidade: 'pol', denominador: '64' })).toThrow();
  });
});
