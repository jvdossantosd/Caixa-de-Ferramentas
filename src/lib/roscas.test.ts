import { describe, expect, it } from 'vitest';
import { buscarRosca, pesquisarRoscas } from './roscas';

describe('roscas', () => {
  it('consulta a tabela sem calcular a broca', () => { expect(buscarRosca('M10').broca).toBe(8.5); expect(buscarRosca('M10x1,25').passo).toBe(1.25); expect(pesquisarRoscas('fina').length).toBe(8); });
  it('trata consulta vazia e texto sem correspondência e rejeita designação direta inválida', () => {
    expect(pesquisarRoscas('')).toHaveLength(pesquisarRoscas('M').length);
    expect(pesquisarRoscas('texto sem correspondência')).toEqual([]);
    expect(() => buscarRosca('')).toThrow(); expect(() => buscarRosca('M99')).toThrow(); expect(() => buscarRosca('-1')).toThrow();
  });
});
