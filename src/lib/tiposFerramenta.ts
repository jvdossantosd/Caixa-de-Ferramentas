export type Opcao = { label: string; value: string };
export type FerramentaId = 'rotacao' | 'avanco' | 'engrenagens' | 'polias' | 'potencia' | 'corrente-eletrodo' | 'aporte-termico' | 'consumo-solda' | 'decodificador-aws' | 'peso-materiais' | 'conversor' | 'roscas' | 'paquimetro-micrometro' | 'polegada-milimetro' | 'torneamento-conico' | 'takt-capacidade' | 'lote-economico' | 'ponto-pedido' | 'custo-usinagem' | 'mtbf-mttr' | 'oee' | 'capabilidade' | 'vida-rolamento' | 'carbono-equivalente' | 'custo-solda-metro';
export type FerramentaCatalogo = { id: FerramentaId; titulo: string; descricao: string; categoria: string; icone: string; rota: string };
export type FerramentaInfo = FerramentaCatalogo & { campos: DefCampo[]; exemplo: Record<string, string>; inicial?: Record<string, string> };
export type DefCampo = {
  id: string; label: string; unidade?: string; tipo?: 'numero' | 'texto' | 'textarea' | 'selecao';
  opcoes?: Opcao[] | ((valores: Record<string, string>) => Opcao[]);
  obrigatorio?: boolean | ((valores: Record<string, string>) => boolean);
};
