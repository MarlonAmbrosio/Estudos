# Fontes e dicionário de dados

[Início](../README.md) · [Memória de cálculo](modelo.md) · [Protocolo](protocolo.md)

## Base de resultados

Consulta realizada em 18/12/2026. Os resultados publicados pelo UOL foram comparados linha a linha com os da IstoÉ Dinheiro. As 17 edições coincidiram. O resultado de 2025 foi conferido também no comunicado da CAIXA. Todas as pontuações e estimativas estatísticas são cálculos do estudo.

- [CAIXA Loterias — regras, preços e probabilidades da Mega-Sena](https://loterias.caixa.gov.br/Paginas/mega-sena.aspx)
- [CAIXA — cronograma de dezembro de 2026 e horário do concurso 3.100](https://www.caixa.gov.br/Downloads/caixa-loterias/Cronograma_12_dezembro_2026.pdf)
- [UOL — resultados das edições de 2009 a 2025](https://www.bol.uol.com.br/noticias/2026/12/15/numeros-sorteados-na-mega-da-virada-veja-resultados-de-2009-a-2025.ghtm)
- [IstoÉ Dinheiro — histórico de resultados e calendário da Virada de 2026](https://istoedinheiro.com.br/mega-da-virada-2026-apostas-prazo-sorteio)
- [CAIXA Notícias — resultado da edição de 2025, concurso 2.955](https://caixanoticias.caixa.gov.br/Paginas/Not%C3%ADcias/2026/01-JANEIRO/Mega-da-Virada-2025-premia-06-apostas-com-R%24-181-892-881%2C09-milh%C3%B5es-para-cada-uma.aspx)

## Como ler os arquivos

Os dois CSV usam UTF-8, vírgula como separador e ponto decimal. Cada linha representa uma edição. O ano identifica a edição especial, mesmo que o sorteio tenha ocorrido em janeiro do ano seguinte.

### [Edições de 2009 a 2025](../dados/edicoes-2009-2025.csv)

| Colunas | Significado |
|---|---|
| `edicao` | Ano da edição da Mega da Virada |
| `d1` a `d6` | Seis dezenas distintas, em ordem crescente, entre 01 e 60. A posição não indica a ordem de retirada das bolas. |

### [Avaliação de 2010 a 2025](../dados/avaliacao-2010-2025.csv)

| Colunas | Significado |
|---|---|
| `edicao` | Ano avaliado, com o histórico encerrado na edição anterior |
| `ineditas_antes` | Dezenas que ainda não haviam aparecido desde 2009 |
| `ineditas_sorteadas` | Quantas dessas dezenas apareceram na edição avaliada |
| `acertos_repetir` | Quantidade de dezenas em comum com a edição anterior |
| `acertos_mais_frequentes` e `acertos_menos_frequentes` | Acertos médios sobre todos os desempates na seleção de seis dezenas |
| `bits_frequentes_forte` e `bits_frequentes_leve` | Ganho logarítmico anual do modelo com preferência pelas frequentes, expoentes 1 e 0,25 |
| `bits_raras_forte` e `bits_raras_leve` | Ganho logarítmico anual do modelo com preferência pelas menos frequentes, expoentes −1 e −0,25 |
| `bits_repetir` e `bits_evitar` | Ganho anual ao multiplicar os pesos das dezenas da edição anterior por 2 ou por 0,5 |

Os valores fracionários anuais foram arredondados para seis casas decimais. As tabelas do relatório usam as contas antes desse arredondamento. A soma dos valores publicados no CSV pode diferir do total na última casa decimal.

## Leituras técnicas

- [Coronel-Brizio e outros (2008) — modelo hipergeométrico e testes de aleatoriedade em loterias](https://doi.org/10.1016/j.physa.2008.07.017)
- [Gneiting e Raftery (2007) — avaliação de previsões por regras de pontuação](https://sites.stat.washington.edu/raftery/Research/PDF/Gneiting2007jasa.pdf)
- [Ramdas e Wang (2025) — testes sequenciais, valores de evidência e desigualdade de Ville](https://www.stat.cmu.edu/~aramdas/ebook-final.pdf#page=111)
- [IBM Quantum Learning — busca de Grover e função de verificação](https://eu-de.quantum.cloud.ibm.com/learning/en/modules/computer-science/grovers)
- [Wang e outros (2016) — preferências dos jogadores em duas outras loterias](https://dennievandolder.com/publication/number-preferences/)

As referências descrevem os métodos e as limitações. O estudo sobre preferências dos jogadores não mede as escolhas dos apostadores da Mega da Virada brasileira.
