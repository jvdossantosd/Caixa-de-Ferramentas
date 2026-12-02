# Instruções do projeto

Objetivo: manter a Caixa de Ferramentas do Mecânico como SPA em português para consulta e cálculo de mecânica industrial, usinagem, metrologia, produção, manutenção, qualidade e soldagem.

## Comandos

- Instalar dependências: `npm install`
- Desenvolvimento: `npm run dev`
- Build e checagem de tipos: `npm run build`
- Testes: `npm run test`
- Pré-visualização de produção: `npm run preview`

## Estrutura

- `src/lib/`: cálculos puros, validação e testes unitários.
- `src/data/`: tabelas técnicas da especificação e metadados de fonte.
- `src/components/`: interface, layout e diagramas.
- `src/pages/`: Home, páginas de ferramenta e páginas auxiliares lazy.
- `scripts/`: geração de ícones e capturas do preview.
- Arquivos de configuração na raiz; deploy Vercel com saída `dist`.

## Regras de trabalho

- Leia `PLANO.md` ao retomar trabalho e atualize-o ao concluir cada fase.
- Use apenas fórmulas e valores da `ESPECIFICACAO.md` e da especificação da rodada em andamento; registre incertezas com `// TODO-CONFERIR` e nos relatórios.
- Cálculos devem ser funções puras tipadas em `src/lib`, com testes. Valide entradas e nunca mostre NaN, infinito ou zero negativo.
- Aceite ponto/vírgula decimal, exiba pt-BR e informe unidades em campos e resultados.
- Mantenha interface e comentários em português; identificadores sem acentos.
- Sem backend, APIs externas, bibliotecas de componentes prontas, analytics ou ferramentas além das especificadas.
- Armazenamento local limitado a tema, favoritos, recentes, últimos valores e histórico (no máximo 30 registros); proteja todo acesso com try/catch.
- Mantenha build sem erros de TypeScript e testes sem modo watch. Não diga que uma verificação passou sem executar o comando correspondente.

## Definição de pronto

As 25 ferramentas e rotas lazy existem; build e testes passam; memória, tema, favoritos, busca, exemplos, limpeza, fórmulas, cópia, impressão, histórico e instalação PWA funcionam; páginas `/sobre`, `/historico` e 404 existem; diagramas respeitam movimento reduzido; documentação e relatórios informam verificações e pendências. Consulte a seção 11 de `ESPECIFICACAO.md` e a seção 8 de `RODADA 2 CAIXA DE FERRAMENTAS DO MECÂNICO.md`.
