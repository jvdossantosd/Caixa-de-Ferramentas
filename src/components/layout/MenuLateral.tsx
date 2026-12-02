import { Link } from 'react-router-dom';
import { catalogoFerramentas } from '../../data/catalogoFerramentas';
import type { FerramentaId } from '../../lib/tiposFerramenta';

export function MenuLateral({ ativa, favoritas, aberto }: { ativa?: FerramentaId; favoritas: FerramentaId[]; aberto: boolean }) {
  return <aside className={`sidebar${aberto ? ' sidebar-open' : ''}`}><div className="sidebar-heading"><span>ÍNDICE DE FERRAMENTAS</span><span>{catalogoFerramentas.length}</span></div>
    {['Usinagem', 'Transmissão', 'Metrologia e desenho', 'Produção (PCP)', 'Manutenção e qualidade', 'Soldagem', 'Materiais e medidas'].map((categoria, indice) => <nav className="nav-group" key={categoria} aria-label={categoria}><h2><span>{String(indice + 1).padStart(2, '0')}</span> {categoria.toLocaleUpperCase('pt-BR')}</h2>{catalogoFerramentas.filter((item) => item.categoria === categoria).map((item) => <Link key={item.id} to={item.rota} className={`nav-link${ativa === item.id ? ' nav-active' : ''}`}><span className="nav-mark" />{item.titulo}{favoritas.includes(item.id) && <span className="nav-star" aria-label="Favorita">★</span>}</Link>)}</nav>)}
    <div className="sidebar-bottom"><Link to="/sobre">Sobre os dados e limites</Link><Link to="/historico">Histórico</Link><span>ESTUDO · OFICINA · PROJETO</span><span>BRASIL · SI</span></div>
  </aside>;
}
