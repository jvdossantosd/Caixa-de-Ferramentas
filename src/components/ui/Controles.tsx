import { useState, type ChangeEvent, type ReactNode } from 'react';
import type { DefCampo } from '../../lib/tiposFerramenta';

export function Campo({ campo, valor, erro, valores, aoMudar }: { campo: DefCampo; valor: string; erro?: string; valores: Record<string, string>; aoMudar: (valor: string) => void }) {
  const id = `campo-${campo.id}`;
  const descricaoId = `${id}-erro`;
  const classes = `control${erro ? ' control-error' : ''}`;
  const onChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => aoMudar(event.target.value);
  return <label className="field" htmlFor={id}>
    <span className="field-label">{campo.label}{campo.unidade ? <small> [{campo.unidade}]</small> : null}</span>
    {campo.tipo === 'selecao' ? <select id={id} className={classes} value={valor} onChange={onChange} aria-describedby={erro ? descricaoId : undefined}>
      {(typeof campo.opcoes === 'function' ? campo.opcoes(valores) : campo.opcoes ?? []).map((opcao) => <option key={opcao.value} value={opcao.value}>{opcao.label}</option>)}
    </select> : campo.tipo === 'textarea' ? <textarea id={id} className={classes} value={valor} onChange={onChange} aria-describedby={erro ? descricaoId : undefined} rows={4} /> : <input id={id} className={classes} type="text" inputMode={campo.tipo === 'texto' ? 'text' : 'decimal'} value={valor} onChange={onChange} aria-describedby={erro ? descricaoId : undefined} autoComplete="off" />}
    {erro && <span id={descricaoId} className="field-error" role="alert">{erro}</span>}
  </label>;
}

export function Resultado({ titulo, valor, unidade }: { titulo: string; valor: string; unidade?: string }) {
  return <div className="result-tile"><span>{titulo}</span><strong>{valor}<small>{unidade ? ` ${unidade}` : ''}</small></strong></div>;
}

export function FormulaPasso({ passos }: { passos: string[] }) {
  return <section className="formula-panel" aria-label="Como foi calculado"><h2>Como foi calculado</h2>{passos.map((passo, index) => <p key={`${index}-${passo}`}><span>{String(index + 1).padStart(2, '0')}</span>{passo}</p>)}</section>;
}

export function BotaoCopiar({ texto }: { texto: string }) {
  const [mensagem, setMensagem] = useState('');
  async function copiar() {
    try {
      await navigator.clipboard.writeText(texto);
      setMensagem('Resultado copiado.');
    } catch {
      const caixa = document.createElement('textarea'); caixa.value = texto; caixa.style.position = 'fixed'; caixa.style.opacity = '0';
      document.body.append(caixa); caixa.select(); const sucesso = document.execCommand('copy'); caixa.remove();
      setMensagem(sucesso ? 'Resultado copiado.' : 'Não foi possível copiar neste navegador.');
    }
  }
  return <div className="copy-row"><button className="button button-quiet" onClick={() => void copiar()} type="button">Copiar resultado</button><span aria-live="polite">{mensagem}</span></div>;
}

export function Aviso({ children }: { children: ReactNode }) { return <aside className="notice">{children}</aside>; }
