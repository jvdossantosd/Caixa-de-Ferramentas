export type FaixaCorrente = { eletrodo: 'E6013' | 'E7018'; diametro: number; minimo: number; maximo: number };
export const metadadosEletrodos = { fonte: 'valores informados na especificação do projeto; não vêm de norma nem de catálogo', status: 'a conferir', conferidoPor: null, conferidoEm: null } as const;
export const metadadosAws = { fonte: 'valores informados na especificação do projeto; não vêm de norma nem de catálogo', status: 'valor de referência', conferidoPor: null, conferidoEm: null } as const;

// TODO-CONFERIR: faixas típicas aproximadas; a embalagem do fabricante prevalece.
export const faixasEletrodos: FaixaCorrente[] = [
  { eletrodo: 'E6013', diametro: 2.5, minimo: 50, maximo: 90 }, { eletrodo: 'E6013', diametro: 3.25, minimo: 80, maximo: 130 },
  { eletrodo: 'E6013', diametro: 4, minimo: 110, maximo: 180 }, { eletrodo: 'E6013', diametro: 5, minimo: 150, maximo: 250 },
  { eletrodo: 'E7018', diametro: 2.5, minimo: 70, maximo: 110 }, { eletrodo: 'E7018', diametro: 3.25, minimo: 90, maximo: 150 },
  { eletrodo: 'E7018', diametro: 4, minimo: 130, maximo: 200 }, { eletrodo: 'E7018', diametro: 5, minimo: 180, maximo: 260 },
];

export const eletrodosAws = {
  E6010: { revestimento: 'celulósico sódico', corrente: 'CC+' },
  E6011: { revestimento: 'celulósico potássico', corrente: 'CA ou CC+' },
  E6013: { revestimento: 'rutílico', corrente: 'CA ou CC' },
  E7018: { revestimento: 'básico com pó de ferro', corrente: 'CA ou CC+' },
  E7024: { revestimento: 'rutílico com pó de ferro', corrente: 'CA ou CC' },
} as const;
