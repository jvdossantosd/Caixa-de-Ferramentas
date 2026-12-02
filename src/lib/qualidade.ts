function validar(valor: unknown, nome: string, minimo = 0, estrito = false): number {
  if (typeof valor !== 'number' || !Number.isFinite(valor)) throw new Error(`${nome}: informe um número válido.`);
  if (estrito ? valor <= minimo : valor < minimo) throw new Error(`${nome}: valor inválido.`);
  return Object.is(valor, -0) ? 0 : valor;
}

// OEE é o produto da disponibilidade, do desempenho e da qualidade do período.
export function calcularOee(planejado: number, paradas: number, cicloIdeal: number, produzidas: number, boas: number) {
  validar(planejado, 'Tempo planejado', 0, true); validar(paradas, 'Paradas'); validar(cicloIdeal, 'Ciclo ideal', 0, true); validar(produzidas, 'Peças produzidas', 0, true); validar(boas, 'Peças boas');
  if (!Number.isInteger(produzidas) || !Number.isInteger(boas)) throw new Error('As quantidades de peças devem ser inteiras.');
  if (paradas >= planejado) throw new Error('Paradas devem ser menores que o tempo planejado.');
  if (boas > produzidas) throw new Error('Peças boas não podem exceder peças produzidas.');
  const tempoOperacao = planejado - paradas; const disponibilidade = tempoOperacao / planejado; const desempenho = cicloIdeal * produzidas / tempoOperacao; const qualidade = boas / produzidas;
  return { disponibilidade: disponibilidade * 100, desempenho: desempenho * 100, qualidade: qualidade * 100, oee: disponibilidade * desempenho * qualidade * 100, alertaDesempenho: desempenho > 1 };
}

// Cp/Cpk usam a largura dos limites e o afastamento da média em desvios-padrão.
export function calcularCapabilidade(lie: number, lse: number, media?: number, sigma?: number, medicoes?: number[]) {
  const finito = (valor: unknown, nome: string) => { if (typeof valor !== 'number' || !Number.isFinite(valor)) throw new Error(`${nome}: informe um número válido.`); return valor; };
  finito(lie, 'LIE'); finito(lse, 'LSE');
  if (lse <= lie) throw new Error('LSE deve ser maior que LIE.');
  let mu: number; let desvio: number;
  if (medicoes) {
    if (medicoes.length < 2) throw new Error('Informe pelo menos duas medições.');
    medicoes.forEach((valor, indice) => finito(valor, `Medição ${indice + 1}`));
    mu = medicoes.reduce((soma, valor) => soma + valor, 0) / medicoes.length;
    desvio = Math.sqrt(medicoes.reduce((soma, valor) => soma + (valor - mu) ** 2, 0) / (medicoes.length - 1));
  } else {
    if (media === undefined || sigma === undefined) throw new Error('Informe média e desvio-padrão ou cole as medições.');
    mu = finito(media, 'Média'); desvio = validar(sigma, 'Desvio-padrão', 0, true);
  }
  if (desvio <= 0) throw new Error('Desvio-padrão deve ser maior que zero.');
  const cp = (lse - lie) / (6 * desvio); const cpk = Math.min((lse - mu) / (3 * desvio), (mu - lie) / (3 * desvio));
  return { media: mu, desvio, cp, cpk, quantidade: medicoes?.length };
}

// A vida L10 usa a razão de cargas elevada ao expoente associado ao elemento rolante.
export function calcularVidaRolamento(capacidade: number, carga: number, rotacao: number, tipo: 'esferas' | 'rolos') {
  validar(capacidade, 'Capacidade dinâmica C', 0, true); validar(carga, 'Carga equivalente P', 0, true); validar(rotacao, 'Rotação', 0, true);
  if (tipo !== 'esferas' && tipo !== 'rolos') throw new Error('Selecione esferas ou rolos.');
  const expoente = tipo === 'esferas' ? 3 : 10 / 3; const l10 = (capacidade / carga) ** expoente;
  return { expoente, l10, l10h: l10 * 1_000_000 / (60 * rotacao) };
}
