import { beforeEach, describe, expect, it, vi } from 'vitest';
import { escreverHistorico, guardarHistorico, lerHistorico, type RegistroHistorico } from './historico';

const registro = (id: number): RegistroHistorico => ({ id: String(id), ferramentaId: 'rotacao', titulo: 'Rotação', valores: { d: String(id) }, resumo: `${id} rpm`, data: new Date(id).toISOString() });

describe('histórico local', () => {
  beforeEach(() => { localStorage.clear(); vi.restoreAllMocks(); });
  it('lê vazio e mantém no máximo 30 itens', () => {
    expect(lerHistorico()).toEqual([]);
    expect(escreverHistorico([])).toBe(true);
    expect(lerHistorico()).toEqual([]);
    expect(escreverHistorico(Array.from({ length: 35 }, (_, i) => registro(i)))).toBe(true);
    expect(lerHistorico()).toHaveLength(30);
  });
  it('salva o item mais recente sem duplicar consecutivos idênticos', () => {
    expect(guardarHistorico(registro(1))).toBe(true);
    expect(guardarHistorico({ ...registro(2), valores: registro(1).valores, resumo: registro(1).resumo })).toBe(true);
    expect(lerHistorico()).toHaveLength(1);
  });
  it('não propaga erro quando o armazenamento está indisponível', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('indisponível'); });
    expect(escreverHistorico([registro(1)])).toBe(false);
    expect(guardarHistorico(registro(1))).toBe(false);
  });
  it('trata conteúdo inválido e falha de leitura como histórico vazio', () => {
    localStorage.setItem('mecanico:historico', '{texto');
    expect(lerHistorico()).toEqual([]);
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('indisponível'); });
    expect(lerHistorico()).toEqual([]);
  });
});
