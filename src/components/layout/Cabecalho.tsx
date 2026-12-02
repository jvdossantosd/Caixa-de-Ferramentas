import { Link } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { Marca } from './Marca';

export function Cabecalho({ tema, menuAberto, alternarTema, alternarMenu }: { tema: 'escuro' | 'claro'; menuAberto: boolean; alternarTema: () => void; alternarMenu: () => void }) {
  return <header className="site-header">
    <Link to="/" className="brand-link"><Marca /><span className="brand-text">CAIXA DE FERRAMENTAS<span>DO MECÂNICO</span></span></Link>
    <span className="header-status"><i /> FERRAMENTAS DE PRECISÃO <b>·</b> v1.0</span>
    <div className="header-controls"><button className="icon-button theme-toggle" type="button" onClick={alternarTema} aria-label={tema === 'escuro' ? 'Ativar tema claro' : 'Ativar tema escuro'}>{tema === 'escuro' ? <Sun size={19} /> : <Moon size={19} />}</button><button className="icon-button mobile-menu-toggle" type="button" aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuAberto} onClick={alternarMenu}>{menuAberto ? <X size={21} /> : <Menu size={21} />}</button></div>
  </header>;
}
