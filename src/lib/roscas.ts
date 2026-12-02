import { roscasMetricas, type RoscaMetrica } from '../data/roscasMetricas';

// Pesquisa designações e séries mantendo passo e broca exatamente como estão na tabela.
export function pesquisarRoscas(consulta: string): RoscaMetrica[] {
  const termo = consulta.trim().toLocaleLowerCase('pt-BR');
  return termo ? roscasMetricas.filter((item) => item.designacao.toLocaleLowerCase('pt-BR').includes(termo) || item.serie.toLocaleLowerCase('pt-BR').includes(termo)) : [...roscasMetricas];
}

export function buscarRosca(designacao: string): RoscaMetrica {
  const termo = designacao.trim().toLocaleLowerCase('pt-BR');
  if (!termo) throw new Error('Digite uma designação de rosca.');
  const rosca = roscasMetricas.find((item) => item.designacao.toLocaleLowerCase('pt-BR') === termo);
  if (!rosca) throw new Error('Rosca não encontrada na tabela.');
  return rosca;
}
