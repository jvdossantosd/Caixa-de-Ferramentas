export type FaixaCorte = { material: string; hss: [number, number]; metalDuro: [number, number] };
export const metadadosVelocidades = { fonte: 'valores informados na especificação do projeto; não vêm de norma nem de catálogo', status: 'a conferir', conferidoPor: null, conferidoEm: null } as const;

// TODO-CONFERIR: valores conservadores de partida reproduzidos da especificação.
export const velocidadesCorte: FaixaCorte[] = [
  { material: 'Aço baixo carbono (até 0,3% C)', hss: [25, 35], metalDuro: [120, 200] },
  { material: 'Aço médio carbono (0,3 a 0,6% C)', hss: [20, 30], metalDuro: [100, 160] },
  { material: 'Aço liga / temperado e revenido', hss: [12, 20], metalDuro: [70, 130] },
  { material: 'Aço inoxidável austenítico', hss: [10, 18], metalDuro: [80, 140] },
  { material: 'Ferro fundido cinzento', hss: [18, 28], metalDuro: [80, 150] },
  { material: 'Alumínio e ligas', hss: [60, 120], metalDuro: [200, 500] },
  { material: 'Latão', hss: [50, 100], metalDuro: [150, 300] },
  { material: 'Bronze', hss: [30, 60], metalDuro: [100, 200] },
];
