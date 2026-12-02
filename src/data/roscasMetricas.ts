export type RoscaMetrica = { designacao: string; serie: 'Grossa' | 'Fina'; passo: number; broca: number };
export const metadadosRoscasMetricas = { fonte: 'valores informados na especificação do projeto; não vêm de norma nem de catálogo', status: 'valor de referência', conferidoPor: null, conferidoEm: null } as const;

export const roscasMetricas: RoscaMetrica[] = [
  { designacao: 'M3', serie: 'Grossa', passo: 0.5, broca: 2.5 }, { designacao: 'M4', serie: 'Grossa', passo: 0.7, broca: 3.3 },
  { designacao: 'M5', serie: 'Grossa', passo: 0.8, broca: 4.2 }, { designacao: 'M6', serie: 'Grossa', passo: 1, broca: 5 },
  { designacao: 'M8', serie: 'Grossa', passo: 1.25, broca: 6.8 }, { designacao: 'M10', serie: 'Grossa', passo: 1.5, broca: 8.5 },
  { designacao: 'M12', serie: 'Grossa', passo: 1.75, broca: 10.2 }, { designacao: 'M14', serie: 'Grossa', passo: 2, broca: 12 },
  { designacao: 'M16', serie: 'Grossa', passo: 2, broca: 14 }, { designacao: 'M18', serie: 'Grossa', passo: 2.5, broca: 15.5 },
  { designacao: 'M20', serie: 'Grossa', passo: 2.5, broca: 17.5 }, { designacao: 'M22', serie: 'Grossa', passo: 2.5, broca: 19.5 },
  { designacao: 'M24', serie: 'Grossa', passo: 3, broca: 21 }, { designacao: 'M27', serie: 'Grossa', passo: 3, broca: 24 },
  { designacao: 'M30', serie: 'Grossa', passo: 3.5, broca: 26.5 },
  { designacao: 'M8x1', serie: 'Fina', passo: 1, broca: 7 }, { designacao: 'M10x1,25', serie: 'Fina', passo: 1.25, broca: 8.8 },
  { designacao: 'M12x1,5', serie: 'Fina', passo: 1.5, broca: 10.5 }, { designacao: 'M14x1,5', serie: 'Fina', passo: 1.5, broca: 12.5 },
  { designacao: 'M16x1,5', serie: 'Fina', passo: 1.5, broca: 14.5 }, { designacao: 'M18x1,5', serie: 'Fina', passo: 1.5, broca: 16.5 },
  { designacao: 'M20x1,5', serie: 'Fina', passo: 1.5, broca: 18.5 }, { designacao: 'M24x2', serie: 'Fina', passo: 2, broca: 22 },
];
