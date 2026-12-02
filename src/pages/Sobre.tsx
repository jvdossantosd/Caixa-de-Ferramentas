import { NOME_AUTOR, LINK_FEEDBACK } from '../config';
import { fontesTabelas } from '../data/fontes';

export default function Sobre() {
  return <main className="info-page"><p className="eyebrow">TRANSPARÊNCIA</p><h1>Sobre os dados e limites</h1>
    <p>A Caixa de Ferramentas do Mecânico reúne cálculos para consulta em mecânica industrial, usinagem e soldagem. Cada resultado mostra a fórmula e os valores substituídos para facilitar a conferência.</p>
    <h2>Fontes e conferência</h2><div className="table-scroll"><table><thead><tr><th>Tabela</th><th>Fonte declarada</th><th>Status</th></tr></thead><tbody>{fontesTabelas.map((item) => <tr key={item.nome}><td>{item.nome}</td><td>{item.metadados.fonte}</td><td>{item.metadados.status}</td></tr>)}</tbody></table></div>
    <h2>Limites de uso</h2><p>Os valores servem como referência para estudo e consulta. Eles não substituem normas aplicáveis, catálogos de fabricantes nem a EPS/WPS. Confirme os parâmetros com a documentação e o responsável técnico adequados ao processo.</p>
    <h2>Privacidade</h2><p>Os cálculos rodam no navegador. O armazenamento local guarda somente tema, favoritos, ferramentas recentes, últimos valores digitados e histórico. Não há cookies de rastreamento nem analytics.</p>
    <h2>Créditos</h2><p>Criado por {NOME_AUTOR}.</p>{LINK_FEEDBACK && <p><a href={LINK_FEEDBACK} target="_blank" rel="noreferrer">Relatar erro ou sugestão</a></p>}
  </main>;
}
