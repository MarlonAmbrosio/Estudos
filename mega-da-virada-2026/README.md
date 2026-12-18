# Mega da Virada 2026 · Uma aposta, seis dezenas

**Caderno 01 · 18/12/2026 · Versão 1.0**

Usar o histórico ajuda a escolher uma única combinação? Este projeto de matemática recreativa compara seis hipóteses com o sorteio uniforme. O limite do exercício é uma aposta simples de seis dezenas, de R$ 6,00.

**Resultado inicial.** Nenhuma das hipóteses demonstrou uma vantagem confiável para acertar a sena. Se o próximo sorteio for justo e independente, todo jogo tem **1 chance em 50.063.860**. A primeira etapa termina sem palpite definido e sem programa de apostas.

[Consultar o caderno ilustrado em PDF](docs/Mega_da_Virada_2026_Modelo_v1.pdf) · [Conferir os cálculos](docs/modelo.md) · [Ver o cronograma e o protocolo](docs/protocolo.md)

## O que aconteceu nas edições passadas?

A edição de 2009 serviu de ponto de partida. Em cada uma das 16 edições seguintes, de 2010 a 2025, a previsão usou só os anos anteriores. A análise é retrospectiva e exploratória, pois esses resultados já eram públicos quando as hipóteses foram formuladas.

| Regra para um único jogo | Média de dezenas certas por edição |
|---|---:|
| Repetir o resultado anterior | 0,500 |
| Escolher as seis mais frequentes | 0,562 |
| Referência teórica de um jogo ao acaso | 0,600 |
| Escolher as seis menos frequentes | 0,669 |

Quando várias dezenas empatavam na sexta posição, a conta incluiu todos os desempates com pesos iguais. Um bilhete real sempre acerta um número inteiro de dezenas.

Em **15,25%** dos históricos gerados por sorteios justos, a regra das menos frequentes alcançaria uma média igual ou maior que a observada. Uma conferência com 500 mil históricos simulados deu **15,28%**. Esses percentuais descrevem o desempenho da regra em séries de 16 previsões. A chance de acertar as seis dezenas em uma aposta continua sendo 1 em 50.063.860 sob o modelo uniforme.

## Arquivos e rastreabilidade

| Arquivo | Conteúdo |
|---|---|
| [Caderno em PDF](docs/Mega_da_Virada_2026_Modelo_v1.pdf) | Sete páginas com gráficos, fórmulas e referências |
| [Modelo matemático](docs/modelo.md) | Parâmetros, seis hipóteses, método de contagem e resultados |
| [Edições de 2009 a 2025](dados/edicoes-2009-2025.csv) | Os 17 resultados em ordem cronológica |
| [Avaliação de 2010 a 2025](dados/avaliacao-2010-2025.csv) | Acertos e pontuação de cada hipótese por ano |
| [Protocolo e cronograma](docs/protocolo.md) | Próximo teste, critério de evidência e etapas planejadas |
| [Fontes e dicionário de dados](docs/fontes.md) | Origem dos resultados, referências e interpretação das colunas |

## Próximo passo

Separar os concursos regulares da Mega-Sena das edições especiais. O [protocolo de validação](docs/protocolo.md) reserva os concursos de 2.600 a 3.099, excluindo os especiais, para a avaliação final. Essa análise permanece pendente.

Segundo o [cronograma da CAIXA](https://www.caixa.gov.br/Downloads/caixa-loterias/Cronograma_12_dezembro_2026.pdf), as apostas individuais do concurso 3.100 encerram em 31/12/2026 às 22h e o sorteio está previsto para 01/01/2027 às 11h, no horário de Brasília.
