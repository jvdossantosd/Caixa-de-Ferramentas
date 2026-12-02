import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Activity, ArrowLeftRight, CircleDot, Cog, Flame, Gauge, MoveHorizontal, ScanLine, Search, Star, Weight, Waves, Zap } from 'lucide-react';
import { catalogoFerramentas } from '../data/catalogoFerramentas';
import type { FerramentaCatalogo, FerramentaId } from '../lib/tiposFerramenta';

const icones = { Gauge, MoveHorizontal, Cog, CircleDot, Zap, Flame, Activity, Waves, ScanLine, Weight, ArrowLeftRight, Search };
type Icone = keyof typeof icones;

export default function Home({ favoritas, recentes, alternarFavorito }: { favoritas: FerramentaId[]; recentes: FerramentaId[]; alternarFavorito: (id: FerramentaId) => void }) {
  const [consulta, setConsulta] = useState(''); const campoBusca = useRef<HTMLInputElement>(null);
  useEffect(() => {
    function atalho(evento: KeyboardEvent) { if (evento.key === '/' && !(evento.target instanceof HTMLInputElement) && !(evento.target instanceof HTMLTextAreaElement)) { evento.preventDefault(); campoBusca.current?.focus(); } }
    window.addEventListener('keydown', atalho); return () => window.removeEventListener('keydown', atalho);
  }, []);
  const resultados = useMemo(() => catalogoFerramentas.filter((item) => `${item.titulo} ${item.categoria} ${item.descricao}`.toLocaleLowerCase('pt-BR').includes(consulta.trim().toLocaleLowerCase('pt-BR'))), [consulta]);
  const grupos = ['Usinagem', 'Transmissão', 'Materiais e medidas', 'Metrologia e desenho', 'Produção (PCP)', 'Manutenção e qualidade', 'Soldagem'];

  return <main className="home-page">
    <section className="home-hero"><div className="hero-copy"><p className="eyebrow">OFICINA · CÁLCULO · CONSULTA</p><h1>Conhecimento que<br /><em>gira com precisão.</em></h1><p>Calculadoras técnicas e tabelas de referência para sua bancada de trabalho.</p></div><div className="hero-drawing" aria-hidden="true"><svg viewBox="0 0 240 180"><circle cx="120" cy="90" r="63"/><circle cx="120" cy="90" r="41"/><circle cx="120" cy="90" r="13"/><path d="M120 5v35m0 100v35M35 90h35m100 0h35M60 30l25 25m70 70 25 25m0-120-25 25M85 125l-25 25"/><path d="m175 43 23-23m-12 0h12v12"/></svg><span className="hero-stamp">MECÂNICA<br />INDUSTRIAL<br />· 01 ·</span></div></section>
    <label className="home-search"><Search size={19} aria-hidden="true"/><span className="sr-only">Buscar ferramentas</span><input ref={campoBusca} value={consulta} onChange={(event) => setConsulta(event.target.value)} placeholder="Buscar calculadora, material ou processo…" /><kbd>/</kbd></label>
    {consulta ? <section className="tool-section"><SectionTitle numero="00" titulo="Resultados da busca" /><div className="tool-card-grid">{resultados.map((item) => <ToolCard key={item.id} item={item} favorita={favoritas.includes(item.id)} alternarFavorito={alternarFavorito} />)}{resultados.length === 0 && <p className="muted">Nenhuma ferramenta corresponde à busca.</p>}</div></section> : <>
      {favoritas.length > 0 && <section className="tool-section"><SectionTitle numero="★" titulo="Favoritas" /><div className="tool-card-grid">{catalogoFerramentas.filter((item) => favoritas.includes(item.id)).map((item) => <ToolCard key={item.id} item={item} favorita alternarFavorito={alternarFavorito} />)}</div></section>}
      {recentes.length > 0 && <section className="tool-section"><SectionTitle numero="↻" titulo="Recentes" /><div className="tool-card-grid">{recentes.map((id) => catalogoFerramentas.find((item) => item.id === id)).filter((item): item is FerramentaCatalogo => Boolean(item)).map((item) => <ToolCard key={item.id} item={item} favorita={favoritas.includes(item.id)} alternarFavorito={alternarFavorito} />)}</div></section>}
      {grupos.map((grupo, indice) => <section className="tool-section" key={grupo}><SectionTitle numero={String(indice + 1).padStart(2, '0')} titulo={grupo} /><div className="tool-card-grid">{catalogoFerramentas.filter((item) => item.categoria === grupo).map((item) => <ToolCard key={item.id} item={item} favorita={favoritas.includes(item.id)} alternarFavorito={alternarFavorito} />)}</div></section>)}
    </>}
  </main>;
}

function SectionTitle({ numero, titulo }: { numero: string; titulo: string }) { return <div className="section-title"><span>{numero}</span><h2>{titulo}</h2><i /></div>; }

function ToolCard({ item, favorita, alternarFavorito }: { item: FerramentaCatalogo; favorita: boolean; alternarFavorito: (id: FerramentaId) => void }) {
  const Icon = icones[item.icone as Icone] ?? Gauge;
  return <article className="tool-card"><Link to={item.rota} className="tool-card-link"><span className="tool-icon"><Icon size={21} strokeWidth={1.7} /></span><span className="card-category">{item.categoria}</span><h3>{item.titulo}</h3><p>{item.descricao}</p><span className="card-arrow" aria-hidden="true">↗</span></Link><button className={`card-star${favorita ? ' is-favorite' : ''}`} onClick={() => alternarFavorito(item.id)} type="button" aria-label={favorita ? `Remover ${item.titulo} dos favoritos` : `Adicionar ${item.titulo} aos favoritos`} aria-pressed={favorita}><Star size={17} fill={favorita ? 'currentColor' : 'none'} /></button></article>;
}
