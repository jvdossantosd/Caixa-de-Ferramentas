import { Link } from 'react-router-dom';

export default function NaoEncontrada() {
  return <main className="tool-page not-found"><p className="eyebrow">ERRO 404</p><h1>Página não encontrada</h1><p>O endereço pode ter mudado ou não existe nesta caixa de ferramentas.</p><Link className="button button-primary" to="/">Voltar para a página inicial</Link></main>;
}
