import { exigirInteiroPositivo, exigirPositivo } from './numeros';

export type FormaMaterial = 'redonda' | 'quadrada' | 'sextavada' | 'chata' | 'tubo';
// O volume deslocado segue as expressões geométricas da especificação para cada seção.
export function calcularVolumeMaterial(forma: FormaMaterial, dimensoes: Record<string, number>, comprimento: number): number {
  exigirPositivo(comprimento, 'Comprimento');
  if (forma === 'redonda') { exigirPositivo(dimensoes.d, 'Diâmetro'); return Math.PI * dimensoes.d ** 2 / 4 * comprimento; }
  if (forma === 'quadrada') { exigirPositivo(dimensoes.a, 'Lado'); return dimensoes.a ** 2 * comprimento; }
  if (forma === 'sextavada') { exigirPositivo(dimensoes.s, 'Medida entre faces'); return Math.sqrt(3) / 2 * dimensoes.s ** 2 * comprimento; }
  if (forma === 'chata') { exigirPositivo(dimensoes.e, 'Espessura'); exigirPositivo(dimensoes.l, 'Largura'); return dimensoes.e * dimensoes.l * comprimento; }
  exigirPositivo(dimensoes.D, 'Diâmetro externo'); exigirPositivo(dimensoes.e, 'Espessura');
  if (dimensoes.e >= dimensoes.D) throw new Error('A espessura deve ser menor que o diâmetro externo.');
  return Math.PI * dimensoes.e * (dimensoes.D - dimensoes.e) * comprimento;
}

// Converte mm³ e g/cm³ para kg e escala o peso para o lote informado.
export function calcularPesoMaterial(forma: FormaMaterial, dimensoes: Record<string, number>, comprimento: number, densidade: number, quantidade: number) {
  exigirPositivo(densidade, 'Densidade'); exigirInteiroPositivo(quantidade, 'Quantidade');
  const volumeMm3 = calcularVolumeMaterial(forma, dimensoes, comprimento);
  const kgPorPeca = volumeMm3 * densidade / 1_000_000;
  const kgPorMetro = calcularVolumeMaterial(forma, dimensoes, 1000) * densidade / 1_000_000;
  return { kgPorPeca, kgPorMetro, kgTotal: kgPorPeca * quantidade, volumeMm3 };
}
