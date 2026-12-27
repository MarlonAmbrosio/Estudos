# HeroHealth

Aplicativo Android em português para organizar treinos com peso corporal e acompanhar hábitos. Funciona offline em Android 9 ou superior com Android System WebView atualizado. Não solicita acesso à internet.

## Primeiro uso

1. Toque em **Criar meu plano**. Informe apelido, idade, peso, altura, equação, rotina, objetivo e preferências. Em **Perfil**, atualize o peso para acompanhar a evolução.
2. Em **Treino**, toque em **Ver** para estudar a demonstração de perfil de cada exercício. Use pausa e câmera lenta nos movimentos dinâmicos. As pranchas mostram uma posição fixa. Escolha a variação adequada e toque em **Usar esta variação**. As escolhas são salvas até mudar de nível, faixa de impacto ou preferência de impacto. Durante as pausas, confira o próximo exercício. O cronômetro pausa se o app ficar oculto. A sessão completa rende 50 XP. Os primeiros registros de refeição e água do dia rendem 10 XP cada. O ranking compara dias da mesma pessoa.
3. Em **Nutrição**, use + e escolha uma imagem da galeria. Confira a sugestão, o peso em gramas e a estimativa de calorias. Para pratos mistos, registre os ingredientes separadamente. A data e o horário vêm da foto quando há metadados compatíveis. Caso contrário, o app usa o horário atual. Ajuste antes de salvar. Para água, informe o volume manualmente.
4. Toque em **Passos** para ativar o sensor opcional. O contador usa a diferença entre leituras em primeiro plano. Ao voltar, a primeira leitura inicia outro intervalo. Também é possível informar o total do dia e minutos de outras atividades.

## Limites e privacidade

A análise usa medidas informadas, sem avaliação por foto corporal. O IMC não distingue massa muscular de gordura. A fórmula de [Mifflin–St Jeor](https://pubmed.ncbi.nlm.nih.gov/2305711/) com fator de atividade fornece uma estimativa de manutenção para adultos. O cardápio é um exemplo de um dia com porções escaladas e valores aproximados, sem avaliação clínica, cálculo de micronutrientes ou controle de alergênicos. As calorias de atividade usam uma aproximação fixa de 4 MET, descontando repouso. Valide necessidades específicas com profissionais. Consulte o [Guia Alimentar](https://bvsms.saude.gov.br/bvs/publicacoes/guia_alimentar_populacao_brasileira_2ed.pdf) e as [orientações de treino da Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/strength-training/art-20046670).

O classificador sugere uma das 101 classes mesmo para alimentos desconhecidos. Não reconhece volume, ingredientes ocultos ou tamanho da porção. Valores de referência são editáveis. Registros e miniaturas ficam nas preferências privadas locais, sem sincronização. Apague em Perfil ou desinstale. A foto original permanece na galeria.

## Compilar no Windows

Use PowerShell 7, JDK 21 no PATH, Android SDK Platform 35 e Build Tools 35.0.0. Na pasta HeroHealth execute `./build.ps1 -Sdk $env:ANDROID_HOME`. O script baixa dependências com SHA-256 verificado e produz `build/HeroHealth.apk` assinado com chave local de desenvolvimento. Preserve build/local.jks privadamente para atualizar a instalação. Para distribuição pública use assinatura própria de produção. Não envie build ao Git.

Interface em assets, integração Android em src/Main.java. O HTML também abre em navegador recente para visualizar o fluxo sem sensor ou galeria nativa.

- [MobileNet V2 Food101](https://huggingface.co/AlexKoff88/mobilenet_v2_food101) de AlexKoff88, Apache 2.0.
- [ONNX Runtime Android 1.20.0](https://github.com/microsoft/onnxruntime/tree/v1.20.0), MIT. Licenças e avisos incluídos nos assets do APK.

