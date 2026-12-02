import ToolPage from './ToolPage';
import type { FerramentaId } from '../lib/tiposFerramenta';

export default function FerramentaNova(props: { id: FerramentaId; favorita: boolean; alternarFavorito: (id: FerramentaId) => void; aoVisitar: (id: FerramentaId) => void }) {
  return <ToolPage {...props} />;
}
