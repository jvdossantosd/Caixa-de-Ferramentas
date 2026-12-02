import { gruposUnidades, type GrupoUnidades } from '../data/fatoresUnidades';
import { exigirPositivo } from './numeros';

function localizarGrupo(grupoId: string): GrupoUnidades {
  const grupo = gruposUnidades.find((item) => item.id === grupoId);
  if (!grupo) throw new Error('Grandeza não encontrada.');
  return grupo;
}

function celsiusParaBase(valor: number, unidade: string): number {
  if (unidade === 'C') return valor;
  if (unidade === 'F') return (valor - 32) * 5 / 9;
  if (unidade === 'K') return valor - 273.15;
  throw new Error('Unidade de temperatura inválida.');
}

function baseParaCelsius(valor: number, unidade: string): number {
  if (unidade === 'C') return valor;
  if (unidade === 'F') return valor * 9 / 5 + 32;
  if (unidade === 'K') return valor + 273.15;
  throw new Error('Unidade de temperatura inválida.');
}

// Converte a unidade de origem à unidade base e, em seguida, à unidade de destino.
export function converterUnidade(valor: number, grupoId: string, de: string, para: string): number {
  if (!Number.isFinite(valor)) throw new Error('O valor precisa ser finito.');
  const grupo = localizarGrupo(grupoId);
  if (!grupo.unidades.some((u) => u.id === de) || !grupo.unidades.some((u) => u.id === para)) throw new Error('Unidade inválida para esta grandeza.');
  if (grupo.temperatura) return baseParaCelsius(celsiusParaBase(valor, de), para);
  const origem = grupo.unidades.find((u) => u.id === de)!;
  const destino = grupo.unidades.find((u) => u.id === para)!;
  return valor * origem.fator / destino.fator;
}

// Gera uma linha de equivalência por unidade do grupo a partir do mesmo valor de origem.
export function listarEquivalencias(valor: number, grupoId: string, unidadeOrigem?: string): Array<{ unidade: string; valor: number }> {
  const grupo = localizarGrupo(grupoId);
  const origem = unidadeOrigem ?? grupo.unidades[0]!.id;
  return grupo.unidades.map((unidade) => ({ unidade: unidade.rotulo, valor: converterUnidade(valor, grupoId, origem, unidade.id) }));
}

export function converterUnidadePositiva(valor: number, grupoId: string, de: string, para: string): number {
  exigirPositivo(valor, 'Valor');
  return converterUnidade(valor, grupoId, de, para);
}
