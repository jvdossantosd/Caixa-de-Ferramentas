function validar(valor: unknown, nome: string, minimo = 0, estrito = false): number {
  if (typeof valor !== 'number' || !Number.isFinite(valor)) throw new Error(`${nome}: informe um número válido.`);
  if (estrito ? valor <= minimo : valor < minimo) throw new Error(`${nome}: valor inválido.`);
  return Object.is(valor, -0) ? 0 : valor;
}

// O takt divide o tempo disponível pela demanda; a capacidade divide pelo ciclo da operação.
export function calcularTaktCapacidade(turnoMin: number, paradasMin: number, demanda: number, cicloMin?: number) {
  validar(turnoMin, 'Duração do turno', 0, true); validar(paradasMin, 'Paradas', 0); validar(demanda, 'Demanda', 0, true);
  if (paradasMin >= turnoMin) throw new Error('Paradas devem ser menores que a duração do turno.');
  const disponivel = turnoMin - paradasMin; const takt = disponivel / demanda;
  if (cicloMin === undefined) return { disponivel, takt, taktSegundos: takt * 60 };
  validar(cicloMin, 'Tempo de ciclo', 0, true);
  const capacidade = disponivel / cicloMin;
  return { disponivel, takt, taktSegundos: takt * 60, capacidade, atendeDemanda: capacidade >= demanda };
}

// O lote econômico minimiza o custo anual combinado de pedidos e manutenção de estoque.
export function calcularLoteEconomico(demandaAnual: number, custoPedido: number, custoEstoque: number, diasAno = 365) {
  validar(demandaAnual, 'Demanda anual', 0, true); validar(custoPedido, 'Custo por pedido', 0, true); validar(custoEstoque, 'Custo de manter estoque', 0, true); validar(diasAno, 'Dias por ano', 0, true);
  const quantidade = Math.sqrt(2 * demandaAnual * custoPedido / custoEstoque);
  const pedidosAno = demandaAnual / quantidade;
  return { quantidade, pedidosAno, intervaloDias: diasAno / pedidosAno, custoAnual: pedidosAno * custoPedido + quantidade / 2 * custoEstoque };
}

// O ponto de pedido soma consumo no prazo médio ao estoque de segurança.
export function calcularPontoPedido(consumoMedio: number, prazoMedio: number, estoqueSeguranca?: number, detalhes?: { consumoMaximo: number; prazoMaximo: number }) {
  validar(consumoMedio, 'Consumo médio diário', 0, true); validar(prazoMedio, 'Prazo médio', 0, true);
  let es: number;
  if (detalhes) {
    validar(detalhes.consumoMaximo, 'Consumo máximo', 0, true); validar(detalhes.prazoMaximo, 'Prazo máximo', 0, true);
    if (detalhes.consumoMaximo < consumoMedio || detalhes.prazoMaximo < prazoMedio) throw new Error('Consumos e prazos máximos devem ser maiores ou iguais às médias.');
    es = detalhes.consumoMaximo * detalhes.prazoMaximo - consumoMedio * prazoMedio;
  } else {
    if (estoqueSeguranca === undefined) throw new Error('Informe o estoque de segurança ou os dados máximos.');
    es = validar(estoqueSeguranca, 'Estoque de segurança', 0);
  }
  return { estoqueSeguranca: es, pontoPedido: consumoMedio * prazoMedio + es };
}

// O custo unitário inclui a fração do setup por peça, máquina-hora e insumos unitários.
export function calcularCustoUsinagem(tempoCorte: number, tempoNaoProdutivo: number, preparacao: number, lote: number, custoMaquinaHora: number, materialPeca: number, ferramentaPeca: number) {
  validar(tempoCorte, 'Tempo de corte', 0, true); validar(tempoNaoProdutivo, 'Tempo não produtivo'); validar(preparacao, 'Preparação'); validar(lote, 'Tamanho do lote', 0, true); validar(custoMaquinaHora, 'Custo da máquina-hora'); validar(materialPeca, 'Material por peça'); validar(ferramentaPeca, 'Ferramenta por peça');
  const ciclo = tempoCorte + tempoNaoProdutivo; const tempoPecaPreparada = ciclo + preparacao / lote;
  return { ciclo, tempoPecaPreparada, custoPeca: tempoPecaPreparada / 60 * custoMaquinaHora + materialPeca + ferramentaPeca, tempoLote: preparacao + lote * ciclo, pecasHora: 60 / ciclo };
}
