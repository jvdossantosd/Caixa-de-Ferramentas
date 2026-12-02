import { AVISO_GERAL } from '../../config';
import { Marca } from './Marca';
import { Link } from 'react-router-dom';

export function Rodape() {
  return <footer className="site-footer"><Marca pequena /><p className="print-disclaimer">{AVISO_GERAL}</p><nav aria-label="Informações"><Link to="/sobre">Sobre os dados e limites</Link><Link to="/historico">Histórico</Link></nav><span>© {new Date().getFullYear()}</span></footer>;
}
