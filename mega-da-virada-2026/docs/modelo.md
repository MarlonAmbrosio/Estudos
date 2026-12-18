# Modelo matemático e memória de cálculo

[Início](../README.md) · [Dados anuais](../dados/avaliacao-2010-2025.csv) · [Protocolo](protocolo.md) · [Fontes](fontes.md)

**Versão 1.0 · 18 de dezembro de 2026.** A pergunta principal é se o histórico permite escolher uma combinação de seis dezenas com uma probabilidade de acerto maior que a referência uniforme. Como a sena é um evento muito raro, o estudo também mede acertos parciais e a qualidade das probabilidades atribuídas a cada resultado completo.

## 1. Referência uniforme

A ordem de saída das seis dezenas é irrelevante. O espaço amostral tem tamanho

$$
N=\binom{60}{6}=50\,063\,860.
$$

Se o próximo sorteio for uniforme e independente do histórico $H$, cada conjunto $S$ tem probabilidade $1/N$. Para qualquer bilhete $J$ escolhido com o histórico e uma eventual aleatoriedade própria independente do sorteio $Y$,

$$
\Pr(J=Y\mid H)=\sum_{S:|S|=6}\Pr(J=S\mid H)\frac{1}{N}=\frac{1}{N}.
$$

A quantidade $K$ de dezenas certas no bilhete tem distribuição hipergeométrica. Há seis dezenas no bilhete e 54 fora dele.

$$
\Pr(K=k)=\frac{\binom{6}{k}\binom{54}{6-k}}{\binom{60}{6}},\qquad \mathbb{E}[K]=6\frac{6}{60}=0{,}6.
$$

O mesmo cálculo vale para a quantidade de dezenas repetidas entre duas edições independentes. A probabilidade de pelo menos uma repetição é de aproximadamente 48,41%.

## 2. Seis hipóteses para uma combinação completa

Antes da edição $t$, a contagem $c_i$ registra o número de edições anteriores em que a dezena $i$ apareceu. O indicador $r_i$ vale 1 se a dezena saiu na edição anterior e 0 em caso contrário. A regra de pesos é

$$
w_i=(1+c_i)^\alpha\,2^{\rho r_i}.
$$

Para um conjunto de seis dezenas diferentes,

$$
P_{\alpha,\rho}(S\mid H_t)=\frac{\prod_{i\in S} w_i}{\sum_{A:|A|=6}\prod_{j\in A}w_j}.
$$

O denominador é o coeficiente de $z^6$ no produto $\prod_{i=1}^{60}(1+w_i z)$. Essa identidade permite conferir a normalização sem listar os 50 milhões de conjuntos. Quando os dois parâmetros valem zero, todos os pesos são iguais a 1.

As hipóteses de frequência dão pesos maiores às mais ou às menos frequentes. As de repetição dobram ou reduzem à metade o peso das seis dezenas da edição anterior. Nenhum peso é zero.

## 3. Avaliação retrospectiva das probabilidades

A edição de 2009 inicia as contagens. Cada previsão de 2010 a 2025 usa somente os anos anteriores. Os dados já eram públicos quando o estudo foi desenhado. As conclusões têm caráter exploratório.

A coluna de ganho é a soma, em bits, da pontuação logarítmica de cada hipótese em relação à referência uniforme. Ganho positivo indica que o modelo atribuiu maior probabilidade à sequência de resultados observados.

$$
G_m=\sum_{t=2010}^{2025}\log_2\left(N\,P_m(Y_t\mid H_t)\right).
$$

| Hipótese | $\alpha$ | $\rho$ | Anos acima da referência | Ganho acumulado em bits |
|---|---:|---:|---:|---:|
| Uniforme | 0 | 0 | Referência | 0,000000 |
| Mais frequentes, forte | 1 | 0 | 4 de 16 | −17,003177 |
| Mais frequentes, leve | 0,25 | 0 | 5 de 16 | −2,315826 |
| Menos frequentes, forte | −1 | 0 | 8 de 16 | −3,858381 |
| Menos frequentes, leve | −0,25 | 0 | 10 de 16 | +0,994916 |
| Favorecer repetição | 0 | 1 | 8 de 16 | −4,775787 |
| Desfavorecer repetição | 0 | −1 | 8 de 16 | −0,746469 |

A melhor pontuação, entre as seis, veio da preferência leve pelas menos frequentes. Para evitar basear a conclusão na hipótese que ficou em primeiro depois de conhecidos os resultados, também calculamos a média das seis razões de verossimilhança acumuladas, com pesos iniciais iguais.

$$
E=\frac{1}{6}\sum_{m=1}^{6}2^{G_m}=0{,}482555274\ldots
$$

O modelo uniforme atribuiu à sequência cerca de 2,07 vezes a probabilidade da mistura. Esse fator descreve as 16 edições avaliadas. Ele não multiplica a chance de acertar a próxima sena.

## 4. Acertos de um único jogo e empates

Para comparar regras de escolha, usamos a quantidade de dezenas corretas, uma métrica diferente da pontuação logarítmica. Quando $b$ dezenas empatam por $s$ vagas e $m$ das empatadas saem no sorteio, a contribuição média é $s\,m/b$. Somam-se os acertos das dezenas que já tinham vaga garantida.

| Regra | Acertos somados em 16 edições | Média por edição |
|---|---:|---:|
| Repetir o último resultado | 8,000000 | 0,500000 |
| Seis mais frequentes | 8,985492 | 0,561593 |
| Referência teórica uniforme | 9,600000 | 0,600000 |
| Seis menos frequentes | 10,702855 | 0,668928 |

**Exemplo de 2025.** Restavam dez dezenas inéditas e duas saíram. Seis vagas foram preenchidas entre as dez empatadas. A média sobre os desempates foi $6\times2/10=1{,}2$. A média fracionária representa vários desempates possíveis para o mesmo jogo hipotético.

### Probabilidade de igualar ou ultrapassar a melhor média

Nas 16 etapas observadas sempre havia pelo menos seis dezenas inéditas. Se $u_t$ delas ainda não tinham aparecido e $k_t$ apareceram na edição seguinte, a soma observada foi

$$
T_{\mathrm{obs}}=\sum_{t=2010}^{2025} \frac{6k_t}{u_t}=\frac{1\,002\,613\,741}{93\,677\,220}.
$$

A contagem exata começa com 54 inéditas após 2009. Para uma etapa com $u$ inéditas, a probabilidade de passar a $u-k$ é

$$
\Pr(u\to u-k)=\frac{\binom{u}{k}\binom{60-u}{6-k}}{N}.
$$

Cada caminho acumula $6k/u$ por transição enquanto houver pelo menos seis inéditas. Para este limite, todo caminho que deixa seis ou menos inéditas já acumulou no mínimo 10,9738 acertos médios. Os acertos adicionais são não negativos.

A soma das probabilidades de todos os caminhos que alcançam o limite observado pode ser conferida por grupo de chegada.

| Inéditas restantes após 17 edições | Contribuição para a probabilidade de alcançar o limite |
|---|---:|
| 0 a 6 | 0,0585035921 |
| 7 | 0,0761904246 |
| 8 | 0,0178439835 |
| 9 ou mais | 0 |
| **Total** | **0,1525380001** |

A probabilidade é de **15,2538%** para a regra das menos frequentes isoladamente, com a média sobre os desempates. Não há correção por seleção de regra nesse valor. Ele também não é a probabilidade de acertar a sena.

### Conferência por simulação

Foram gerados 500 mil históricos independentes de 17 edições, em 50 grupos de 10 mil. A semente foi 18122026, com o gerador PCG64 do NumPy. Para cada edição foram atribuídos 60 valores uniformes independentes às dezenas. As seis posições com menores valores formaram um conjunto sem reposição. A mesma regra de média por desempate atingiu o limite em 76.389 dos 500 mil históricos, ou **15,2778%**. A estimativa está próxima dos 15,2538% da contagem exata.

## 5. Por que duas dezenas se destacam?

O 10 e o 33 saíram cinco vezes cada. Para uma dezena específica definida antes da análise, o número de aparições em 17 edições segue uma distribuição binomial com probabilidade 0,1 por edição. Ao olhar todas as 60, há várias oportunidades de encontrar um destaque.

| Evento em 17 edições justas | Probabilidade |
|---|---:|
| Uma dezena definida de antemão sai cinco vezes ou mais | 2,2144% |
| Pelo menos uma das 60 sai cinco vezes ou mais | 77,4330% |
| Pelo menos duas das 60 saem cinco vezes ou mais cada | 39,4097% |

Para obter as duas últimas probabilidades, o estado guarda seis contagens de dezenas com 0, 1, 2, 3, 4 ou pelo menos 5 aparições. O estado inicial é $(60,0,0,0,0,0)$. Quando $a_j$ dezenas saem da classe $j$, a probabilidade da transição é

$$
\frac{\prod_{j=0}^{5}\binom{n_j}{a_j}}{N},\qquad \sum_{j=0}^{5}a_j=6.
$$

Cada dezena escolhida avança uma classe, com a última classe limitada a cinco ou mais aparições. A distribuição após 17 atualizações preserva a dependência entre as dezenas de uma mesma edição. O histórico observado terminou no estado $(8,19,21,9,1,2)$.

## 6. Limites da previsão

- **Computação quântica.** A busca de Grover exige uma função que reconheça as soluções. Antes do sorteio, o resultado futuro é desconhecido e não há esse verificador. Os cálculos registrados são clássicos.
- **Divisão de prêmio.** Uma combinação menos popular entre os jogadores pode reduzir o número de ganhadores com quem dividir um prêmio. Faltam dados representativos das escolhas feitas na Virada para estimar esse efeito por combinação. A popularidade não muda a chance de uma combinação ser sorteada.
- **Tamanho da amostra.** Dezessete edições especiais são insuficientes para avaliar bem desvios pequenos. O [próximo teste](protocolo.md) separa uma amostra de concursos regulares e exige confirmação independente de qualquer sinal.
