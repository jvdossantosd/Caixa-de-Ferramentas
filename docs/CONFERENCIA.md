# Conferência das tabelas

Os metadados ficam junto aos dados em `src/data/`. Depois da conferência, atualize `status` para `conferido`, preencha `conferidoPor` e `conferidoEm` em ISO (AAAA-MM-DD) e descreva a fonte consultada em `fonte`.

| Tabela | Arquivo | O que conferir | Onde conferir | Conferido por | Em | Fonte consultada |
| --- | --- | --- | --- | --- | --- | --- |
| Velocidades de corte | `src/data/velocidadesCorte.ts` | Faixas por material, ferramenta e condições de corte | Catálogo do fabricante da ferramenta ou instrutor |  |  |  |
| Corrente de eletrodos | `src/data/eletrodos.ts` | Faixas por classificação e diâmetro | Catálogo do fabricante do eletrodo ou instrutor |  |  |  |
| Classificação AWS | `src/data/eletrodos.ts` | Revestimento, posição e corrente indicada | Catálogo do fabricante ou norma aplicável |  |  |  |
| Densidades | `src/data/densidades.ts` | Material e densidade de referência | Catálogo do fornecedor ou tabela técnica adotada |  |  |  |
| Fatores de unidades | `src/data/fatoresUnidades.ts` | Fatores e definições exatas das unidades | Definições das unidades |  |  |  |
| Roscas métricas | `src/data/roscasMetricas.ts` | Passo e broca indicada por rosca | Catálogo de ferramenta de corte ou norma aplicável |  |  |  |

As faixas de velocidades e corrente começam como “a conferir”; os demais itens são referências do projeto. Não atribua fontes, responsáveis ou datas sem realizar a conferência.
