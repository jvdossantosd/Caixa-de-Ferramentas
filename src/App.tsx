import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { NOME_SITE } from './config';
import { Cabecalho } from './components/layout/Cabecalho';
import { MenuLateral } from './components/layout/MenuLateral';
import { Rodape } from './components/layout/Rodape';
import Home from './pages/Home';
import { catalogoFerramentas } from './data/catalogoFerramentas';
import type { FerramentaId } from './lib/tiposFerramenta';
import { UpdateBanner } from './components/ui/UpdateBanner';

const Rotacao = lazy(() => import('./pages/Rotacao'));
const Avanco = lazy(() => import('./pages/Avanco'));
const Engrenagens = lazy(() => import('./pages/Engrenagens'));
const Polias = lazy(() => import('./pages/Polias'));
const Potencia = lazy(() => import('./pages/Potencia'));
const CorrenteEletrodo = lazy(() => import('./pages/CorrenteEletrodo'));
const AporteTermico = lazy(() => import('./pages/AporteTermico'));
const ConsumoSolda = lazy(() => import('./pages/ConsumoSolda'));
const DecodificadorAws = lazy(() => import('./pages/DecodificadorAws'));
const PesoMateriais = lazy(() => import('./pages/PesoMateriais'));
const Conversor = lazy(() => import('./pages/Conversor'));
const Roscas = lazy(() => import('./pages/Roscas'));
const NaoEncontrada = lazy(() => import('./pages/NaoEncontrada'));
const Sobre = lazy(() => import('./pages/Sobre'));
const Historico = lazy(() => import('./pages/Historico'));
const FerramentaNova = lazy(() => import('./pages/FerramentaNova'));

function lerLista(chave: string): string[] {
  try { const salvo = localStorage.getItem(chave); return salvo ? JSON.parse(salvo) as string[] : []; }
  catch { return []; }
}

function lerTema(): 'escuro' | 'claro' {
  try {
    const salvo = localStorage.getItem('mecanico:tema');
    if (salvo === 'claro' || salvo === 'escuro') return salvo;
  } catch { /* A preferência do sistema é usada se o armazenamento não estiver disponível. */ }
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'claro' : 'escuro';
}

export default function App() {
  return <BrowserRouter><Aplicacao /></BrowserRouter>;
}

function Aplicacao() {
  const location = useLocation();
  const [tema, setTema] = useState<'escuro' | 'claro'>(lerTema);
  const [favoritas, setFavoritas] = useState<FerramentaId[]>(() => lerLista('mecanico:favoritas') as FerramentaId[]);
  const [recentes, setRecentes] = useState<FerramentaId[]>(() => lerLista('mecanico:recentes').filter((id): id is FerramentaId => catalogoFerramentas.some((f) => f.id === id) as boolean).slice(0, 6));
  const [menuAberto, setMenuAberto] = useState(false);
  const porRota = useMemo(() => catalogoFerramentas.find((f) => f.rota === location.pathname), [location.pathname]);

  useEffect(() => {
    document.documentElement.dataset.tema = tema;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', tema === 'escuro' ? '#0F1114' : '#F3F0E8');
    try { localStorage.setItem('mecanico:tema', tema); } catch { /* Tema continua ativo nesta sessão. */ }
  }, [tema]);
  useEffect(() => {
    const fixos: Record<string, string> = { '/sobre': 'Sobre os dados e limites', '/historico': 'Histórico de cálculos' };
    const titulo = porRota?.titulo ?? fixos[location.pathname] ?? (location.pathname === '/' ? '' : 'Página não encontrada');
    document.title = titulo ? `${titulo} · ${NOME_SITE}` : NOME_SITE;
  }, [porRota, location.pathname]);
  useEffect(() => { setMenuAberto(false); }, [location.pathname]);
  useEffect(() => { try { localStorage.setItem('mecanico:favoritas', JSON.stringify(favoritas)); } catch { /* Favoritos continuam disponíveis nesta sessão. */ } }, [favoritas]);
  useEffect(() => { try { localStorage.setItem('mecanico:recentes', JSON.stringify(recentes)); } catch { /* Histórico recente continua disponível nesta sessão. */ } }, [recentes]);

  const alternarFavorito = useCallback((id: FerramentaId) => setFavoritas((atual) => atual.includes(id) ? atual.filter((item) => item !== id) : [id, ...atual]), []);
  const aoVisitar = useCallback((id: FerramentaId) => setRecentes((atual) => [id, ...atual.filter((item) => item !== id)].slice(0, 6)), []);
  const rotas = [[Rotacao, 'rotacao'], [Avanco, 'avanco'], [Engrenagens, 'engrenagens'], [Polias, 'polias'], [Potencia, 'potencia'], [CorrenteEletrodo, 'corrente-eletrodo'], [AporteTermico, 'aporte-termico'], [ConsumoSolda, 'consumo-solda'], [DecodificadorAws, 'decodificador-aws'], [PesoMateriais, 'peso-materiais'], [Conversor, 'conversor'], [Roscas, 'roscas']] as const;
  const ferramentasNovas: FerramentaId[] = ['paquimetro-micrometro', 'polegada-milimetro', 'torneamento-conico', 'takt-capacidade', 'lote-economico', 'ponto-pedido', 'custo-usinagem', 'mtbf-mttr', 'oee', 'capabilidade', 'vida-rolamento', 'carbono-equivalente', 'custo-solda-metro'];

  return <div className="app-shell">
    <Cabecalho tema={tema} menuAberto={menuAberto} alternarTema={() => setTema((atual) => atual === 'escuro' ? 'claro' : 'escuro')} alternarMenu={() => setMenuAberto((aberto) => !aberto)} />
    <UpdateBanner />
    <div className="workspace">
      <MenuLateral ativa={porRota?.id} favoritas={favoritas} aberto={menuAberto} />
        <div className="main-column"><Suspense fallback={<div className="loading-state" role="status">Carregando ferramenta…</div>}><Routes><Route path="/" element={<Home favoritas={favoritas} recentes={recentes} alternarFavorito={alternarFavorito} />} /><Route path="/sobre" element={<Sobre />} /><Route path="/historico" element={<Historico />} />{rotas.map(([Pagina, id]) => { const ferramenta = catalogoFerramentas.find((item) => item.id === id)!; return <Route key={id} path={ferramenta.rota} element={<Pagina favorita={favoritas.includes(id)} alternarFavorito={alternarFavorito} aoVisitar={aoVisitar} />} />; })}{ferramentasNovas.map((id) => { const ferramenta = catalogoFerramentas.find((item) => item.id === id)!; return <Route key={id} path={ferramenta.rota} element={<FerramentaNova id={id} favorita={favoritas.includes(id)} alternarFavorito={alternarFavorito} aoVisitar={aoVisitar} />} />; })}<Route path="*" element={<NaoEncontrada />} /></Routes></Suspense>
        <Rodape />
      </div>
    </div>
  </div>;
}
