import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { catalogoFerramentas } from '../data/catalogoFerramentas';
import { lerHistorico, escreverHistorico, type RegistroHistorico } from '../lib/historico';

export default function Historico() {
  const navegar = useNavigate();
  const [registros, setRegistros] = useState(() => lerHistorico());
  const [mensagem, setMensagem] = useState('');

  function salvar(lista: RegistroHistorico[]) {
    if (!escreverHistorico(lista)) { setMensagem('Não foi possível atualizar o histórico neste navegador.'); return; }
    setRegistros(lista); setMensagem('');
  }

  function reabrir(registro: RegistroHistorico) {
    try { localStorage.setItem(`mecanico:valores:${registro.ferramentaId}`, JSON.stringify(registro.valores)); }
    catch { setMensagem('O armazenamento local está indisponível; os valores não puderam ser reabertos.'); return; }
    const ferramenta = catalogoFerramentas.find((item) => item.id === registro.ferramentaId);
    if (ferramenta) navegar(ferramenta.rota);
  }

  return <main className="info-page"><p className="eyebrow">MEMÓRIA LOCAL · ATÉ 30 CÁLCULOS</p><h1>Histórico de cálculos</h1>
    <p>Os registros ficam neste navegador e não são enviados a um servidor.</p>
    {mensagem && <p role="alert" className="form-error">{mensagem}</p>}
    {registros.length > 0 && <button type="button" className="button button-quiet" onClick={() => { if (window.confirm('Limpar todo o histórico deste navegador?')) salvar([]); }}>Limpar histórico</button>}
    {registros.length === 0 ? <p>Nenhum cálculo salvo. Abra uma ferramenta e use “Salvar no histórico”.</p> : <div className="history-list">{registros.map((registro) => <article className="panel history-item" key={registro.id}><p className="eyebrow">{new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(new Date(registro.data))}</p><h2>{registro.titulo}</h2><p>{registro.resumo}</p><div className="history-actions"><button className="button button-primary" type="button" onClick={() => reabrir(registro)}>Reabrir</button><button className="button button-quiet" type="button" onClick={() => salvar(registros.filter((item) => item.id !== registro.id))}>Excluir</button><Link className="button button-quiet" to={catalogoFerramentas.find((item) => item.id === registro.ferramentaId)?.rota ?? '/'}>Abrir ferramenta</Link></div></article>)}</div>}
  </main>;
}
