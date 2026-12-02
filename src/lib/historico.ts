import type { FerramentaId } from './tiposFerramenta';

export type RegistroHistorico = { id: string; ferramentaId: FerramentaId; titulo: string; valores: Record<string, string>; resumo: string; data: string };
const chaveHistorico = 'mecanico:historico';

export function lerHistorico(): RegistroHistorico[] {
  try {
    const salvo = localStorage.getItem(chaveHistorico);
    if (!salvo) return [];
    const dados: unknown = JSON.parse(salvo);
    return Array.isArray(dados) ? dados.slice(0, 30) as RegistroHistorico[] : [];
  } catch { return []; }
}

export function guardarHistorico(registro: RegistroHistorico): boolean {
  try {
    const lista = lerHistorico();
    const atual = lista[0];
    const chave = (item: RegistroHistorico) => JSON.stringify([item.ferramentaId, item.valores, item.resumo]);
    if (atual && chave(atual) === chave(registro)) return true;
    localStorage.setItem(chaveHistorico, JSON.stringify([registro, ...lista].slice(0, 30)));
    return true;
  } catch { return false; }
}

export function escreverHistorico(lista: RegistroHistorico[]): boolean {
  try { localStorage.setItem(chaveHistorico, JSON.stringify(lista.slice(0, 30))); return true; }
  catch { return false; }
}
