import { useEffect, useMemo, useState } from 'react';
import { RotateCcw, Sparkles, ArrowLeftRight } from 'lucide-react';
import { Campo, Resultado, FormulaPasso, Aviso, BotaoCopiar } from '../components/ui/Controles';
import { DiagramaDiametro, DiagramaEngrenagens, DiagramaPolias } from '../components/diagramas';
import { DiagramaCone, DiagramaPaquimetro } from '../components/diagramas/NovosDiagramas';
import { FerramentaLayout } from '../components/layout/FerramentaLayout';
import { densidades } from '../data/densidades';
import { eletrodosAws } from '../data/eletrodos';
import { gruposUnidades } from '../data/fatoresUnidades';
import { roscasMetricas } from '../data/roscasMetricas';
import { velocidadesCorte } from '../data/velocidadesCorte';
import { fontesPorFerramenta } from '../data/fontes';
import { guardarHistorico } from '../lib/historico';
import { gerarLeituraTreino } from '../lib/metrologia';
import { formatarNumero, parseNumero } from '../lib/numeros';
import { obterFaixaVelocidade, obterTabelaEletrodos, type FerramentaId, type ResultadoFerramenta, obterFerramenta, calcularFerramenta, campoObrigatorio, valoresIniciais } from '../lib/ferramentas';

type Props = { id: FerramentaId; favorita: boolean; alternarFavorito: (id: FerramentaId) => void; aoVisitar: (id: FerramentaId) => void };
const ordemFerramentas: FerramentaId[] = ['rotacao','avanco','engrenagens','polias','potencia','corrente-eletrodo','aporte-termico','consumo-solda','decodificador-aws','peso-materiais','conversor','roscas','paquimetro-micrometro','polegada-milimetro','torneamento-conico','takt-capacidade','lote-economico','ponto-pedido','custo-usinagem','mtbf-mttr','oee','capabilidade','vida-rolamento','carbono-equivalente','custo-solda-metro'];

function carregarValores(id: FerramentaId, iniciais: Record<string, string>): Record<string, string> {
  try {
    const salvo = localStorage.getItem(`mecanico:valores:${id}`);
    if (salvo) return { ...iniciais, ...(JSON.parse(salvo) as Record<string, string>) };
  } catch { /* Armazenamento indisponível; usa os valores de exemplo. */ }
  return iniciais;
}

export default function ToolPage({ id, favorita, alternarFavorito, aoVisitar }: Props) {
  const ferramenta = useMemo(() => obterFerramenta(id), [id]);
  const iniciais = useMemo(() => valoresIniciais(ferramenta), [ferramenta]);
  const [valores, setValores] = useState(() => carregarValores(id, iniciais));
  const [resultado, setResultado] = useState<ResultadoFerramenta | null>(null);
  const [erros, setErros] = useState<Record<string, string>>({});
  const [erroGeral, setErroGeral] = useState('');
  const [mensagemHistorico, setMensagemHistorico] = useState('');
  const [abaTreino, setAbaTreino] = useState<'leitura' | 'treino'>('leitura');

  useEffect(() => {
    setValores(carregarValores(id, iniciais)); setResultado(null); setErros({}); setErroGeral(''); aoVisitar(id);
  }, [id, iniciais, aoVisitar]);
  useEffect(() => { try { localStorage.setItem(`mecanico:valores:${id}`, JSON.stringify(valores)); } catch { /* A ferramenta continua funcional sem memória local. */ } }, [id, valores]);

  function alterarCampo(chave: string, valor: string) {
    setValores((anterior) => {
      const seguinte = { ...anterior, [chave]: valor };
      if (id === 'conversor' && chave === 'grupo') {
        const unidades = gruposUnidades.find((grupo) => grupo.id === valor)?.unidades ?? [];
        seguinte.de = unidades[0]?.id ?? ''; seguinte.para = unidades[1]?.id ?? unidades[0]?.id ?? '';
      }
      if (id === 'aporte-termico' && chave === 'processo') seguinte.eta = valor === 'TIG' ? '0,6' : '0,8';
      if (id === 'consumo-solda' && chave === 'processo') {
        seguinte.rendimento = valor === 'eletrodo revestido' ? '0,6' : valor === 'arame tubular' ? '0,85' : '0,95';
        seguinte.vazao = valor === 'MIG/MAG' ? '15' : valor === 'TIG' ? '9' : '';
      }
      return seguinte;
    });
    setErros((anterior) => ({ ...anterior, [chave]: '' })); setErroGeral('');
  }

  function calcular() {
    const errosNovos: Record<string, string> = {};
    for (const campo of ferramenta.campos) {
      if (campo.tipo === 'numero' && (campoObrigatorio(campo, valores) || Boolean(valores[campo.id]?.trim()))) {
        try { parseNumero(valores[campo.id] ?? ''); } catch (erro) { errosNovos[campo.id] = erro instanceof Error ? erro.message : 'Valor inválido.'; }
      }
    }
    if (Object.keys(errosNovos).length) { setErros(errosNovos); setErroGeral('Corrija os campos indicados para continuar.'); setResultado(null); return; }
    try {
      const calculado = calcularFerramenta(id, valores);
      if (id === 'peso-materiais' && valores.material !== 'personalizado') {
        const densidade = densidades[Number(valores.material)]?.densidade;
        if (densidade) { const densidadeLabel = densidades[Number(valores.material)]?.material; calculado.formula.splice(1, 1, `Material: ${densidadeLabel}; densidade = ${formatarNumero(densidade)} g/cm³.`); }
      }
      setResultado(calculado); setErros({}); setErroGeral('');
    } catch (erro) {
      const mensagem = erro instanceof Error ? erro.message : 'Não foi possível calcular com estes valores.';
      const inicio = mensagem.split(':')[0]?.trim().toLocaleLowerCase('pt-BR') ?? '';
      const campoDireto = ferramenta.campos.find((item) => item.tipo === 'numero' && (item.id.toLocaleLowerCase('pt-BR') === inicio || item.label.toLocaleLowerCase('pt-BR').includes(inicio)));
      const erroCampo: Record<string, string> = { 'a distância entre centros': 'C', 'o nariz deve ser menor que a espessura': 'r', 'a espessura deve ser menor que o diâmetro externo': 'e', 'o rendimento deve estar entre 0 e 1': 'rendimento', 'a eficiência deve estar entre 0 e 1': 'eta' };
      const chaveErro = Object.keys(erroCampo).find((prefixo) => inicio.startsWith(prefixo));
      const campo = campoDireto ?? ferramenta.campos.find((item) => item.id === erroCampo[chaveErro ?? '']);
      setErros(campo ? { [campo.id]: mensagem } : {}); setErroGeral(mensagem); setResultado(null);
    }
  }

  function usarExemplo() { setValores({ ...ferramenta.exemplo }); setResultado(null); setErros({}); setErroGeral(''); }
  function limpar() {
    const limpos: Record<string, string> = {};
    for (const campo of ferramenta.campos) {
      if (campo.tipo === 'selecao') { const opcoes = typeof campo.opcoes === 'function' ? campo.opcoes(valores) : campo.opcoes ?? []; limpos[campo.id] = opcoes[0]?.value ?? ''; }
      else limpos[campo.id] = '';
    }
    setValores(limpos); setResultado(null); setErros({}); setErroGeral('');
  }

  function imprimir() {
    const tituloAnterior = document.title;
    document.title = ferramenta.titulo;
    window.addEventListener('afterprint', () => { document.title = tituloAnterior; }, { once: true });
    window.print();
  }

  function salvarHistorico() {
    if (!resultado) return;
    const resumo = resultado.saidas.map((item) => `${item.titulo}: ${item.valor}${item.unidade ? ` ${item.unidade}` : ''}`).join(' · ');
    const salvo = guardarHistorico({ id: `${Date.now()}-${Math.random().toString(36).slice(2)}`, ferramentaId: id, titulo: ferramenta.titulo, valores: { ...valores }, resumo, data: new Date().toISOString() });
    setMensagemHistorico(salvo ? 'Cálculo salvo no histórico.' : 'O armazenamento local está indisponível; não foi possível salvar.');
  }

  const formatoCopiar = resultado ? `${ferramenta.titulo}\n${resultado.saidas.map((item) => `${item.titulo}: ${item.valor}${item.unidade ? ` ${item.unidade}` : ''}`).join('\n')}\n\nComo foi calculado:\n${resultado.formula.join('\n')}` : '';
  const faixa = id === 'rotacao' ? obterFaixaVelocidade(valores.material ?? '0', valores.ferramenta ?? 'hss') : undefined;
  const camposVisiveis = ferramenta.campos.filter((campo) => {
    if (id === 'paquimetro-micrometro') {
      const permitidos = valores.instrumento === 'paquimetro' ? ['instrumento', 'resolucao', 'escala', 'traco'] : ['instrumento', 'bainha', 'meio', 'tambor', 'precisao', ...(valores.precisao === 'milesimal' ? ['tracoBainha'] : [])];
      return permitidos.includes(campo.id);
    }
    if (id === 'ponto-pedido') return ['modoES', 'consumoMedio', 'prazoMedio', ...(valores.modoES === 'calculado' ? ['consumoMaximo', 'prazoMaximo'] : ['ES'])].includes(campo.id);
    if (id === 'capabilidade') return ['modo', 'LIE', 'LSE', ...(valores.modo === 'medicoes' ? ['medicoes'] : ['media', 'sigma'])].includes(campo.id);
    return true;
  });
  const campos = camposVisiveis.map((campo) => {
    if (id === 'rotacao' && campo.id === 'd') return { ...campo, label: valores.operacao === 'torneamento' ? 'Diâmetro da peça' : 'Diâmetro da ferramenta' };
    if (id === 'potencia' && campo.id === 'P') return { ...campo, unidade: valores.unidadeP || 'W' };
    if (id === 'consumo-solda' && campo.id === 'vazao') return { ...campo, label: valores.processo === 'MIG/MAG' ? 'Vazão sugerida (12–18)' : valores.processo === 'TIG' ? 'Vazão sugerida (6–12)' : 'Vazão de gás' };
    if (id === 'conversor' && campo.id === 'valor') return { ...campo, unidade: gruposUnidades.find((grupo) => grupo.id === valores.grupo)?.unidades.find((unidade) => unidade.id === valores.de)?.rotulo ?? 'unidade de origem' };
    return campo;
  });

  return <FerramentaLayout>
    <header className="tool-heading"><div><p className="eyebrow">{ferramenta.categoria} / FERRAMENTA {`7.${ordemFerramentas.indexOf(id) + 1}`}</p><h1>{ferramenta.titulo}</h1><p>{ferramenta.descricao}</p></div><button className={`icon-button favorite-toggle${favorita ? ' is-favorite' : ''}`} type="button" aria-label={favorita ? 'Remover dos favoritos' : 'Adicionar aos favoritos'} aria-pressed={favorita} onClick={() => alternarFavorito(id)}><span aria-hidden="true">{favorita ? '★' : '☆'}</span></button></header>
    <div className="print-heading"><strong>Caixa de Ferramentas do Mecânico</strong><span>{ferramenta.titulo}</span><time>{new Intl.DateTimeFormat('pt-BR', { dateStyle: 'long', timeStyle: 'short' }).format(new Date())}</time></div>
    {id === 'paquimetro-micrometro' && <div className="tool-tabs" role="tablist" aria-label="Modo de prática"><button type="button" role="tab" aria-selected={abaTreino === 'leitura'} className={`button ${abaTreino === 'leitura' ? 'button-primary' : 'button-quiet'}`} onClick={() => setAbaTreino('leitura')}>Leitura</button><button type="button" role="tab" aria-selected={abaTreino === 'treino'} className={`button ${abaTreino === 'treino' ? 'button-primary' : 'button-quiet'}`} onClick={() => setAbaTreino('treino')}>Treino</button></div>}
    <div className="tool-actions">{(id !== 'paquimetro-micrometro' || abaTreino === 'leitura') && <><button className="button button-primary" onClick={usarExemplo} type="button"><Sparkles size={17} /> Usar exemplo</button><button className="button button-quiet" onClick={limpar} type="button"><RotateCcw size={16} /> Limpar</button></>}<button className="button button-quiet" onClick={imprimir} type="button">Imprimir / salvar em PDF</button></div>
    {(id !== 'paquimetro-micrometro' || abaTreino === 'leitura') && <div className="tool-grid">
      <section className="panel input-panel"><div className="panel-kicker"><span>01</span> ENTRADAS</div><div className="field-grid">
        {campos.map((campo) => <div key={campo.id} className={campo.tipo === 'selecao' ? 'field-wrap' : 'field-wrap'}><Campo campo={campo} valor={valores[campo.id] ?? ''} valores={valores} erro={erros[campo.id]} aoMudar={(valor) => alterarCampo(campo.id, valor)} /></div>)}
      </div>
        {id === 'conversor' && <button className="button button-swap" type="button" onClick={() => { const de = valores.de; alterarCampo('de', valores.para ?? ''); alterarCampo('para', de ?? ''); }} aria-label="Inverter unidades"><ArrowLeftRight size={17} /> Inverter unidades <span aria-hidden="true">⇄</span></button>}
        {id === 'rotacao' && faixa && <div className="reference-card"><div className="panel-kicker"><span>↗</span> REFERÊNCIA DE PARTIDA</div><p>{velocidadesCorte[Number(valores.material)]?.material} · {valores.ferramenta === 'hss' ? 'HSS' : 'metal duro'}</p><strong>{formatarNumero(faixa.minimo, 0)}–{formatarNumero(faixa.maximo, 0)} <small>m/min</small></strong><button type="button" className="button button-quiet" onClick={() => alterarCampo('vc', formatarNumero(faixa.medio, 1))}>Usar valor médio · {formatarNumero(faixa.medio, 1)} m/min</button></div>}
        {id === 'consumo-solda' && (valores.processo === 'MIG/MAG' || valores.processo === 'TIG') && <p className="field-hint">Referência editável: {valores.processo === 'MIG/MAG' ? '12–18' : '6–12'} L/min. O valor foi preenchido no ponto médio sugerido.</p>}
        {erroGeral && <p className="form-error" role="alert">{erroGeral}</p>}
        <button className="button button-primary calculate-button" type="button" onClick={calcular}>Calcular <span aria-hidden="true">↗</span></button>
      </section>
      <section className="panel output-panel"><div className="panel-kicker"><span>02</span> RESULTADO E MEMÓRIA DE CÁLCULO</div>
        {resultado ? <>
          <div className="result-grid" aria-live="polite" aria-atomic="true">{resultado.saidas.map((item) => <Resultado key={`${item.titulo}-${item.unidade}`} titulo={item.titulo} valor={String(item.valor)} unidade={item.unidade} />)}</div>
          {resultado.tabela && <Tabela cabecalhos={resultado.tabela.cabecalhos} linhas={resultado.tabela.linhas} />}
          <FormulaPasso passos={resultado.formula} />
          {resultado.avisos?.map((aviso) => <Aviso key={aviso}>{aviso}</Aviso>)}
          <BotaoCopiar texto={formatoCopiar} />
          <div className="history-save"><button className="button button-quiet" type="button" onClick={salvarHistorico}>Salvar no histórico</button><span aria-live="polite">{mensagemHistorico}</span></div>
        </> : <div className="empty-result"><span className="empty-cross">×</span><strong>Aguardando cálculo</strong><p>Preencha as entradas e calcule para ver o resultado, a fórmula e os valores substituídos.</p></div>}
        {id === 'rotacao' && <DiagramaDiametro diametro={valores.d} />}
        {id === 'engrenagens' && <DiagramaEngrenagens relacao={resultado?.saidas[0]?.valor.toString()} />}
        {id === 'polias' && <DiagramaPolias diametro1={valores.d1} diametro2={valores.d2} />}
      {id === 'paquimetro-micrometro' && valores.instrumento === 'paquimetro' && <DiagramaPaquimetro escala={valores.escala ?? ''} traco={valores.traco ?? ''} divisao={Math.round(1 / (Number(valores.resolucao) || .05))} />}
      {id === 'torneamento-conico' && <DiagramaCone D={Number((valores.D ?? '0').replace(',', '.')) || 0} d={Number((valores.d ?? '0').replace(',', '.')) || 0} L={Number((valores.L ?? '0').replace(',', '.')) || 0} semiAngulo={resultado ? Number(String(resultado.saidas.find((item) => item.titulo === 'Semiângulo α/2')?.valor).replace(',', '.')) || 0 : 0} />}
      </section>
    </div>}
    {id === 'paquimetro-micrometro' && abaTreino === 'treino' && <TreinoPaquimetro />}
    {id === 'corrente-eletrodo' && <section className="panel data-panel"><div className="panel-kicker"><span>↳</span> TABELA COMPLETA DE CORRENTE</div><Tabela cabecalhos={['Eletrodo', 'Diâmetro [mm]', 'Faixa [A]', 'Central [A]']} linhas={obterTabelaEletrodos().map((linha) => [linha.eletrodo, formatarNumero(linha.diametro), `${linha.minimo}–${linha.maximo}`, formatarNumero(linha.central)])} /><Aviso>A faixa impressa na embalagem do eletrodo do fabricante tem prioridade.</Aviso></section>}
    {id === 'rotacao' && <section className="panel data-panel"><div className="panel-kicker"><span>↳</span> VELOCIDADES INICIAIS DE CORTE</div><Tabela cabecalhos={['Material', 'HSS [m/min]', 'Metal duro [m/min]']} linhas={velocidadesCorte.map((linha) => [linha.material, `${linha.hss[0]}–${linha.hss[1]}`, `${linha.metalDuro[0]}–${linha.metalDuro[1]}`])} /><Aviso>Valores de partida; ajustar conforme máquina, rigidez, refrigeração e catálogo da ferramenta.</Aviso></section>}
    {id === 'decodificador-aws' && <section className="panel data-panel"><div className="panel-kicker"><span>↳</span> GUIA DE LEITURA</div><p><b>E</b> = eletrodo · <b>60 ou 70</b> = resistência mínima à tração em ksi (≈ 414 ou 483 MPa) · <b>1</b> = todas as posições · <b>2</b> = plana e filete horizontal · último dígito = revestimento e corrente.</p><Tabela cabecalhos={['Código', 'Revestimento', 'Corrente']} linhas={Object.entries(eletrodosAws).map(([codigo, dados]) => [codigo, dados.revestimento, dados.corrente])} /></section>}
    {id === 'roscas' && <section className="panel data-panel"><div className="panel-kicker"><span>↳</span> TABELA DE REFERÊNCIA</div><Tabela cabecalhos={['Rosca', 'Série', 'Passo [mm]', 'Broca para macho [mm]']} linhas={roscasMetricas.map((item) => [item.designacao, item.serie, formatarNumero(item.passo), formatarNumero(item.broca)])} /><Aviso>Valores consultados diretamente da tabela; a broca não é calculada.</Aviso></section>}
    {fontesPorFerramenta[id] && <section className="panel data-panel"><div className="panel-kicker"><span>↳</span> FONTE E CONFERÊNCIA</div><p><strong>Status:</strong> {fontesPorFerramenta[id].metadados.status}</p><p><strong>Fonte:</strong> {fontesPorFerramenta[id].metadados.fonte}</p>{fontesPorFerramenta[id].metadados.conferidoPor && fontesPorFerramenta[id].metadados.conferidoEm && <p>Conferido por {fontesPorFerramenta[id].metadados.conferidoPor} em {fontesPorFerramenta[id].metadados.conferidoEm}.</p>}</section>}
  </FerramentaLayout>;
}

function Tabela({ cabecalhos, linhas }: { cabecalhos: string[]; linhas: string[][] }) {
  return <div className="table-scroll"><table><thead><tr>{cabecalhos.map((titulo) => <th key={titulo}>{titulo}</th>)}</tr></thead><tbody>{linhas.map((linha, indice) => <tr key={`${indice}-${linha[0]}`}>{linha.map((celula, coluna) => <td key={`${indice}-${coluna}`}>{celula}</td>)}</tr>)}</tbody></table></div>;
}

function TreinoPaquimetro() {
  const [questao, setQuestao] = useState<ReturnType<typeof gerarLeituraTreino> | null>(null);
  const [resposta, setResposta] = useState(''); const [mensagem, setMensagem] = useState('');
  function sortear() { setQuestao(gerarLeituraTreino(Math.random)); setResposta(''); setMensagem(''); }
  function conferir() {
    if (!questao || !resposta.trim()) { setMensagem('Gere um exercício e informe uma leitura.'); return; }
    try { const valor = parseNumero(resposta); const conta = `${questao.escalaFixa} + ${questao.traco} · ${formatarNumero(questao.resolucao)} = ${formatarNumero(questao.leitura, 2)} mm`; setMensagem(`${Math.abs(valor - questao.leitura) < 0.000001 ? 'Correto! A leitura coincide.' : `Ainda não. A leitura correta é ${formatarNumero(questao.leitura, 2)} mm.`} Conta: ${conta}.`); }
    catch { setMensagem('Informe uma leitura numérica válida.'); }
  }
  return <section className="panel training-panel"><div className="panel-kicker"><span>↳</span> TREINO · PAQUÍMETRO</div><p>Gere uma leitura de nônio, informe o resultado e confira a conta.</p><button type="button" className="button button-quiet" onClick={sortear}>Novo exercício</button>{questao && <><DiagramaPaquimetro escala={String(questao.escalaFixa)} traco={String(questao.traco)} divisao={Math.round(1 / questao.resolucao)} /><label className="field" htmlFor="resposta-treino"><span className="field-label">Sua leitura [mm]</span><input id="resposta-treino" className="control" inputMode="decimal" value={resposta} onChange={(evento) => setResposta(evento.target.value)} /></label><button type="button" className="button button-primary" onClick={conferir}>Conferir leitura</button>{mensagem && <p role="status">{mensagem}</p>}</>}</section>;
}
