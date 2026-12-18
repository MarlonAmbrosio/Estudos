# Protocolo de validação e diário de pesquisa

[Início](../README.md) · [Modelo](modelo.md) · [Fontes](fontes.md)

## Registro de 18 de dezembro de 2026

A primeira etapa cobriu as 17 edições especiais de 2009 a 2025. Foram feitas 16 avaliações retrospectivas de seis hipóteses. A média da regra das menos frequentes chegou a 0,668928 dezena por jogo. A probabilidade de igualar ou superar esse resultado pela flutuação do acaso, para essa regra isolada, foi de 15,2538%.

A mistura das seis hipóteses atribuiu à sequência observada cerca de 48,26% da probabilidade do modelo uniforme. A decisão foi manter o modelo uniforme como referência e adiar a escolha das seis dezenas. A etapa atual cobre documentação, dados e matemática. O desenvolvimento do programa fica para uma fase posterior.

## Protocolo proposto para os concursos regulares

**Estado em 18/12/2026** — a avaliação dos concursos regulares ainda não foi executada. Esta versão fixa as escolhas abaixo antes da análise desse conjunto.

1. **Conferir a base.** Obter os resultados da CAIXA dos concursos 1 a 3.099. Guardar número, data e seis dezenas. Conferir lacunas, duplicatas, valores fora de 01 a 60, alterações de regras e mudanças de equipamento documentadas. Registrar à parte os concursos especiais excluídos.
2. **Separar as amostras.** Nos concursos até o 2.099, verificar as contas. Nos concursos 2.100 a 2.599, validar a execução do procedimento. Reservar o intervalo 2.600 a 3.099 para uma avaliação final, sem escolher parâmetros com base nos resultados desse intervalo. Os limites se referem ao número do concurso, antes das exclusões.
3. **Respeitar o tempo.** Para cada concurso-alvo usar os 100 concursos regulares elegíveis imediatamente anteriores para contar as frequências. A repetição se refere ao último desses 100. A primeira previsão exige uma janela completa. No teste final, um resultado anterior pode alimentar a previsão seguinte depois que seu próprio desempenho tiver sido registrado.
4. **Fixar os modelos.** Manter os seis pares de parâmetros do [modelo](modelo.md). Começar o teste reservado com pesos de 1/6 para as seis hipóteses. Calcular a média das seis razões de verossimilhança acumuladas, preservando a identidade de cada modelo durante toda a série.
5. **Registrar o resultado.** Publicar os intervalos usados, os concursos excluídos e seus motivos, as pontuações individuais e a evidência conjunta. Análises adicionais devem aparecer separadas e identificadas como exploratórias.

### Quando investigar um desvio

A estatística conjunta E começa em 1. Sob sorteios uniformes independentes, cada razão de verossimilhança acumulada tem esperança condicional igual ao valor anterior. A mistura com pesos iniciais fixos também tem essa propriedade. A [desigualdade de Ville](https://www.stat.cmu.edu/~aramdas/ebook-final.pdf#page=111) dá o limite

$$
\Pr_U\!\left(\sup_t E_t \geq 20\right)\leq \frac{1}{20}=0{,}05.
$$

O nível 20 serve para abrir uma investigação. Para preservar essa interpretação, o teste precisa ser definido antes de examinar os resultados reservados. Selecionar a melhor hipótese depois do teste invalidaria esse limite para a seleção. O limite de 5% não expressa a chance de acertar uma aposta.

Um sinal exigiria revisão da base e confirmação em nova amostra. Sua aplicação à Virada também exigiria justificar a comparabilidade física e operacional dos sorteios. Se a evidência continuar insuficiente, manter todas as combinações empatadas e usar uma escolha uniforme caso se decida fazer o jogo recreativo.

## Cronograma proposto para dezembro de 2026

| Dia | Atividade | Situação |
|---|---|---|
| 18/12 | Análise combinatória e primeiro modelo | Concluída |
| 19/12 | Conferência da série histórica da Mega-Sena e separação das amostras | Planejada |
| 20/12 | Inferência bayesiana | Planejada |
| 21/12 | Entropia e teoria da informação | Planejada |
| 22/12 | Cadeias de Markov e dependência no tempo | Planejada |
| 23/12 | Correlações entre dezenas e efeito da retirada sem reposição | Planejada |
| 24/12 | Teoria do caos e limitações físicas da previsão | Planejada |
| 25/12 | Simulações de Monte Carlo adicionais | Planejada |
| 26/12 | Estudo teórico de modelos de aprendizado de máquina | Planejada |
| 27/12 | Investigação de possíveis vieses | Planejada |
| 28/12 | Validação independente do protocolo definido | Planejada |
| 29/12 | Comparação dos resultados e revisão das limitações | Planejada |
| 30/12 | Decisão sobre uma única combinação recreativa | Planejada |

As explorações de 20 a 27 de dezembro devem preservar a amostra reservada. O cronograma registra intenções de pesquisa. Nenhuma aposta foi registrada pelo projeto.
