import { metadadosVelocidades } from './velocidadesCorte';
import { metadadosEletrodos, metadadosAws } from './eletrodos';
import { metadadosDensidades } from './densidades';
import { metadadosFatoresUnidades } from './fatoresUnidades';
import { metadadosRoscasMetricas } from './roscasMetricas';

export const fontesTabelas = [
  { nome: 'Velocidades de corte', arquivo: 'src/data/velocidadesCorte.ts', metadados: metadadosVelocidades },
  { nome: 'Faixas de corrente por eletrodo', arquivo: 'src/data/eletrodos.ts', metadados: metadadosEletrodos },
  { nome: 'Guia de classificação AWS de eletrodos', arquivo: 'src/data/eletrodos.ts', metadados: metadadosAws },
  { nome: 'Densidades de materiais', arquivo: 'src/data/densidades.ts', metadados: metadadosDensidades },
  { nome: 'Fatores e equivalências de unidades', arquivo: 'src/data/fatoresUnidades.ts', metadados: metadadosFatoresUnidades },
  { nome: 'Roscas métricas', arquivo: 'src/data/roscasMetricas.ts', metadados: metadadosRoscasMetricas },
] as const;

export const fontesPorFerramenta: Record<string, typeof fontesTabelas[number]> = {
  rotacao: fontesTabelas[0],
  'corrente-eletrodo': fontesTabelas[1],
  'decodificador-aws': fontesTabelas[2],
  'peso-materiais': fontesTabelas[3],
  conversor: fontesTabelas[4],
  roscas: fontesTabelas[5],
};
