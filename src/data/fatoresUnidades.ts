export type Unidade = { id: string; rotulo: string; fator: number };
export type GrupoUnidades = { id: string; nome: string; base: string; unidades: Unidade[]; temperatura?: boolean };
export const metadadosFatoresUnidades = { fonte: 'definições exatas das unidades', status: 'valor de referência', conferidoPor: null, conferidoEm: null } as const;

// Fatores decimais exatos e equivalências limitadas ao documento do projeto.
export const gruposUnidades: GrupoUnidades[] = [
  { id: 'comprimento', nome: 'Comprimento', base: 'mm', unidades: [{ id: 'mm', rotulo: 'mm', fator: 1 }, { id: 'cm', rotulo: 'cm', fator: 10 }, { id: 'm', rotulo: 'm', fator: 1000 }, { id: 'pol', rotulo: 'pol', fator: 25.4 }, { id: 'pe', rotulo: 'pé', fator: 304.8 }] },
  { id: 'forca', nome: 'Força', base: 'N', unidades: [{ id: 'N', rotulo: 'N', fator: 1 }, { id: 'kN', rotulo: 'kN', fator: 1000 }, { id: 'kgf', rotulo: 'kgf', fator: 9.80665 }, { id: 'lbf', rotulo: 'lbf', fator: 4.4482216152605 }] },
  { id: 'pressao', nome: 'Pressão', base: 'Pa', unidades: [{ id: 'Pa', rotulo: 'Pa', fator: 1 }, { id: 'kPa', rotulo: 'kPa', fator: 1000 }, { id: 'MPa', rotulo: 'MPa', fator: 1_000_000 }, { id: 'bar', rotulo: 'bar', fator: 100000 }, { id: 'psi', rotulo: 'psi', fator: 6894.757293168 }, { id: 'kgfcm2', rotulo: 'kgf/cm²', fator: 98066.5 }, { id: 'atm', rotulo: 'atm', fator: 101325 }] },
  { id: 'torque', nome: 'Torque', base: 'N·m', unidades: [{ id: 'Nm', rotulo: 'N·m', fator: 1 }, { id: 'kgfm', rotulo: 'kgf·m', fator: 9.80665 }, { id: 'lbfft', rotulo: 'lbf·ft', fator: 1.3558179483314 }] },
  { id: 'potencia', nome: 'Potência', base: 'W', unidades: [{ id: 'W', rotulo: 'W', fator: 1 }, { id: 'kW', rotulo: 'kW', fator: 1000 }, { id: 'cv', rotulo: 'cv', fator: 735.49875 }, { id: 'hp', rotulo: 'hp', fator: 745.69987158227 }] },
  { id: 'velocidade', nome: 'Velocidade', base: 'm/s', unidades: [{ id: 'ms', rotulo: 'm/s', fator: 1 }, { id: 'mmin', rotulo: 'm/min', fator: 1 / 60 }, { id: 'pemin', rotulo: 'pé/min', fator: 0.00508 }] },
  { id: 'temperatura', nome: 'Temperatura', base: '°C', temperatura: true, unidades: [{ id: 'C', rotulo: '°C', fator: 1 }, { id: 'F', rotulo: '°F', fator: 1 }, { id: 'K', rotulo: 'K', fator: 1 }] },
];
