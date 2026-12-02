import ToolPage from './ToolPage';
import type { FerramentaId } from '../lib/ferramentas';
export default function CorrenteEletrodo(props: { favorita: boolean; alternarFavorito: (id: FerramentaId) => void; aoVisitar: (id: FerramentaId) => void }) { return <ToolPage {...props} id="corrente-eletrodo" />; }
