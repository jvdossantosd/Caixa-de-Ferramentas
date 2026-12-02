import ToolPage from './ToolPage';
import type { FerramentaId } from '../lib/ferramentas';
export default function PesoMateriais(props: { favorita: boolean; alternarFavorito: (id: FerramentaId) => void; aoVisitar: (id: FerramentaId) => void }) { return <ToolPage {...props} id="peso-materiais" />; }
