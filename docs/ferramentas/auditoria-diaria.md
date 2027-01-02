# Auditoria diária das ferramentas

Pedido do Montinho em 26/11/2026: 2 ferramentas por dia, na ordem desta fila
(as mais vistas no Google primeiro; impressões e cliques do Search Console,
28 dias até 25/11/2026). A regra e os sete passos estão no AGENTS.md,
"Rotina diária de auditoria das ferramentas". Ao terminar uma ferramenta,
preencha a data e o resultado na linha. Quando a fila acabar, recomece do
topo (a segunda volta pega o que mudou no meio do caminho). A segunda volta
começou em 31/12/2026: siga pela data mais antiga da coluna.

| # | Ferramenta | Impressões | Cliques | Auditada em | Resultado |
|---|---|---|---|---|---|
| 1 | `/ferramentas/calculadora-calorias-bicicleta` | 32673 | 76 | 31/12/2026 (2ª volta; 1ª em 26/11) | 2 erros de conta que a 1ª volta não pegou: no modo distância, a parada era descontada duas vezes (15 km em 60 min com 15 parado dava 345 kcal; são 465), e 2,4 km em 12 min caía na faixa de baixo (51 kcal; são 85). 13 correções de texto e tela. Pendente de decisão: watts de 2024 e faixa sem vácuo acima de 32 km/h |
| 2 | `/ferramentas/calculadora-creatina` | 19150 | 55 | 31/12/2026 (2ª volta; 1ª em 26/11) | Contas certas (mais de 30 casos). 3 erros de fonte: link de Cribb abria estudo de câncer, Gann não é com homens treinados, e "menor dose estudada" era falso. Aviso novo na saturação acima de 25 g/dia. Pendente de decisão: teto da saturação e da dose alta |
| 3 | `/ferramentas/calculadora-calorias-pular-corda` | 18909 | 109 | 01/01/2027 | 2ª volta. Conta certa (32 casos + 99 da grade do QA). 9 correções: tempo em min e s, "0,0 kg/mês", "1 blocos", volume absurdo sem kg/mês, descanso com 1 bloco, textos sem fonte, acessibilidade, evento |
| 4 | `/ferramentas/calculadora-calorias-caminhada` | 16905 | 14 | 01/01/2027 | 2ª volta. Conta certa (42 casos + 48 do QA). 11 correções: cadência "127.00000000000001", aviso em 2 h exatas, 1 kg pelo gasto líquido (37 h 25 min), 3,9 km/h na faixa certa, km no modo passos, número digitado devolvido exato, textos e fontes |
| 5 | `/ferramentas/calculadora-calorias-escada` | 16892 | 85 | 02/01/2027 (2ª volta; 1ª em 28/11) | Conta certa (21 casos do fisiologista + 46 do QA; METs 4,5/9,3/3,5 e 9,3 do simulador conferidos no Compêndio 2024). 9 correções: "e12 descendo", FAQ dizia que o simulador gasta "um pouco mais" e "menos" (é igual), "até 1.000 g", aviso de peso faltando, milhar no compartilhar, chave duplicada nas referências, "pouco menos" na descida, comentários de 2011, data de revisão. Espera decisão: corrida pela ACSM (315) x Compêndio (310). |
| 6 | `/ferramentas/substituicao-de-alimentos` | 16090 | 77 | 02/01/2027 (2ª volta; 1ª em 28/11) | Conta certa (26 trocas à mão + 75 linhas das tabelas + 30 do QA; 558 de 601 alimentos iguais à TACO, os outros são traço ou fonte declarada). 13 correções: feijoada aparecia como "L", doce/tempero/pó caíam em grupo de troca (paçoca virava feijão), "cruas" e farinha lidos como prontos, plural ("1 trocas", "Ver mais 1 opções", "1½ unidades", "1 g fornecem"), kcal sem milhar, campo apagado mostrava a conta de 1 g, recusa errada quando o teto barra, "✓" no peso por peso, frase solta do azeite, aviso do plano alimentar. Espera decisão: tolerância da medida caseira, iogurte abrindo com recusa. |
| 7 | `/ferramentas/calculadora-whey` | 14463 | 173 | 03/12/2026 | Contas certas (6 casos e todas as tabelas da página; Morton e ISSN conferidos). 9 correções de texto e validação (ponto de milhar e R$, "meio da faixa", botão da estimativa acima de 400 g, plurais, "40.5", "cerca de 0%", avisos do inverso, do comparador e do campo "outros"); pendente de decisão: faixa e fonte de "emagrecer com treino" |
| 8 | `/ferramentas/calculadora-polichinelos` | 14035 | 119 | 03/12/2026 | Contas certas pela fórmula da página (todos os casos e tabelas). 10 correções ("1.000" virava 1 polichinelo, quantidade digitada arredondada, "5.5 METs", milhar, peso 72,5→73, "quase o dobro", "não existe uma terceira medição", cadência inválida, singular e "0 kcal", tempo da metodologia); pendente de decisão: MET do moderado (5,5 interpolado x 3,8 do 02022) e da caminhada moderada (3,5 de 2011 x 3,8 de 2024) |
| 9 | `/ferramentas/calculadora-calorias-natacao` | 6809 | 22 | 04/12/2026 | Contas certas (6 casos e as tabelas; os 6 METs e a borda conferidos no Compêndio 2011 e 2024). 7 correções de texto (concordância "Se os 1 h", compartilhar sem a borda, "quase o dobro", "600 kcal", "nado livre de lazer", "0,0 kg/mês", Wishnofsky nas fontes); pendente: título com 60 caracteres (teste pede até 58) |
| 10 | `/ferramentas/calculadora-passos` | 6311 | 13 | 04/12/2026 | Contas certas pela fórmula da página (6 casos e a tabela de 50 células; METs 3,0/3,8/4,8 do Compêndio 2024; Paluch, Ding e Tudor-Locke conferidos). 8 correções ("faltam 0 passos", milhar nas kcal, "1 dias", "0 km", erro que não sumia, passos decimais, ressalva do Ding) e teste novo `scripts/passos-test.ts`; gasto líquido no "1 kg" e passada padrão de 70 cm aplicados em 04/12 (aprovados pelo Montinho) |
| 11 | `/ferramentas/calculadora-calorias-musculacao` | 5744 | 7 | 05/12/2026 | Contas certas (6 casos, 39 células das tabelas e o FAQ; METs 3,5/5,0/5,8 do Compêndio 2024 conferidos no PDF). 8 correções de texto e formato (milhar nas kcal, "representa" no singular, "cardio contínuo ganha", "o maior é o circuito", "os dois" sem referência, "Compêndio mediu a sessão inteira" sem fonte, parênteses duplos) e teste novo `scripts/musculacao-test.ts`; pendente: corrida a 8 km/h usa 8,62 (ACSM) e não 8,5 (Compêndio), meta de kcal sem teto de tempo |
| 12 | `/ferramentas/calculadora-corrida` | 4925 | 8 | 05/12/2026 | Contas certas pela equação da ACSM (6 casos, tabelas e 44 tempos de prova). 9 correções: botão "Maratona" quebrado desde 03/12 (42.195 lido como milhar), pace e km calculados sem limite (600 km/h), teclado do pace, "sobe -4%", METs de 2011 rotulados como 2024, "exatamente 1 kcal/kg/km" onde não vale, "custa quase o mesmo", milhar nas kcal, "/km" no compartilhar; pendente: equação abaixo de 8 km/h e tempo em h:mm |
| 13 | `/ferramentas/calculadora-calorias-danca` | 4730 | 41 | 06/12/2026 | Contas certas (7 casos refeitos à mão, todos iguais à tela). Corrigido: origem de cada MET (6,3 é do Compêndio 2024 e estava como 2011; 5,5 é "dança de salão rápida"; 7,8 é "dança geral" de 2011), salsa fora dos exemplos de forró, FAQs de zumba, dança do ventre, samba e forró, "0,0 kg/mês" virou "< 0,1", "0.100" lido como 100 kg. Espera decisão: 7,8 ou 9,8 para academia e samba, MET de salsa e valsa, minutos decimais. |
| 14 | `/ferramentas/quanto-tempo-para-ter-shape` | 4685 | 40 | 06/12/2026 | Massa magra, FFMI e Deurenberg conferem (6 casos). Corrigido: prazos com casa decimal de anos ("0,5 ano" virou "6 meses"), plural ("1 anos"), "menos por ano do que antes" fixo, idade escondida que travava o formulário, "+0 a +0 kg", citação Fields trocada por Harty et al. 2019, McDonald como "adaptado". Espera decisão: estágio de quem nunca treinou, ritmo das mulheres, referência 26, e outros 5 pontos de modelo. |
| 15 | `/ferramentas/simulador-ganho-massa-muscular` | 4305 | 47 | 07/12/2026 | Manutenção (Mifflin × rotina + treino) e os 3 superávits batem em 7 casos refeitos à mão. 14 correções: "+-0,8 kg", "perdendo peso" com 1/4 da perda real, calorias "2.500" recusadas, proteína 1,57 "abaixo de 1,6" mostrada como 1,6, meta arredondada na rota e fora de ordem, "em entre", rótulos que contradiziam o número, seção vazia, Levine e Iraki citados além da fonte. Espera decisão: fator de rotina somado ao exercício, 75% de consistência padrão, constante de passos e TEF não declarados. |
| 16 | `/ferramentas/calculadora-calorias-spinning` | 4232 | 52 | 07/12/2026 | Contas certas pelo Compêndio 2011 (30 casos, todos iguais à tela). 8 correções: "0,0 kg/mês", visor arredondado a 5, texto do visor que culpava os watts, "kJ ≈ kcal" sem número, OMS sem fonte e conta de 135 min, ergométrica "moderada", compartilhar repetido, mensagem de watts negativos. Espera decisão: Compêndio 2024 (aula 9,0), peso vs potência (ACSM), título de 61 caracteres. |
| 17 | `/ferramentas/simulador-emagrecimento` | 4204 | 45 | 08/12/2026 | Contas certas (11 casos refeitos à mão pela nutricionista, todos iguais à tela; Mifflin, Deurenberg e Hall 2011 conferidos). 27 correções de texto, exibição e citação ("1.8 dias", "1 semanas", "−0,0 kg" no ganho, "calorias informadas" sem informar, meta fora de ordem, "2.000" kcal recusado, retatrutida 17,3→17,1%, Racette e Peppard). Pendente: dias fora do plano usam a manutenção estimada e não as calorias informadas; marcos de saúde e curva abaixo de IMC 18,5 |
| 18 | `/ferramentas/calculadora-calorias-eliptico` | 4114 | 66 | 08/12/2026 | Contas certas (19 casos e as 2 tabelas, METs 5,0 e 9,0 conferidos no Compêndio 2024). 13 correções (milhar "1135", minutos decimais, visor arredondado e percentual com outra base, aviso duplicado, FAQ de 90 kg, bicicleta "diferença pequena", intervalado "leves", origem dos METs). Pendente: esteira inclinada com conta híbrida (8,1 contra 7,7 da ACSM) |
| 19 | `/ferramentas/calculadora-calorias-futebol` | 3907 | 32 | 09/12/2026 | Contas certas (mais de 60 casos e as tabelas; METs 7,0/7,8/1,3 conferidos no Compêndio 2024). 11 correções: semana 1.510 em vez de 3 × 505 = 1.515, "como calculamos" que não fechava, minutos decimais, latas arredondadas para cima, competitivo 10,0 atribuído a 2024 (é de 2011), afirmações sem fonte; pendente de decisão: trocar 10,0 por 9,5. |
| 20 | `/ferramentas/conversor-mg-ml-u100` | 2560 | 12 | 09/12/2026 | Contas certas (mais de 30 casos, tabela e FAQ). 17 correções de segurança e texto: "1.000" lido como 1 mg, desenho da seringa diferente do resultado, dose pequena com mensagem de "não cabe", "puxe até a 10,4", legenda 0,10 mL para 0,104, "mesma régua", campo de volume contra o FAQ; pendente de decisão: "UI" no título e a lista de peptídeos. |
| 21 | `/ferramentas/calculadora-calorias-jiu-jitsu` | 2476 | 36 | 10/12/2026 | Contas certas (33 casos na tela e todas as tabelas; METs 5,3/10,3/1,3 conferidos no Compêndio 2024, iguais aos de 2011). 10 correções: partes que não somavam o total (305 + 310 contra 620), "no máximo 0,9 kg" arredondado para cima, minutos decimais, "1 rolas", "— de rola", "ritmo de luta" no lugar de "ritmo moderado", aria-live no bloco inteiro. |
| 22 | `/ferramentas/relacao-cintura-altura` | 2288 | 19 | 10/12/2026 | Contas certas (mais de 40 casos, os cortes 0,40/0,50/0,60 e as 27 células da tabela; cortes da NICE). 11 correções: "0 cm acima/abaixo" com altura em metros, metade arredondada para cima (87,7 para 175,3), "0x50" e "1e2" aceitos, "passou da metade" com a cintura exatamente na metade, FAQ "acima de 0,5", "previsão" no fechamento, resultado atrás do cabeçalho; teste novo. |
| 23 | `/ferramentas/calculadora-de-proteina` | 2135 | 4 | 11/12/2026 | Contas certas (mais de 60 casos, as 36 células da tabela, o dia de exemplo e o FAQ; Morton 2018 conferido). 10 correções: texto pós-resultado contra a fonte e com cara de orientação de dieta, ovo 6,5 g no artigo contra 7 g na calculadora, "Referência eficaz", aviso acima de 120 kg, dia de exemplo como cardápio, FAQ dos rins sem fonte (Devries 2018), aria-live, copiar com texto cru. |
| 24 | `/ferramentas/calculadora-calorias-crossfit` | 2098 | 21 | 11/12/2026 | Contas certas (12 casos refeitos à mão e mais de 80 na tela; tabelas e FAQ). 13 correções: "no máximo" arredondado para cima, "0,0 kg", minutos decimais, "— de força", partes somando 61 em aula de 60, força 5,0 descrita como "vigorosa" (é a 02052), remo "moderado" com o MET do vigoroso, corrida sem fonte, aria-live; pendente de decisão: WOD 8,0 (2011) ou 7,5 (2024), força 5,0 ou 6,0, Tabata. |
| 25 | `/ferramentas/calculadora-calorias-hyrox` | 2059 | 34 | 12/12/2026 | Contas certas (13 casos à mão e mais de 40 na tela; tabelas e FAQ; METs 6,8/8,5/8,0 conferidos no Compêndio 2011; equação de corrida do ACSM). 9 correções: remo 8,5 descrito como "moderado" (é o vigoroso, 150 W), estações que não somavam o número de cima (791 contra 795), "1h", "4h" e o tempo oficial "1:25:30" recusados, piso de 8 km/h escondido, "antes de tudo uma prova de corrida" quando a corrida era metade do gasto, mensagem própria quando a corrida passa do tempo final, aria-live, FAQ sem fonte; pendente de decisão: pace mais lento que 7:30 e tempo mínimo das estações. |
| 26 | `/ferramentas/calculadora-calorias-muay-thai` | 2018 | 33 | 12/12/2026 | Contas certas (19 casos à mão e mais de 30 na tela; as duas tabelas e o FAQ; METs 5,3/10,3/1,3 conferidos no Compêndio 2011 e 2024). 11 correções: partes sem o descanso (190 + 265 contra 460), "0,0 kg", minutos decimais, "ritmo de luta" (é "ritmo moderado"), boxe 5,8 atribuído a 2011 (é 2024), "passa de 595" (dá 594), "o dobro de rounds", 8,6 METs da corrida sem a equação do ACSM, "round a mais" que não cabe ou que reduz o gasto, FAQ que se contradizia, aria-live. |
| 27 | `/ferramentas/calculadora-calorias-boxe` | 1881 | 23 | 13/12/2026 | Contas certas (25 casos à mão e mais de 40 na tela; as três tabelas e o FAQ; METs 5,8/7,8/7,0/8,5/10,8 conferidos no Compêndio 2024). 15 correções: partes que não somavam o total (375 + 18 contra 390), "— de descanso", "1.000 kcal" na tela com o cartão de "quanto falta", número do relógio arredondado (803 → 805), "15% acima" contra "dentro de 15%", "no máximo 0,6 kg" (é 0,59), sombra 5,5 atribuída ao Compêndio 2024 (não existe o código; é o saco de 2011), "o Compêndio mediu com as pausas" sem fonte, rola "um pouco acima" (é um terço), 53 → 52 min, minutos e contagem decimais, "1 socos", aria-live; pendente de decisão: o valor da sombra. |
| 28 | `/ferramentas/calculadora-calorias-artes-marciais` | 1346 | 11 | 13/12/2026 | Contas certas (22 casos à mão e 30 na tela; tabelas e FAQ). 13 correções: partes que não somavam o total (63 + 355 contra 420), "0 na técnica", "— de luta" no WhatsApp e no compartilhar, "no luta" no taekwondo, "mma" minúsculo, "ritmo de luta" (é ritmo moderado), "o Compêndio não ranqueia os estilos" (o de 2024 tem judô, taekwondo e kickboxing), kung fu, tai chi e wrestling "sem valor" (têm), gordura pelo gasto bruto (188 g → 158 g, líquido), minutos decimais, "entre X a Y", aria-live; pendente de decisão: usar os valores próprios de 2024. |
| 29 | `/ferramentas/meu-shape-12-semanas` | 931 | 11 | 14/12/2026 | Contas certas para adultos comuns (8 casos à mão e 17 na tela; Hall 2011, Forbes, Aragon, Nedeltcheva, Racette e os ensaios de medicação conferidos). 20 correções; a mais séria: sem piso de IMC, uma mulher de 49 kg e 1,60 m era projetada a 42,5 kg (IMC 16,6) e a recomposição oferecida a quem tem IMC 17,8 projetava perda; agora nunca abaixo de IMC 18,5. Também: passos fantasmas no "como está" (10 a 15 mil), "+-12 treinos" no choque de realidade, "−0,0 kg", diferenças que não batiam com os números da tela, Seynnes citado ao contrário, FAQ de 10 kg sem fonte, proteína sem validação, teto de músculo arredondado para cima e em 3 meses, "treine mais" para quem precisa de recuperação, aria-live; pendente de decisão: consistência que mexe também na comida. |
| 30 | `/ferramentas/calculadora-cafeina` | 882 | 4 | 14/12/2026 | Contas certas (17 casos à mão e 30 na tela; limites EFSA 2015, ISSN 2021 e Gardiner 2023 conferidos; teor das bebidas da EFSA). 15 correções: "1.000" mg lido como 1, status contra o limite sem arredondar ("acima em 0 mg"), "qualquer café a mais passa" falso, aviso de 200 mg pela conta e não pela tela, suplemento acima de 200 mg sem aviso de dose única, "mate" sem fonte, texto com tom de prescrição de suplemento, pré-treino para gestante, "maioria dos órgãos de saúde", resultado atrás do cabeçalho, botões pequenos, aria-live; teste novo (scripts/cafeina-test.ts). |
| 31 | `/ferramentas/calculadora-1rm` | 830 | 7 | 15/12/2026 | Contas certas (11 casos à mão e mais de 30 na tela; Epley e Brzycki conferidos; tabelas e FAQ). 13 correções: montagem de anilhas limitada a 8 por lado em vez de 8 por tamanho (297,5 kg sem anilha de 25 "não montava"), "Cada lado:" vazio quando o alvo é a barra, "1.000" lido como 1 kg, carga-alvo "0 kg", conta de Epley errada na tela com 1 repetição, faixa de 10 repetições atribuída à concordância das fórmulas (é recomendação de Brzycki), "média não é melhor" sem fonte, nota do terra (LeSuer), texto de máquina em "Não importa", erros sem os limites, aria-live, teste de schema desatualizado. |
| 32 | `/ferramentas/calculadora-macros` | 697 | 2 | 15/12/2026 | Contas certas (11 casos à mão e 33 na tela; 4/4/9, faixas do IOM 2005 e Morton 2018 conferidos). 15 correções: % somando 101, kcal de cada macro sem bater com os gramas (73 g = 657, não 660), "passa em 0 kcal", aviso "fora da faixa" com 45% na tela, peso do déficit lido como 72 mil, divisão por refeição com gramas sem arredondar, aviso de carboidrato abaixo de 130 g (IOM), rótulos de proteína e gordura sem fonte, textos do WhatsApp e do cardápio que soavam como o Montinho revisando dieta, "profissional habilitado" → nutricionista, aria-live, teste de schema desatualizado; pendente de decisão: piso de 800 kcal sem fonte e a trilha "O caminho da dieta". |
| 33 | `/ferramentas/calculadora-superavit-calorico` | 692 | 5 | 16/12/2026 | Contas certas (8 casos à mão e 20 na tela; Mifflin-St Jeor, fatores de atividade e Iraki 2019 conferidos; tabela e FAQ). 14 correções: gasto + superávit ≠ meta na tela (2.250 + 340 = 2.580, em 25% das contas), "próximo passo" com meta diferente do cartão, método sempre mostrando 10%, kcal levadas para os macros sem arredondar, "Sua meta está definida… caminho da dieta", "Montinho FitChef monta um cardápio", WhatsApp pedindo ajuste de comida, "é só gordura", lean bulk 5–15% contra a faixa de 5–10%, proteína sem fonte, mensagem de idade, aria-live; teste novo (scripts/superavit-test.ts); pendente de decisão: alerta para meta muito baixa ou combinação implausível de peso e altura. |
| 34 | `/ferramentas/meta-de-peso` | 630 | 6 | 16/12/2026 | Contas certas (8 casos à mão e 24 na tela; 0,5–1% por semana composto, teto de 25%; as duas tabelas e o FAQ). 15 correções; a mais séria: sem altura, metas que terminavam em 20, 38 ou 42 kg recebiam "caberia em N semanas" sem aviso; agora entra o aviso de IMC 18,5 e a meta vai só até 25% do peso. Também: prazo sugerido acima do teto e das 52 semanas, "Mais de dois anos" com limite de um ano, data padrão inútil na segunda quinzena de dezembro, "com folga" no limite, "vai até 1,8" e 1,8 "apertado", data passada, "Os 1,0 kg", textos de setembro/outubro/dezembro, conta falsa do plano de 2% abandonado, cartão "por semana" no teto, horário de verão, aria-live; pendente de decisão: campo opcional de altura e as fontes da faixa de 0,5–1% e das 7.700 kcal. |
| 35 | `/ferramentas/composicao-corporal` | 507 | 0 | 17/12/2026 | Contas certas (5 casos à mão e mais de 20 na tela; massa magra ÷ (1 − alvo) e a regra de um quarto conferidas). 9 correções: partes que não somavam o peso na tela, 45,15 mostrado como 45,1, "perder 0,0 kg" com alvo colado, alvo de 5%/12% rotulado "abaixo do essencial", ajuda e caixa com motivos diferentes, "80.500" lido como 80 mil, "quase 5,7" (era 5,74), WhatsApp "foi estou", aria-live. Pendente: faixas de leitura e regra de um quarto sem fonte citada (proposta ao Montinho). |
| 36 | `/ferramentas/calculadora-tempo-hyrox` | 490 | 11 | 17/12/2026 | Contas certas (5 casos à mão e mais de 25 na tela; formato oficial do HYROX conferido). 9 correções: pace da meta arredondado para o lado errado (1h15 pedia 3:43 e terminava em 1:15:03), meta com pace de caminhada, "5,5" lido como 5:05 sem aviso, faixa de 4:33 da Roxzone faltando, % somando 99, meta impossível sem dizer quanto passa, "1h" recusado, resultado abaixo da dobra no celular, aria-live. Pendente: conferir os números da Roxzone na fonte (site bloqueado aqui). |
| 37 | `/ferramentas/calculadora-descanso-entre-series` | 278 | 2 | 18/12/2026 | Regras conferidas (9 casos do fisiologista e mais de 15 na tela, todos iguais ao motor; Singer 2024 e Grgic 2017/2018 conferidos). 12 correções: faixa de resistência acima do teto (2:00–2:30), "Muito difícil" com RIR diferente nos dois modos, "Composto pesado" do modo rápido era o muito exigente, explicação com o nome do exercício depois de trocar a categoria, isolador de força dizendo "mais curto" para 2:00, bipe mudo no iPhone e contexto de áudio acumulando, +30s sem teto rodando, "1 séries" e "1 minutos", frase da frequência cardíaca sem fonte, "descansar mais não atrapalha" (era "sem diferença clara"), resultado abaixo da dobra no celular, aria-live. Pendente: potência, resistência perto da falha e iniciante acima do ACSM 2009; regra do RIR sem fonte. |
| 38 | `/ferramentas/teste-mobilidade` | 278 | 1 | 18/12/2026 | Classificação conferida (8 casos da fisioterapeuta e 6 do QA; cortes de 10 e 12 cm no limite certo). 16 correções: protocolo com 5 exercícios no pré-treino (teto 4), tudo "não consigo avaliar" lido como mobilidade boa, reteste comparando o lado melhor, troca de régua mantendo o número, respostas de testes descartados contando no mapa, medida negativa ou de 999 cm aceita, comparação que nunca aparecia, botão que não fazia nada, bloqueio dizendo "quase nunca é sério" a quem marcou dormência ou trauma, FAQ com causa, "principal sinal" e teste em pé, "dois ou três exercícios", lista de regiões, rótulo de lado, anúncio para leitor de tela, teste de schema velho. Pendente: posição ajoelhada x cortes do teste em pé, regra de assimetria, dose semanal abaixo de Ingram. |
| 39 | `/ferramentas/ciclo-de-carboidratos` | 254 | 4 | 19/12/2026 | Contas certas na maioria (9 casos da nutricionista, 8 do QA; 4P+4C+9G e totais conferidos). 1 erro de conta corrigido: com os dois limites de gordura ativos, a média semanal de carboidrato subia (80 kg em déficit: 259 g em vez de 250; 120 kg: 529 em vez de 514). Mais 11 correções: faixa do dia abaixo de 130 g, "dias de maior demanda receberam mais" com os sete dias iguais, estimativa fora de 1.200–5.000 sem explicação, "2.000" kcal recusado, idade e altura sem limite, 30 g/dia com treino sem aviso, compartilhar sem números, "entre 20% e 35%" exato, estado salvo malformado, aria-live, "3 g/kg". Pendente: dias de corrida longa abaixo das diretrizes de carboidrato. |
| 40 | `/ferramentas/calculadora-deficit-calorico` | 211 | 0 | 19/12/2026 | Contas certas (9 casos da nutricionista e 6 do QA, Mifflin 1990 conferido). 10 correções: "gasto − corte = meta" não fechava na tela (2.540 − 250 = 2.280), conta da metodologia fixa em 20%, macros recebendo outra ponta e número sem arredondar, sem aviso de IMC abaixo de 18,5, "caminho da dieta" e "meta definida" no próximo passo, mensagens de peso e idade sem a faixa, "equação mais usada" e "ritmo escolhido" sem fonte, aria-live. Pendente: piso absoluto de calorias, critério do aviso abaixo da TMB, fonte dos fatores e das faixas de déficit, trilha "O caminho da dieta" e FitChef. |
| 41 | `/ferramentas/calculadora-imc` | 182 | 0 | 20/12/2026 | Contas certas (7 casos à mão e mais de 20 na tela; faixas da OMS conferidas em todos os limites). 13 correções: faixa de "peso normal" desencontrada da classificação (99,76 kg com 2 m era normal e a faixa parava em 99,6), cabeçalho cobrindo o resultado no celular, IMC 208 e 5,7 aceitos sem aviso, "0x46" e "1e2" lidos como número, 13,75 arredondado para 13,7, aviso de idade sem "a partir de 20 anos", frases sem fonte (século 19, "alguns serviços", gordura da barriga), NICE fora das fontes, CTA "plano" sem "de treino", erro que não sumia ao editar, aria-live. Teste novo: scripts/imc-test.ts. Pendente: classificar pelo IMC arredondado (18,498 → 18,5 → normal). |
| 42 | `/ferramentas/calculadora-tmb-tdee` | 179 | 2 | 20/12/2026 | Contas certas (8 casos da nutricionista e 7 do QA, Mifflin 1990 conferido). 10 correções: "TMB × fator" da tela não fechando com o gasto (39% das combinações) agora com nota, "passa de 800 kcal" falso para muita gente, trabalho sentado como "moderadamente ativo", "metade e metade" (264 e 234), "isso significa comer", menor de 14 com "informe sua idade", mensagens sem a faixa, resultado abaixo da dobra no celular, aria-live, teste de schema velho. Pendente: fonte dos fatores de atividade e da Katch-McArdle, trilha "O caminho da dieta" e FitChef. |
| 43 | `/ferramentas/calculadora-volume-treino` | 153 | 0 | 21/12/2026 | Contas certas: 6 casos do fisiologista e 8 do QA, recontados à mão (diretas, 0,5 por indireta, aquecimento fora, limites 4/5, 9/10, 14/15 e 19/20). 9 correções: "3,5" e "2,5" séries viravam 35 e 25 (agora 3 e 2, com teto de 99); treino salvo corrompido derrubava a calculadora a cada visita; valor fracionado caía no buraco entre faixas (9,5 virava "muito baixo"); dois blocos no mesmo dia contavam 2 sessões; séries de modelo podiam trocar de exercício; aria-live na área toda; card só com indiretas mostrava "muito baixo"; FAQ falava em "faixas por nível" que não existem; cortes de 15 e 20 apresentados como literatura (agora: convenção da ferramenta) e Pelland 2026 citado para o 0,5. Teste de schema desatualizado corrigido. Glúteo como direto no leg press e no stiff: proposta. |
| 44 | `/ferramentas/monte-seu-cardapio` | 126 | 6 | 21/12/2026 | Contas certas: 8 configurações do QA (totais = soma dos itens, ao grama) e 6 cardápios da nutricionista conferidos na TACO (1 a 2%). 10 correções: alimento salvo que a restrição nova proíbe esvaziava refeições (vegetariano sem lactose e ovo com whey marcado: 283 kcal no dia); lista de compras em peso cozido sem aviso e bebida em "un" (14 copos viravam 14 caixas, agora 2,5 L); formulário aceitava 8.000 kcal e o motor só chega a 5.000; quadro de troca dizia 5% e a página 8%; "tudo da TACO" quando tilápia, macarrão e outros não estão nela; aveia liberada para quem evita glúten; aria-live no cardápio inteiro; botões −/+ de 36 px no celular; "Por que montei seu cardápio" e "prefiro não gerar" em primeira pessoa; o ajuste de comida no CTA (agora "com o nutricionista; o treino é comigo"). Ritmo de 0,5% a 1% por semana ganhou fonte (Helms 2014) e a conta 0,45 kg. Propostas: proteína por peso ajustado em peso alto, nome "com o Montinho" e "FitChef". |
| 45 | `/ferramentas/calculadora-percentual-de-gordura` | 97 | 2 | 22/12/2026 | Contas certas: 17 casos refeitos à mão pelo avaliador (Marinha em cm, Jackson e Pollock 3 e 7 dobras, Siri) batem com o motor a menos de 0,02 ponto; 9 casos do QA na tela. 11 correções: número mostrado e faixa desencontrados no limite (20,04% aparecia "20,0" e "acima da faixa"); gordura + massa magra somando 0,1 kg a mais que o peso; soma de 7 dobras acima do vértice da equação dava MENOS gordura (homem, 80 anos: soma 560 = 36,3%); peso "abc" ignorado sem aviso; "1e2" e "0x10" aceitos como número; cintura menor que o pescoço com mensagem genérica; erro velho ao trocar de sexo; resultado escondido sob o cabeçalho no celular; aria-live na área toda; "até 5%" quando o motor usa "abaixo de"; afirmações sem fonte ("erro de 3 a 4 pontos", "dobras mais precisas", "exige controle contínuo", "traz ganho de saúde"). Siri entrou nas referências. Teste novo: scripts/percentual-gordura-test.ts. Faixas sem fonte: proposta (a mesma da composição, de 17/12). |
| 46 | `/ferramentas/previsor-sao-silvestre` | 95 | 0 | 22/12/2026 | Contas certas: 6 casos do fisiologista e 17 do QA (Riegel com expoente 1,06 e margem de 2% a 6%) iguais à tela, ao segundo. 10 correções: "25,5" lido como 25:05 (agora 25:30); previsão acima das 3 h do limite sem aviso; 5 km em 12:30 (mais rápido que o recorde) aceito; "faltam 1 semanas"; cenários de melhora de 3% e 6% a 9 dias da prova (agora só "manter" com menos de 3 semanas); "nos meia maratona"; erro velho ao trocar de distância; resultado sem rolar até a vista e sem aria-live; fonte do tempo limite apontando o regulamento de 2025; afirmações sem fonte ("pelotão geral entre 1h10 e 2h", "três meses bastam", "acerta melhor entre 5 km e a meia", agora "Riegel a validou de 3,5 a 230 minutos"). Testes novos em scripts/sao-silvestre-test.ts. |
| 47 | `/ferramentas/teste-de-cooper` | 95 | 0 | 23/12/2026 | Contas certas: 12 casos do fisiologista e 11 do QA (Cooper 1968, (d − 504,9) ÷ 44,73; limites da tabela 2.399/2.400 e 2.800/2.801) iguais à tela. 10 correções: resultado escondido sob o cabeçalho no celular; "1e3" aceito como 1.000 m; "2 400", "2400m" e "2.400,0" recusados; 5.000 m aceito (acima do recorde mundial; teto agora 4.800 m); classe do evento calculada sem arredondar; erro velho na tela ao corrigir o campo; aria-live na área toda; "faltam cerca de 1 metros"; "chegar a média" sem crase; "a mais usada em avaliações físicas" sem fonte. Teste novo: scripts/cooper-test.ts. |
| 48 | `/ferramentas/simulador-fim-de-semana` | 62 | 0 | 23/12/2026 | Contas certas: 7 cenários da nutricionista e 6 do QA (saldo da semana, parte construída e consumida, % preservado, faixa de ±5%) iguais à tela. 8 correções: a projeção de 4, 8 e 12 semanas ignorava o movimento do fim de semana ("+4 mil passos" mudava o saldo, mas não o peso); bebida no sábado apagava a comida descrita para o dia; exemplo da página dizia 72% para um caso que dá 84%; "uns 4 dias de déficit" aplicado ao total, e não à diferença; "Flexível e planejado" prometia manter a sobremesa; o CTA dizia que a semana "cria resultado" mesmo sem déficit e falava em "ter resultado"; aria-live na área toda; "2e0" lido como 20. Testes novos em scripts/fim-de-semana-test.ts. |
| 49 | `/ferramentas/comparador-whey-protein` | 53 | 0 | 24/12/2026 | Contas certas: 8 comparações da nutricionista e 10 do QA (proteína no pote, custo por 25 g e por kg, potes inteiros, preço de empate) iguais à tela. O preço de empate arredonda para baixo de propósito (é o máximo que ainda empata). 11 correções: no empate exato uma linha levava "✓ mais econômico"; o seletor dava o selo "Mais econômico" e contava "13 produtos com preço conferido" com preços vencidos; preço ilegível ("abc", "1,299.00") sem aviso; porção maior que o pote aceita; 59,6% aparecia "60%" ao lado do aviso de menos de 60%; "outro (g)" fora de 5 a 300 falhava calado; trocar para "Digitar o rótulo" apagava o produto (agora o rótulo vem preenchido); aria-live na tabela toda; marca no exemplo da busca; "a norma permite arredondar" sem nomear a norma; frase sem fonte sobre "100%". Pendente de decisão: os preços do catálogo são de outubro. |
| 50 | `/ferramentas/substituidor-de-exercicios` | 43 | 0 | 24/12/2026 | Músculos e padrões certos nos 12 exercícios do fisiologista e nos 10 do QA; sem id inexistente, duplicata ou par sem músculo principal em comum (151 exercícios). 10 correções: o motivo quase não mudava a lista ("mais simples" devolvia barra fixa para a puxada; "mais avançado" devolvia máquina para o supino); "sinto desconforto" devolvia puxada por trás da nuca e remada alta (agora saem e levam aviso de ombro nos outros motivos); etiqueta "Mesmo padrão" em movimento só parecido; "mais estável e guiado" em exercício livre; "variação do mesmo exercício" para terra no lugar do stiff; busca não achava "leg-press" nem "legpress"; nome digitado sem tocar na sugestão não dava resultado; resultado fora da tela no celular; aria-live no bloco inteiro; texto de compartilhar com "Não tem X?" para qualquer motivo. |
| 51 | `/ferramentas/comparador-de-exercicios` | 40 | 0 | 25/12/2026 | Músculos e movimentos certos nos 11 pares do fisiologista e nos 8 do QA; sem contradição entre A × B e B × A em 30 exercícios. 14 correções: o link compartilhado perdia o par de exercícios; aviso de dor disparava com "puxada dorsal" e "dormir" e não disparava com "doendo" e "machuquei"; digitar no segundo campo apagava o aviso do primeiro; pergunta com dor virava comparação; "usa peso livre" na barra fixa; "a polia guia o caminho"; "tronco apoiado" na remada curvada; "apoio externo" na elevação lateral; "não ensina o mesmo movimento" em variação próxima; "levantar mais no barra fixa"; "trocar o pino" em aparelho de anilha; "parecidos podem coexistir" quando a etiqueta diz que não são substitutos; pergunta com hífen, × ou três opções; aria-live no resultado inteiro e resultado fora da tela no celular. |
| 52 | `/ferramentas/academias-com-diaria-e-aula-experimental-alphaville` | 37 | 0 | 25/12/2026 | Sem conta para refazer. Dados íntegros (10 ofertas, todas com fonte e data; 6 guias existem; contador igual à lista nos 4 filtros). Os sites oficiais das academias estão bloqueados neste ambiente: nenhum dado foi reconferido na fonte. 7 correções de texto: "confirmadas até 18 de novembro" incluía a BlackSheep, de 13/11 (a data agora sai das diárias); contador "ofertas confirmadas" virou "ofertas com fonte e data de conferência"; aviso de horário de feriado e fim de ano; BlackSheep como "a rede publica; confirme na unidade"; "em geral não precisa agendar", "o plano quase sempre sai mais em conta" e "leve documento" sem fonte; "esta lista não mostra preço" ao lado do "Grátis" da Arena 18; lista de visitas que quebraria com 0 ou 3 itens. Teste novo: falha se uma conferência passar de 90 dias. |
| 53 | `/ferramentas/potencial-natural` | 28 | 3 | 26/12/2026 | Contas certas (21 casos do avaliador e 20 do QA, todos iguais à tela; coeficiente 6,3 e os números de Kouri conferidos no PubMed). 16 correções: citação feminina com os autores errados (é Blue et al.; o percentil 23,9 é de Harty et al.) e frase "20 a 22" sem respaldo, FAQ invertido ("favorece quem é mais baixo"), "0,0 kg" e "0 meses", prazo de 6 anos e 8 meses, FFMI 117 com elogio, nota de 1995 para mulher, "dois anos de treino", "2,1 m". Pendente de decisão: referência feminina 22, taxa sobre o peso total, link da fonte das taxas |
| 54 | `/ferramentas/mata-a-vontade` | 20 | 0 | 26/12/2026 | Contas certas (29 receitas somadas à mão pela nutricionista e as 40 pelo revisor: nenhuma acima de 10%). 19 correções: 2 receitas "sem whey" com whey, chips Lactose e Vegano que zeravam tudo, troca com o alérgeno restrito, títulos dos cartões contra os números, "original" de paçoca e doce de leite, equipamento desmarcado, "mousse de chocolate" virando chocolate, "é na chocolate", chocolate sem gramatura, iogurte nomeado como proteico. Pendente de decisão: vídeo antes do match, whey desmarcado por padrão, fator da tapioca, receitas sem lactose |
| 55 | `/ferramentas/beliscometro` | 11 | 0 | 27/12/2026 | Contas certas (29 alimentos refeitos à mão pela nutricionista, 26 valores conferidos contra a base TACO pelo revisor, nenhum acima de 10%; capítulo da balança conferido em 6 cenários). 22 correções: rótulos "1 pedaço(s)" e número solto, item com 0 g chegando ao resultado, "Antes 760 · Depois 680 · Diferença −75", opção que dava "−0", semana diferente de dia × 7, toque duplo que respondia a pergunta 6, perfil "automático" para quem respondeu "Não", "desses fim de semana", "0,0 kg", cartão cortado, "12.5 ml". Pendente de decisão: refrigerante e suco pela TACO, peso da fatia de pizza, CTA "reduzir sem cortar nada", botão do WhatsApp sobre a ferramenta no celular |
| 56 | `/ferramentas/calculadora-preco-personal-trainer-alphaville` | 11 | 0 | 27/12/2026 | Contas certas nas 100 combinações (local × formato × frequência), refeitas à mão e iguais à tela. 9 correções de texto: aviso do "teto do online" em resultado presencial, "13, arredondado para 13", linha de arredondamento que nunca agia, "em Centro de Barueri", piso chamado de "faixa", "entre R$ 50 a R$ 300", resultado atrás do cabeçalho no celular. Pendente de decisão (preço): a referência do Personal por Perto hoje mostra avulsa de R$ 40 a 250 em Barueri e Santana (a página cita R$ 90 a 220) e faixa própria para Tamboré e Aldeia |
| 57 | `/ferramentas/massa-magra-glp1` | 1 | 0 | 28/12/2026 | Conta central certa. 16 correções: 2 links de estudo errados (e um autor), "ninguém orientou treino nem dieta" (falso), 5% a 15% apresentado como número da literatura, "mais 0 g de proteína", perda abaixo de 1 kg, soma que não fechava por 0,1 kg, evento gravado no primeiro dígito, aviso de privacidade que contradizia a mensagem do WhatsApp. Pendente de decisão: a faixa de 5% a 15%, os cortes de proteína, a base do peso e o título |
| 58 | `/ferramentas/calculadora-calorias-atividades` | 0 | 0 | 28/12/2026 | Contas certas (195 valores do fisiologista e 10 tabelas do QA iguais à tela). 9 correções: METs de 2011 creditados ao Compêndio de 2024, polichinelo interpolado sem aviso, tempo para 1 kg só em gasto bruto, minuto decimal, empate com posições diferentes, links de 18 px no celular. Pendente de decisão: trocar spinning, CrossFit e zumba para os valores de 2024 |
| 59 | `/ferramentas/calculadora-calorias-zumba` | 0 | 0 | 29/12/2026 | Contas certas (17 casos do fisiologista e 13 do QA iguais à tela). 13 correções: minutos que somavam 46 numa aula de 45, "0,0 kg/mês", "0 semanas", "o gasto cai pouco" (cai 31%), "as fontes de 2024 se contradizem" (falso), "valores medidos", zumba em casa igual à aula, evento sempre com os padrões, oferta de alimentação no artigo. Pendente de decisão: METs de 2024 (4,8 e 8,0) |
| 60 | `/ferramentas/calculadora-peso-classic-physique` | 0 | 0 | 29/12/2026 | Tabela certa nas 17 faixas (lista independente do avaliador; o site da IFBB Pro não abre daqui, lido pela busca). 14 correções: "Com 1,8 m, Ramon", mesma altura com limites diferentes em cm e em pés, "5,9" pés aceito em silêncio, resultado velho na tela, kg virando lb sem converter, WhatsApp de compartilhar indo para o Montinho. Pendente de decisão: opção amador (NPC) |
| 61 | `/ferramentas/zonas-de-frequencia-cardiaca` | 0 | 0 | 30/12/2026 | Contas certas (50 casos do fisiologista e 8.372 combinações do revisor). 13 correções de texto e tela: cortes creditados ao ACSM (não são dele), "a antiga foi abandonada" (ainda é a mais usada), 4 × 4 na zona errada, Karvonen fora do texto compartilhado, faixa moderada dos 150 minutos agora mostrada. Pendente de decisão: cortes no modo Karvonen |
| 62 | `/ferramentas/calculadora-calorias-bebidas` (criada em 09/12, entrou na fila em 30/12) | - | - | 30/12/2026 | Contas certas (12 bebidas e 17 casos da nutricionista, iguais à tela). 15 correções: "outra bebida" dava 97 kcal para uma cerveja de 142 sem avisar, 70 g de álcool chamados de "noite comum", dose-padrão e "não existe nível seguro" incluídos, 0 kcal virava 5 minutos. Pendente de decisão: vinho e cachaça |

## Registro

Uma entrada por dia: o que foi conferido, contas refeitas (com a fonte da
fórmula), erros achados e corrigidos, e o que ficou pendente de decisão do Montinho.

### 02/01/2027 — Escada e Substituição de Alimentos (segunda volta)

Especialistas: fisiologista e nutricionista (sem ver o código, com a página no ar e a fonte), QA e revisor de código em cópia local. METs lidos em pacompendium.com (páginas de 2024 e o guia oficial 1993–2024). A TACO oficial (nepa.unicamp.br) não abre neste ambiente: o nutricionista conferiu contra uma transcrição da 4ª edição, e a planilha oficial está em `data/alimentos/bruto/`.

**Escada** (`lib/escada.ts`, teste `scripts/escada-test.ts`, bloco 8).

| Caso | Esperado (à mão) | Tela |
|---|---|---|
| 70 kg, 2 andares × 4, dia a dia, desce a pé | 20,09 kcal, 4 min | 20 kcal, 4 minutos |
| Idem, mês líquido 5× por semana | 329 | 329 |
| 70 kg, 10 × 1, dia a dia, elevador | 16,54 | 17 |
| 70 kg, 5 × 10, treino, desce a pé | 137,8, 18,3 min | 140, 18 minutos |
| 90 kg, 5 × 10, treino, desce a pé | 177,2 | 175 (tabela) |
| 1 andar, 70 kg | 1,65 e 1,90 | 1,7 e 1,9 |
| 30 min de treino, 70 kg | 341,8 | 340 |

METs: 17133 = 4,5, 17134 = 9,3, 17070 = 3,5, 02065 = 9,3 (2024), todos iguais aos da página. Corrigido: espaço em "treino e 12 descendo" (o JSX comia a quebra de linha); o FAQ dizia que o simulador gasta "um pouco mais" num lugar e "menos" em outro, e os dois têm o mesmo MET desde 28/11; "até 1.000 g" entre 0,995 e 1 kg; sem peso e com andares, a tela não dizia o que faltava; "1800 andares" no compartilhar; duas referências com a mesma chave (erro no console); "pouco menos que subir" na descida (são 3,5 contra 4,5); comentários do código ainda em 2011; "Revisado em" com a data de hoje.

Ficou como está, para decisão do Montinho: a corrida a 8 km/h no FAQ sai da equação da ACSM (316,8 → "315"); pelo Compêndio 2024 (12030, 8,5 METs) seria 312 → "310". É escolha de referência, não erro. O Compêndio 2024 tem um código próprio para subir e descer sem parar (17138, 7,5 METs); a página pondera 9,3 e 3,5 pelo tempo (cerca de 6,1). Também sem mexer: "1,7" e "1,9" por andar com uma casa (a razão dá 12%, o texto diz 15%); dia bruto ao lado de mês líquido no compartilhar; o resultado fica abaixo da dobra no celular.

**Substituição de Alimentos** (`lib/alimentos/equivalencia.ts`, `components/alimentos/TrocaCerta.tsx`, teste `scripts/equivalencia-test.ts`, bloco de 02/01/2027).

| Troca | Esperado (à mão) | Tela |
|---|---|---|
| 100 g arroz → batata-doce (carboidrato) | 152,3 → 150 g, 115 kcal | 150 g, 115 kcal |
| 100 g arroz → pão francês | 47,85 → 48 g, 144 kcal | 48 g, 144 kcal |
| 100 g frango → ovo cozido (proteína) | 241 → 240 g, 350 kcal | 240 g, 350 kcal |
| 100 g frango → whey | 41,8 → 42 g | 42 g |
| 140 g feijão carioca → lentilha | 116,7 → 120 g | 120 g |
| 8 g azeite → manteiga (calorias) | 9,74 → 9,5 g | 9,5 g |
| 45 g queijo minas → iogurte (proteína) | 192,8 → 190 g | 190 g |

Corrigido: o alimento nº 540 da TACO aparecia como "L" (a planilha oficial traz "L" no nome; a aba de ácidos graxos e a edição impressa dizem Feijoada), então buscar "feijoada" não achava nada; biscoito de polvilho, paçoca, pé de moleque, doce em pasta, cereal matinal, chips, café em pó, fermento, gelatina em pó, caldo em tablete e leite condensado caíam em grupo de troca (100 g de paçoca viravam 390 g de feijão); "almôndegas cruas", peixe "fresca" e farinha de trigo eram lidos como prontos; plural e concordância ("1 trocas", "Ver mais 1 opções", "1½ unidades", "1 g fornecem"); calorias e gramas de nutriente sem ponto de milhar ("1283 kcal"); apagar o campo deixava a conta de 1 g na tela; quando o teto barrava a troca, a frase dizia que o alimento "tem pouco desse nutriente" (castanha por calorias); "✓" no nutriente em tabela peso por peso, que não iguala nada; "8 g de azeite." sem verbo; e o aviso do nutricionista agora vale para quem segue plano alimentar, não só caso clínico.

Para decisão do Montinho: (1) medida caseira aceita até 15% de diferença e as calorias saem das gramas (tapioca 44 g "≈ 1 unidade" de 50 g: 153 kcal na tela, 174 na medida); proposta: 10%. (2) Iogurte natural abre em 100 g por proteína e já recusa (4,1 g < 5 g); proposta: abrir em 1 copo (150 g). (3) Medidas pouco naturais na lista impressa (banana "≈ 5 pedaços", atum "≈ 7½ colheres de sopa"). (4) "Goma de tapioca" usa a fécula seca da TACO; quem pesa a goma hidratada pesa a menos. (5) Leite de vaca não está na lista de leite e derivados. (6) Busca sem navegação por teclado (seta e Enter).

### 01/01/2027: pular corda e caminhada (2ª volta)

Especialistas: dois fisiologistas do exercício (só a página e o Compêndio), QA no navegador (computador e iPhone 13) e revisor de código (cerca de 900 mil combinações do motor). Nenhum erro de aritmética; os defeitos estavam na tela e na coerência entre textos.

| Ferramenta | Caso | Esperado | Mostrado |
|---|---|---|---|
| Corda | 70 kg, moderado, 15×60 s / 45 s, 3× | 233,5 kcal; 0,34 kg/mês | 235; 0,3 |
| Corda | 55 kg, rápido, 20×45 s / 15 s, 5× | 183,5 kcal; 0,46 kg/mês | 185; 0,5 |
| Corda | 70 kg, 10×30 s / 60 s, 1× | 0,04 kg/mês | 0,0 (agora "menos de 0,1") |
| Caminhada | 92,5 kg, 47 min, 6 km/h, 9% | 717,3 kcal | 715 |
| Caminhada | 10.000 passos, 70 kg, 6 km/h digitado | 511,3 kcal | 510 |
| Caminhada | 1 kg de gordura, 70 kg, moderado | 2.245 min líquidos (37 h 25 min) | 27 h 34 min brutos (corrigido) |
| Caminhada | 3,9 km/h (2,4 mph) | 2,8 METs | 3,0 (corrigido) |

**Corrigido (testes em `scripts/corda-test.ts` e `scripts/caminhada-test.ts`):**
- Corda: tempo em minutos e segundos ("2 minutos" para 90 s; 26 na tela contra 25,5 na tabela); "menos de 0,1 kg/mês"; "1 bloco" no WhatsApp; acima de 1 h pulando não projeta kg/mês; 1 bloco ignora o descanso e avisa; limite de 1.800 s dito na ajuda; 25 saltos em duas faixas.
- Corda, texto: "500 pulos todos os dias é um bom hábito" contradizia os dias alternados do artigo; "salto mais baixo e mais curto" não tinha fonte; explicado que o último bloco não tem descanso.
- Caminhada: cadência inteira (saía "127.00000000000001" e vazava do cartão no celular); 2 h exatas não disparam mais o aviso; modo passos sem km na frase e no compartilhar; passos e meta voltam como digitados; km aceita "42.195"; "1000 m" vira 1 km; tocar no ritmo limpa a velocidade digitada.
- Caminhada: "1 kg" pelo gasto líquido, como o kg por mês da mesma página e a calculadora de passos (aprovado em 04/12).
- Caminhada, texto: gasto não é proporcional ao ritmo; 85 e 115 passos/min não são do Tudor-Locke; "rua custa um pouco mais" e "segurar anula boa parte" sem fonte; OMS nas referências.
- As duas: campos com `aria-invalid`; evento de uso espera 4 s. Rótulo da referência da ACSM (`lib/polichinelo.ts`, usada em várias ferramentas) dizia Guidelines, mas o link abre o Compêndio.
- Artigos alinhados ao motor: `quanto-tempo-de-caminhada-por-dia`, `10-mil-passos-por-dia-emagrece`, `como-manter-treinos-durante-ferias`, `termogenicos-funcionam`, `pular-corda-emagrece` (corrida), `caminhada-na-esteira-inclinada` e `exercicio-que-mais-queima-calorias` (1 kg líquido).

**Espera decisão do Montinho:**
1. Corda lenta: 8,8 METs (2011) para 8,3 (2024). 10 min a 70 kg: 110 para 100 kcal.
2. Polichinelo: a caminhada moderada usada na comparação é 3,5 METs; a calculadora de caminhada usa 3,8. Muda também `caminhada-japonesa`, `polichinelo-emagrece` e `polichinelo-queima-quantas-calorias`.
3. Velocidade digitada na esteira: o Compêndio 2024 tem códigos próprios de esteira (17346 a 17361). Muda abaixo de 4,8 e acima de 6,4 km/h.
4. Passos: 100/min com 3,8 METs pode estar alto; um estudo citado no Tudor-Locke dá 3,2 METs (10 mil passos a 70 kg: 465 para cerca de 392 kcal).

### 25/12/2026: Comparador de Exercícios e Academias com Diária e Aula Experimental

Especialistas: QA no navegador (computador e iPhone 13), fisiologista do exercício (comparador) e checador de fatos (academias), sem ver o código, e revisor de código para cada uma. A verificação de robô da Vercel barrou o navegador automático no site no ar; os testes de tela rodaram numa cópia local.

**Comparador de Exercícios.** Compara músculos principais e secundários, padrão de movimento, estabilidade e técnica; não declara vencedor.

| Par | Esperado | Mostrado | Veredito |
|---|---|---|---|
| Agachamento livre × leg press | quadríceps e glúteos; o agachamento exige mais tronco e técnica | igual | certo |
| Stiff × mesa flexora | dobradiça de quadril × flexão de joelho; se complementam | igual | certo |
| Puxada × barra fixa | mesma puxada vertical; carga ajustável × peso do corpo | igual, mas "usa peso livre" na barra fixa (corrigido) | certo |
| Elevação lateral × desenvolvimento | isolado × composto | músculos certos; "dá mais apoio externo" na elevação (corrigido) | certo |
| Supino reto × inclinado | mesma empurrada; muda a ênfase | resposta certa; cartão dizia "sem diferença marcante" (texto ajustado) | com ressalva |
| Supino × rosca direta | sem relação | "funções diferentes" | certo |

**Academias com diária e aula experimental.** Lista de 10 ofertas com fonte e data; não há fórmula.

| Oferta | Conferida em | Situação hoje |
|---|---|---|
| NitroGym Tamboré, day use | 18/11 | não reconferida (site bloqueado aqui) |
| Ironberg Alphaville, aula avulsa | 18/11 | não reconferida; o Guia Fitness diz "Day Pass comprado no site", a página diz "na recepção" |
| BlackSheep, drop in | 13/11 | não reconferida; fonte é a tabela da rede, não da unidade |
| Arena 18, experimental com o Montinho | 18/11 | informação própria |
| Demais 6 (CrossFit Barueri, G13, BlackSheep, Tecfit, SIX, Fábrica Premium) | 13 a 18/11 | não reconferidas |

**Para o Montinho decidir:**
- Academias: reconferir as 10 ofertas nos sites oficiais (as datas têm 37 a 42 dias). Não dá para fazer daqui, porque os sites estão bloqueados pela rede deste ambiente.
- Academias: o Guia Fitness Alphaville, que é a fonte declarada, hoje traz dados que esta página não mostra ou mostra diferente: preços (NitroGym R$ 90, Ironberg R$ 120, BlackSheep R$ 75), passe diário da Smart Fit a partir de R$ 24,90, aulas experimentais grátis no CrossFit Barueri e na G13, e o site oficial da Scelta. Alinhar as duas páginas depende de conferir na fonte oficial.
- Comparador: a base de músculos não separa a parte de cima do peito, o braquial nem a lombar ("Costas" é um músculo só). Por isso a tabela de supino reto × inclinado e de rosca direta × martelo sai igual. Separar é mudança de cadastro.
- Comparador: o bloco final "Não se compare" traz "nunca crie expectativa em cima dessa previsão", mas esta ferramenta não dá previsão. Proposta: uma variante do texto sem essa frase.
- Comparador: frases sem fonte ("o músculo cresce no descanso", "leg press transfere pouco") e busca sem aviso quando não acha nada ("supno").

### 24/12/2026: Comparador de Whey e Substituidor de Exercícios

Especialistas: QA no navegador (computador e iPhone 13), nutricionista esportiva (whey) e fisiologista do exercício (substituidor), sem ver o código, e revisor de código para cada uma. Todos testaram o site no ar.

**Comparador de Whey.** Proteína no pote = pote ÷ porção × proteína; custo por grama = preço ÷ proteína no pote.

| Caso (preço/pote/porção/proteína) | Esperado | Mostrado |
|---|---|---|
| 120/900/30/24 x 220/900/30/27 | 720 g, 80%, R$ 4,17 x 810 g, 90%, R$ 6,79; +R$ 78,70; empata a R$ 135,00 | igual |
| 100/900/30/21 x 100/1.000/30/21 | R$ 3,97 x R$ 3,57; empata a R$ 90,00 | igual |
| 100/900/40/24 x 100/900/30/24 | 540 g, R$ 4,63 x 720 g, R$ 3,47 | igual |
| 129,90/900/32,5/21,5 x 89,90/907/31/24 | empata a R$ 76,22 (máximo que ainda empata) | igual |
| 120/900 x 60/450 (empate) | "Empate", sem selo | selo "✓ mais econômico" numa linha (corrigido) |
| 100/100/150/100 (porção maior que o pote) | recusar | aceitava (corrigido) |

**Substituidor.** Alternativas com o mesmo músculo principal e o mesmo padrão de movimento.

| Exercício | Esperado | Sugerido | Veredito |
|---|---|---|---|
| Supino reto com barra | halteres, máquina, flexão, inclinado | iguais + declinado | certo |
| Leg press | hack, Smith, agachamento | iguais + leg 45 e horizontal | certo |
| Mesa flexora | cadeira flexora, em pé, elástico, nordic | iguais | certo |
| Puxada, "mais simples" | sem barra fixa | trazia barra fixa (corrigido) |
| Puxada, "desconforto" | sem puxada por trás da nuca | trazia (corrigido) |
| Desenvolvimento | sem elevação frontal em "mais parecidos" | traz, com "Mesmo padrão" (etiqueta corrigida; a posição é proposta) |

**Para o Montinho decidir:**
- Whey: todos os preços da lista são de 08 a 14/10. A ferramenta, corretamente, não compara preço vencido; então quem escolhe dois produtos da lista não vê comparação. Falta uma rotina de conferência de preços (ou tirar a lista e deixar só "Digitar o rótulo").
- Whey: "A partir de" usa o menor preço de qualquer condição, inclusive cupom e assinatura, sem dizer qual. Proposta: mostrar a condição e deixar cupom e assinatura de fora.
- Whey: o limite de 60% para "blend ou hipercalórico" não tem fonte; proposta: dizer que é critério da ferramenta.
- Substituidor: cadastro de dificuldade. O búlgaro aparece como "mais simples" que o agachamento livre e o levantamento terra com a mesma dificuldade do stiff. Proposta: rever as notas de técnica desses exercícios.
- Substituidor: pares curados como "muito próxima" que mudam de bilateral para unilateral ou de padrão (extensora → spanish squat, remada curvada → unilateral, abdução → cabo); rosca martelo e remada alta sem ressalva de músculo; "Rosca 21" é método, não exercício; supino fechado sem "mais parecidos".
- Substituidor: a página de elevação pélvica lista o stiff como boa alternativa, e a do stiff diz que os dois "não se substituem".
- Substituidor: "Não tem esse aparelho" ainda sugere variações no mesmo tipo de aparelho (leg press → leg press 45), e a opção iniciante/avançado quase não muda a lista.

### 23/12/2026: Teste de Cooper e Simulador do Fim de Semana

Especialistas: QA no navegador (computador e iPhone 13), fisiologista do exercício (Cooper) e nutricionista esportiva (fim de semana), sem ver o código, e revisor de código para cada uma. Parte dos testes rodou numa cópia local idêntica, porque a verificação de robô da Vercel barrou o navegador automático algumas vezes.

**Teste de Cooper.** VO₂ máx = (d − 504,9) ÷ 44,73 (Cooper, JAMA 1968); classes da tabela do Topend Sports.

| Caso | Esperado | Mostrado |
|---|---|---|
| 1.600 m, homem 25 | 24,5, abaixo da média, 7:30/km | igual |
| 2.400 m, homem 25 | 42,4, acima da média | igual |
| 2.800 m, homem 25 | 51,3, acima da média (falta 1 m) | igual, mas "1 metros" (corrigido) |
| 2.801 m, homem 25 | 51,3, excelente | igual |
| 3.200 m, homem 45 | 60,3, excelente, 3:45/km | igual |
| "1e3" | recusar | 1.000 m, 11,1 (corrigido) |
| 5.000 m | recusar (acima do recorde) | 100,5 (corrigido: teto de 4.800 m) |

**Simulador do Fim de Semana.** Saldo = soma dos 7 dias; construído = 5 × (dia útil − manutenção); manutenção com faixa de ±5%; projeção de Hall e Forbes.

| Caso (manutenção/útil/sáb/dom) | Esperado | Mostrado |
|---|---|---|
| 2.200/1.700/3.100/2.800 | −2.500 / +1.500 / −1.000 / 40% | igual |
| 2.200/1.700/3.100/1.700 | −2.100, 84% | igual (a página dizia 72%, corrigido) |
| 2.200/1.700/3.800/3.600 | +500, perto da manutenção | igual |
| 2.200 todo dia | 0, sem divisão por zero | igual |
| 2.200/800/6.000/6.000 | +600 | igual |
| "Muito menos movimento", comendo normal | projeção sobe | 0,0 kg (corrigido) |
| Refeição livre + 4 cervejas no sábado | comida + bebida | só bebida (corrigido) |

Conferência no navegador local: as duas páginas passaram no computador e no celular, sem erro de JavaScript.

**Para o Montinho decidir:**
- Cooper: a tabela de classes vem do Topend Sports, um site secundário que não diz de onde tirou as normas. A proposta é achar a fonte primária ou dizer isso na página.
- Fim de semana: semanas de +500 e +600 kcal aparecem como "perto da manutenção", porque a faixa cruza o zero. A nutricionista sugere "leve superávit". Seria uma mudança de critério.
- Fim de semana: frases sem fonte, como "a maior parte baixa em dois a cinco dias" e "a compensação tende a puxar o próximo exagero". As calorias das bebidas também não citam TACO nem rótulo. A proposta é tirar as frases ou achar fonte para elas.
- Fim de semana: "parte consumida" (+2.100) e a soma do "Onde" (+3.100) usam bases diferentes na mesma tela. Também falta uma opção de +3 mil passos para a sugestão da "menor mudança". É ajuste de tela, para fazer junto com a decisão do critério.

### 22/12/2026: Calculadora de Percentual de Gordura e Previsor da São Silvestre

Especialistas: QA no navegador (computador e iPhone 13), avaliador físico (gordura) e fisiologista do exercício (São Silvestre), sem ver o código, e revisor de código para cada uma. O avaliador não conseguiu usar a página no ar (a Vercel mostrou a verificação de robô ao Chromium deste ambiente); os valores dele foram comparados com o motor e com a tela local.

**Percentual de gordura.** Marinha dos EUA em cm (Hodgdon e Beckett 1984, versão métrica), Jackson e Pollock (1978 e 1980) e Siri (1961).

| Caso | Esperado | Mostrado |
|---|---|---|
| Marinha H 178/38/88 | 18,70% | 18,70% (motor) |
| Marinha M 160/36/105/125 | 54,03% (constantes métricas) | 54,03% |
| JP3 H Σ60, 30 anos | 17,95% | 17,95% |
| JP7 M Σ150, 40 anos | 28,72% | 28,72% |
| Marinha H 178/38/86, 80 kg (tela) | 17,2%, 13,8 + 66,2 kg | igual |
| 20,04% na faixa | "20,0%" e "aceitável" | "acima da faixa" (corrigido) |
| 7 dobras H, 80 anos, soma 560 | recusar | 36,3% (corrigido: recusa acima de 395 mm) |

**São Silvestre.** T15 = T × (15/D)^1,06, mais 2% a 6% de margem.

| Caso | Esperado | Mostrado |
|---|---|---|
| 5 km 25:00 | 1:21:43 a 1:24:55, 5:27 a 5:40/km | igual |
| 10 km 50:00 | 1:18:23 a 1:21:27 | igual |
| 10 km 40:00 | 1:02:42 a 1:05:10 | igual |
| Meia 1:45:00 | 1:14:36 a 1:17:32 | igual |
| 5 km 35:00 | 1:54:24 a 1:58:53 | igual |
| 5 km "25,5" | 25:30, 1:23:21 a 1:26:37 | 25:05 (corrigido) |
| 5 km 60:00 | aviso de limite de 3 h | sem aviso (corrigido) |

Conferência no navegador local: as duas páginas passaram no computador e no celular, sem erro de JavaScript.

**Para o Montinho decidir:**
- Gordura: as faixas (homem 5/10/15/20, mulher 12/18/23/28) não seguem a tabela do ACE nem Gallagher 2000. É a mesma proposta da composição corporal, de 17/12.
- São Silvestre: o fisiologista acha que o artigo de 1981 de Riegel ajusta um expoente entre 1,07 e 1,08 para recordes masculinos, e que 1,06 é o valor arredondado usado nas calculadoras. Ele não conseguiu abrir o artigo. Trocar o expoente seria mudança de fórmula.
- Observação técnica: a Vercel passou a mostrar a verificação de robô ao navegador automático deste ambiente depois de várias visitas seguidas. O Google e o Bing passam (são robôs verificados), mas convém olhar se o modo de desafio está ligado no painel da Vercel.

### 21/12/2026: Calculadora de Volume de Treino e Monte seu Cardápio

Especialistas: QA no navegador (computador e iPhone 13), fisiologista do exercício (volume) e nutricionista esportiva (cardápio), sem ver o código, e revisor de código para cada uma. (Os seis foram chamados duas vezes: a primeira rodada foi cortada por um reinício do ambiente.)

**Volume.** Séries diretas por músculo por semana; indireta vale 0,5 (Pelland 2026); faixas 0–4, 5–9, 10–14, 15–19 e 20+ (5 e 10 de Schoenfeld 2017).

| Caso | Esperado | Mostrado |
|---|---|---|
| Full-body 3x (agachamento, supino, remada, 3 séries) | peito, costas, quadríceps e glúteo 9 = baixo; indiretas 4,5 | igual |
| Upper/Lower 4x (modelo) | peito 13, costas 13, quadríceps 13, glúteo 21, posterior 10 | igual |
| PPL 6x | peito e costas 14 = moderado | igual |
| Iniciante (2/4/5 séries) | 2 e 4 muito baixo; 5 baixo | igual |
| Volume alto (20, 19, 15, 14) | muito elevado, elevado, elevado, moderado | igual |
| "3,5" séries | recusar o decimal | 35 (corrigido: 3) |
| 999 séries | teto | aceitava (corrigido: 99) |

**Cardápio.** Itens com valores da TACO (ou rótulo, sinalizado); totais por refeição e por dia; tolerância de 8%.

| Caso | Esperado | Mostrado |
|---|---|---|
| 1.500 kcal, 60 kg, emagrecer | ~1.500, P 96 | 1.505, P 98 (TACO item a item: ~1.493) |
| 2.500 kcal, 80 kg, manter | ~2.500, P 128 | 2.491, P 126 |
| 3.200 kcal, 90 kg, sem ovo e frango | ~3.200, P 180 | 3.213, P 183, restrições respeitadas |
| 2.100 kcal, 80 kg, re-soma do QA | totais = soma dos itens | 2.111 / 136 / 229 / 69, igual |
| Vegetariano, sem lactose e ovo, whey marcado antes | refeições com comida | 283 kcal no dia (corrigido) |
| 6.000 kcal, emagrecer | recusar acima de 5.000 | gerava 3.949 kcal com aviso (corrigido) |

Corrigido com teste (scripts/volume-test.ts e scripts/cardapio-test.ts, seção "AUDITORIA 21/12/2026"). Conferência no navegador local: as duas páginas passaram no computador e no celular, sem erro de JavaScript; "3,5" vira 3, "999" vira 99 e treino salvo corrompido não derruba a tela.

**Para o Montinho decidir:**
- Volume: glúteo conta como músculo direto no leg press e no stiff, o que leva o glúteo a 21 séries no modelo Upper/Lower. Proposta: tirar o glúteo do direto no leg press (manter como secundário).
- Volume: as FAQs "4 treinos por semana é suficiente, e com folga", "1 a 3 exercícios por músculo" e "6 a 12 repetições" não citam fonte. Proposta: tirar ou citar.
- Cardápio: proteína de 1,6 g/kg pelo peso total. Com 130 kg e 1.200 kcal, a meta é 208 g, e o carboidrato fica em 2 g. Proposta: usar peso ajustado quando o IMC é alto, com piso de carboidrato. É mudança de fórmula.
- Cardápio: "Monte seu cardápio com o Montinho" (H1 e título de compartilhamento) e o nome "FitChef" passam a ideia de que ele monta a dieta. Proposta: "Monte seu cardápio no site do Montinho". É mudança de título.

### 20/12/2026: Calculadora de IMC e Calculadora de TMB e TDEE

Especialistas: QA no navegador (computador e iPhone 13), avaliadora física (IMC) e nutricionista esportiva (TMB e TDEE), sem ver o código, e revisor de código para cada uma.

**IMC.** Peso ÷ altura²; faixas da OMS e da ABESO; o IMC é arredondado a uma casa antes de classificar.

| Caso | Esperado | Mostrado |
|---|---|---|
| 70 kg, 1,75 m | 22,9, normal | igual |
| 50 kg, 1,65 m | 18,4, baixo peso | igual |
| 95 kg, 1,80 m | 29,3, sobrepeso | igual |
| 120 kg, 1,70 m | 41,5, obesidade grau III | igual |
| 99,76 kg, 2 m | 24,9, normal, dentro da faixa | normal, mas a faixa parava em 99,6 (corrigido: até 99,8) |
| 300 kg, 1,20 m | recusar | "IMC 208,3" (corrigido: pede para conferir) |

Corrigido (com teste novo, scripts/imc-test.ts): faixa de peso normal calculada pela mesma regra da classificação, com varredura de 120 a 230 cm; épsilon no arredondamento; altura zero não vira "obesidade"; IMC fora de 10 a 80 pede para conferir; leitura só de dígitos com vírgula ou ponto; "a partir de 20 anos"; frases sem fonte trocadas e o NICE nas fontes; CTA "plano de treino"; erro some ao editar; resultado com margem do cabeçalho; resumo curto para leitor de tela.

Pendente de decisão do Montinho: a classificação usa o IMC arredondado (18,498 → 18,5 → normal), que é o que a tela mostra; a leitura estrita de "abaixo de 18,5" daria baixo peso.

**TMB e TDEE.** Mifflin-St Jeor 1990 e fatores de 1,2 a 1,9, arredondados à dezena; sexo não informado vira faixa entre as duas equações.

| Caso | Esperado | Mostrado |
|---|---|---|
| Homem 30 anos, 80 kg, 180 cm, moderado | 1.780 / 2.760 | igual |
| Mulher 35 anos, 60 kg, 165 cm, leve | 1.300 / 1.780 | igual |
| Homem 75 anos, 70 kg, 170 cm, sedentário | 1.390 / 1.670 | igual |
| Mulher 40 anos, 150 kg, 170 cm, muito ativa | 2.200 / 3.800 | igual |
| Sexo não informado, 30 anos, 80 kg, 180 cm | 1.610–1.780 / 2.500–2.760 | igual |
| Homem 18 anos, 30 kg, 120 cm, 1,725 | TMB 970 → 970 × 1,725 = 1.673 | gasto 1.660 (a conta usa a TMB sem arredondar; nota na tela) |

Corrigido (com teste que trava): nota de arredondamento ao lado de "TMB × fator"; "mais da metade da TMB" no lugar de "passa de 800 kcal"; trabalho sentado "entre levemente e moderadamente ativo"; "cerca de metade (264 e 234)"; "corresponderia a cerca de" no lugar de "isso significa comer"; menores de 14 com a orientação de menor; mensagens de peso, altura e idade com a faixa; rolagem até o gasto no celular; aria-live só no resumo; teste de schema atualizado.

Pendente de decisão do Montinho: os fatores de atividade e a Katch-McArdle não têm fonte citada; a trilha "O caminho da dieta" e o "Montinho FitChef transforma tudo em comida de verdade" (já pendentes).

### 19/12/2026: Ciclo de Carboidratos e Calculadora de Déficit Calórico

Especialistas: QA no navegador (computador e iPhone 13), nutricionista esportiva para as duas (sem ver o código) e revisor de código para cada uma.

**Ciclo de carboidratos.** Calorias do dia fixas; proteína 1,6 a 2,0 g/kg; gordura média 30% (20% a 35% por dia); carboidrato é o resto, distribuído pela demanda de treino, com dia baixo a partir de 130 g e dia alto até 1,6 vez o baixo.

| Caso | Esperado (à mão) | Mostrado |
|---|---|---|
| Exemplo da página: 75 kg, 2.200 kcal | P 120, G 73, C média 265 | igual |
| Homem 80 kg, déficit, 3 dias pesados | 2.345 kcal, C média 250; baixo 220, alto ≈ 290 | média 259, alto 310 (corrigido: 250, alto 290) |
| Mulher 60 kg, manter | 1.781 kcal, C 215,7 | 1.781, média 215 |
| Homem 120 kg, ganho, muito ativo | C média 513; baixo 460, alto ≈ 583 | média 529, alto 620 (corrigido: 514, alto 585) |
| 100 kg, 1.200 kcal, organizar | P 160, G 40, C 50, sem ciclo | igual, com explicação |
| Mulher 40 kg, 70 anos, sedentária, déficit | ≈ 843 kcal, fora da faixa | botão travado sem mensagem (corrigido) |

Corrigido (com teste que trava): distribuição por bissecção (o total da semana é preservado sempre que piso e teto permitem); faixa do dia sem descer abaixo de 130 g com ciclo; "seus dias de maior demanda receberam mais" some quando o arredondamento deixa os sete dias iguais; estimativa fora de 1.200–5.000 kcal com explicação; idade (18 a 100) e altura (120 a 230 cm) com mensagem; kcal com ponto de milhar; aviso de procurar nutricionista quando o carboidrato fica abaixo de 65 g com treino na semana; compartilhar com a média e os dias alto e baixo; "perto de 20% a 35%" no lugar de "entre"; estado salvo malformado não quebra; g/kg com uma casa; aria-live só no resumo.

Pendente de decisão do Montinho: com calorias fixas, dias de corrida longa ficam bem abaixo das diretrizes de carboidrato para treino de endurance (corrida de 90 min em 3,9 g/kg; 3 × 2 h em 5,2 g/kg, contra cerca de 6 a 10 g/kg), sem aviso na página.

**Déficit calórico.** Mifflin-St Jeor 1990, fatores 1,2 a 1,9, faixas de 10%, 15–20% e 25% do gasto, arredondadas à dezena.

| Caso | Esperado | Mostrado |
|---|---|---|
| Homem 30 anos, 80 kg, 180 cm, moderado | TMB 1.780, gasto 2.760, 10% 2.480, 15–20% 2.210–2.350, 25% 2.070 | igual |
| Mulher 35 anos, 60 kg, 165 cm, leve | 1.300 / 1.780 / 1.600 / 1.420–1.510 / 1.340 | igual |
| Homem 75 anos, 70 kg, 170 cm, sedentário | 1.390 / 1.670 / 1.500, aviso abaixo da TMB | igual |
| Homem 75 kg, 165 cm, 30 anos, 1,55, 10% | 2.540 − 260 = 2.280 | "2.540 − 250 → 2.280" (corrigido) |
| Mulher 25 anos, 40 kg, 165 cm (IMC 14,7) | aviso de baixo peso | três faixas sem aviso (corrigido) |

Corrigido (com teste que trava): corte calculado dos números já arredondados, com varredura; a conta da metodologia segue a faixa escolhida; próximo passo, compartilhar e macros usam a mesma meta do cartão, arredondada; aviso de IMC abaixo de 18,5 (OMS); próximo passo sem "caminho da dieta" e "meta definida", com "o plano alimentar é com o nutricionista"; mensagens de peso e idade com a faixa aceita; sem "equação mais usada" e "ritmo escolhido"; aria-live só no resumo.

Pendente de decisão do Montinho: não há piso absoluto de calorias (70 anos, 45 kg: metas de 790 a 950 kcal só com o aviso da TMB); o aviso "abaixo da TMB" depende só do fator (todo "pouco ativo" recebe o aviso na faixa moderada); os fatores de atividade e as faixas de déficit não têm fonte citada; a trilha "O caminho da dieta" e o FAQ "o Montinho FitChef transforma o número em cardápio" (já estavam pendentes).

### 18/12/2026: Calculadora de Descanso Entre Séries e Teste de Mobilidade

Especialistas: QA no navegador (computador e iPhone 13), fisiologista do exercício (descanso) e fisioterapeuta e avaliadora física (mobilidade), sem ver o código, e revisor de código para cada uma.

**Descanso entre séries.** O motor é por regras (base do objetivo + demanda + repetições + RIR + experiência, em blocos de 30 s), com as direções de Singer 2024 e Grgic 2017 e 2018.

| Caso | Esperado (fonte) | Mostrado |
|---|---|---|
| Hipertrofia, muito exigente, 7–10, RIR 0 | 2 a 3+ min (ACSM; Singer) | 2:30–4:00 |
| Hipertrofia, isolador, 11–15, RIR 2 | 1 a 2 min | 1:00–2:00 |
| Força, muito exigente, 1–3, RIR 1 | 3 a 5 min (ACSM; Grgic 2018) | 3:00–5:00 |
| Resistência, moderado, 16+, RIR 4+ | menos de 90 s (ACSM) | 0:30–1:00 |
| Resistência, muito exigente, 16+, RIR 0 | teto do objetivo: 2:00 | 2:00–2:30 (corrigido para 1:30–2:00) |
| Potência, pesado, 1–3, RIR 4+ | 3 a 5 min (ACSM) | 2:00–4:00 (proposta) |

Corrigido (com teste que trava): faixa sempre dentro do piso e do teto do objetivo (varredura de todas as combinações); "Muito difícil" com o mesmo RIR nos dois modos e o terceiro chip do modo rápido chamado "Composto muito exigente"; explicação sem o nome do exercício quando a pessoa troca a categoria; isolador de força e potência com texto próprio; "composto pesado" sem "carga alta"; bipe com o contexto de áudio criado no toque e reaproveitado; +30s com teto de 10 minutos também rodando; plural de séries e minutos e campo de séries até 60; sem a frase da frequência cardíaca, que não tinha fonte; "sem diferença clara acima de 90 s" no lugar de "não atrapalha"; rolagem até a faixa quando ela nasce fora da tela; aria-live só no resumo.

Pendente de decisão do Montinho: o fisiologista apontou que a potência (piso 2:00, início 2:30), a resistência perto da falha (até 2:00) e o iniciante (1:30–2:30) ficam acima do ACSM 2009 (3 a 5 min, menos de 90 s, 1 a 2 min), que não está nas referências; e que a regra "mais perto da falha, mais descanso" não tem fonte citada (Singer 2024 não achou efeito da falha). Mudar as bases é troca de referência.

**Teste de mobilidade.** Cortes do joelho na parede: abaixo de 10 cm prioridade, 10 a 11,9 pode melhorar, 12 ou mais boa (em dedos: 5 e 6).

| Caso | Esperado | Mostrado |
|---|---|---|
| Tudo bom (13/13 cm) | nenhuma prioridade, aviso de lesão | igual |
| Tudo ruim (5/5 cm) | tornozelo e ombro; até 4 exercícios | 5 exercícios no pré-treino (corrigido) |
| Misto (9/9 cm) | tornozelo prioridade | igual |
| Assimetria (13 x 8 cm; perna boa x ruim) | sinalizar sem dizer causa | igual |
| Tudo "não consigo avaliar" | sem mapa, procurar profissional se doeu | "a amplitude já dá conta" (corrigido) |
| Reteste D 5 → 9, E 12 cm | melhorou no lado mais curto | "12 cm nas duas vezes" (corrigido) |
| 8 cm digitado e troca para dedos | apagar e pedir de novo | "8 dedos" classificado como 8 cm (corrigido) |

Corrigido (com teste que trava): teto de 4 exercícios somando A e B; mensagem própria quando nada foi avaliado; reteste pelo lado mais curto; troca de régua apaga a medida; mapa só com os testes selecionados; medida de 0 a 30 cm ou 12 dedos; comparação também na tela do protocolo, onde fica o "Salvar"; sem o botão "Versão de 2 minutos", que não fazia nada; bloqueio sem "quase nunca significam lesão séria" (sem fonte, e errado para dormência, fraqueza ou trauma); motivo da prioridade sem "a maior"; FAQ do tornozelo ajoelhado como a ferramenta, do ombro sem causa e do quadril sem "principal sinal"; "até quatro exercícios" no lugar de "dois ou três"; lista de regiões com vírgula; rótulo "Lado direito/esquerdo"; anúncio curto para leitor de tela; teste de schema atualizado (aceita o FAQPage do FAQ visível).

Pendente de decisão do Montinho: os cortes de 10 e 12 cm vêm do teste em pé, e a ferramenta usa a versão ajoelhada; a assimetria só aparece quando os lados caem em faixas diferentes (6 cm de diferença acima do corte não aparece); a dose estática do protocolo (cerca de 4 min por semana por região) fica abaixo dos 10 min de Ingram, que a página cita; a fonte do tornozelo é a Physio-pedia, secundária (Powden 2015 seria a primária).

### 17/12/2026: Calculadora de Composição Corporal e Calculadora de Tempo do Hyrox

Especialistas: QA no navegador (computador e iPhone 13), avaliadora física (composição) e fisiologista e treinador de Hyrox (tempo), sem ver o código, e revisor de código para cada uma.

**Composição corporal.** Fórmula: massa gorda = peso × %; magra = peso − gorda; peso no alvo = magra ÷ (1 − alvo); sem treino, um quarto do peso perdido é massa magra.

| Caso | Esperado (magra / gorda / peso no alvo / perder) | Mostrado |
|---|---|---|
| Homem 90 kg, 25% → 15% | 67,5 / 22,5 / 79,41 / 10,59 | 67,5 / 22,5 / 79,4 / −10,6 |
| Mulher 70 kg, 32% → 25% | 47,6 / 22,4 / 63,47 / 6,53; sem treino magra 45,15 | igual; sem treino 45,1 (corrigido para 45,2) |
| Homem 60 kg, 12% → 10% | 52,8 / 7,2 / 58,67 / 1,33 | 52,8 / 7,2 / 58,7 / −1,3 |
| Mulher 55 kg, 20% → 18% | 44,0 / 11,0 / 53,66 / 1,34 | 44,0 / 11,0 / 53,7 / −1,3 |
| Homem 120,5 kg, 35% → 20% | 78,33 / 42,18 / 97,91 / 22,59 | 78,3 / 42,2 / 97,9 / −22,6 |
| Homem 90 kg, 28% → 27,96% | recusar (diferença menor que 0,1 kg) | "chegar a 28%", "−0,0 kg" (corrigido) |

Corrigido (com teste que trava): números da tela derivados dos valores já arredondados (magra + gorda = peso, perda = peso − peso no alvo, "a mais" = diferença dos dois exibidos); arredondamento sem erro de ponto flutuante; alvo colado no atual recusado; piso essencial (5% e 12%) fora do rótulo "abaixo do essencial" e tabela com "abaixo de 5%"; ajuda e caixa com o mesmo motivo, e "use só números" para texto; peso e % sem leitura de milhar; "cerca de" no lugar de "quase"; WhatsApp sem "foi estou"; aria-live só no resumo.

Pendente de decisão do Montinho: as faixas de leitura (5/10/15/20% e 12/18/23/28%) e a regra de um quarto não têm fonte citada; a avaliadora apontou que, pelo ACE e por Gallagher 2000, 5% (homem) e 10–13% (mulher) são a própria gordura essencial, e que a faixa saudável feminina da página (até 28%) é mais rígida que essas referências (até 31–33%, conforme a idade).

**Tempo do Hyrox.** Fórmula: 8 × pace + 8 estações + Roxzone. Formato conferido em hyrox.com (8 × 1 km e 8 estações na mesma ordem).

| Caso | Esperado | Mostrado |
|---|---|---|
| Pace 5:00, estações 5:00, Roxzone 5:19 | 1:25:19 | 1:25:19 |
| 6:30, 7:00, 6:58 | 1:54:58 | 1:54:58 |
| 4:15, 3:30, 3:41 | 1:05:41 | 1:05:41 |
| Meta 1:30:00, 6:00, 5:19 | 275,1 s → 4:35 (para baixo) | 4:35 |
| Meta 1:15:00, 5:00, 5:19 | 222,6 s → 3:42 | 3:43, terminava em 1:15:03 (corrigido) |
| Meta 1:00:00, 7:00, 6:58 | não fecha, 2:58 acima sem correr | "não fecha", sem o número (corrigido) |

Corrigido (com teste que trava): pace da meta em segundos inteiros arredondado para baixo, com varredura que garante que nenhum pace estoura a meta; meta folgada (pace acima de 10:00) com mensagem; meta impossível com o excesso; "5,5" e "5.5" recusados com pedido de minutos e segundos; "1h" aceito; atalho de 4:33 (1h10 a 1h20) da mesma análise; porcentagens pelo maior resto (somam 100); a página usa as faixas por nome, não por posição; FAQ sem "a maioria entre 1 e 2 horas" sem fonte e com o resultado oficial de São Paulo 2026 ligado; "pode devolver parte deles" no lugar de "ganha de graça"; rolagem até o resultado ao tocar no atalho no celular; aria-live só no resumo. Os campos continuam com teclado de texto porque o tempo precisa de ":".

Pendente: conferir 3:41, 4:33, 5:19 e 6:58 (825 resultados, Utrecht) no HyroxDataLab, que este ambiente não abre.

### 16/12/2026: Calculadora de Superávit Calórico e Meta de Peso

Especialistas: QA no navegador (computador e iPhone 13), nutricionista esportiva (superávit) e avaliador físico (meta de peso), sem ver o código, e revisor de código para cada uma.

**Superávit.** Fontes: Mifflin-St Jeor 1990, fatores de atividade clássicos (1,2 a 1,9), Iraki et al. 2019, Morton et al. 2018.

| Caso | Esperado | Mostrado |
|---|---|---|
| Homem 70/175/25, moderado | gasto 2.594,3 → 2.590; moderado 2.850–2.980 | igual |
| Mulher 60/163/30, leve | gasto 1.798,2 → 1.800; moderado 1.980–2.070 | igual |
| Sexo não informado 70/175/25 | gasto 2.340–2.590 | igual |
| Homem 50/175/30, moderado | 2.250 + 340 = 2.590 | "+ 340" e meta 2.580 (corrigido) |
| Máximo 300/230/18, extremo | gasto 8.270; maior 9.920 | igual |

Corrigido (com teste novo): "+ X" calculado dos números da tela; "próximo passo" com a mesma faixa do cartão e sem "meta definida"; método com o percentual escolhido; kcal levadas aos macros arredondadas; WhatsApp falando de treino; textos sem "é só gordura", lean bulk igual à faixa leve, proteína com fonte, cardápio de exemplo com o nutricionista; mensagem de idade com os limites; aria-live só no resumo; teste de schema do déficit aceita o FAQPage visível.

Pendente de decisão do Montinho: aviso para meta muito baixa (30 kg, 80 anos: "meta" de 810 kcal) e para combinações implausíveis de peso e altura.

**Meta de peso.** Modelo: 0,5% a 1% do peso por semana, composto, teto de 25% e 52 semanas, 7.700 kcal por quilo.

| Caso | Esperado | Mostrado |
|---|---|---|
| 90 kg, 12 semanas | 5,25–10,23 kg; 482–937 kcal/dia | 5,3–10,2; 482–937 |
| 150 kg, 26 semanas | 18,33–34,49 kg | 18,3–34,5 |
| 52,7 kg, 11 semanas | 2,83–5,52 kg | 2,8–5,5 |
| 40 kg, meta de 20 kg | recusar e avisar | "caberia em 69 semanas" (corrigido) |
| 90 kg, meta de 30 kg em 41 semanas | acima do teto de 25%: sem prazo | "com 41 semanas caberia com folga" (corrigido) |
| 90 kg, 2 semanas, meta 1,8 | cabe (a tela diz "vai até 1,8") | "apertado" (corrigido) |

Corrigido (com teste que trava): aviso de peso final baixo (IMC 18,5); meta de 0,5 kg a 25% do peso; prazo sugerido dentro do teto e de 52 semanas; "mais de um ano"; data padrão 12 semanas à frente quando o ano acaba em menos de 2; data passada; "no ritmo mais alto da faixa" no lugar de "com folga"; veredito pelo número da tela; "A meta de X kg"; textos sem mês do ano e sem a conta falsa do plano de 2%; cartão "por semana" e nota da regra fixa escondidos no teto; semanas contadas sem perder dia no horário de verão; aria-live só no resumo.

Pendente de decisão do Montinho: campo opcional de altura (para o aviso virar conta de IMC) e as fontes da faixa de 0,5–1% por semana (Helms 2014, Garthe 2011) e das 7.700 kcal (Hall 2011).

### 15/12/2026: Calculadora de 1RM e Calculadora de Macros

Especialistas: QA no navegador (computador e iPhone 13), fisiologista (1RM) e nutricionista esportiva (macros), sem ver o código, e revisor de código para cada uma.

**1RM.** Fontes: Epley 1985 (1RM = carga × (1 + reps/30)), Brzycki 1993 (carga × 36/(37 − reps), até 10 repetições), LeSuer et al. 1997.

| Caso | Esperado | Mostrado |
|---|---|---|
| 80 kg × 8 | 101,3 → 101; tabela 51/61/…/101 | igual |
| 100 kg × 10 | 133,3 → 133 | 133 |
| 250 kg × 3 | 275 | 275 |
| 80 kg × 1, "como calculamos" | a própria carga, 80 kg | "80 × (1 + 1 ÷ 30) = 80" (corrigido) |
| 297,5 kg, barra 20, sem anilha de 25 | 6×20 + 15 + 2,5 + 1,25 por lado | "não monta" (corrigido) |
| "1.000" kg × 5 | recusar | 1 kg (corrigido) |

Corrigido (com teste que trava): limite de 8 anilhas por tamanho; "Só a barra"; "1.000" recusado; carga-alvo nunca 0 kg; método com 1 repetição; textos (Brzycki, média, nota do terra, "Não importa"); erros com os limites; aria-live só no resumo; teste de schema aceita o FAQPage do FAQ visível.

**Macros.** Fontes: Atwater (4/4/9), Institute of Medicine 2005 (faixas e RDA de 130 g de carboidrato), Morton et al. 2018.

| Caso | Esperado | Mostrado |
|---|---|---|
| 2.200 kcal, 80 kg, 2 g/kg, 30% | 160 / 225 / 73 g; 640 / 900 / 657 kcal | gordura "≈ 660 kcal" (corrigido: 657) |
| 2.600 kcal, 85 kg, 2 g/kg, 30% | 170 / 285 / 87 g; total 2.603 | igual |
| 800 kcal, 31,5 kg, 2 g/kg, 20% | % somando 100 | 32 + 49 + 20 = 101 (corrigido) |
| 1.990 kcal, 75 kg, 2 g/kg, 25% | 45% de carboidrato na tela, sem aviso | aviso "fora da faixa" (corrigido) |
| 1.200 kcal, 100 kg, 2,2 g/kg, 35% | não fecha, passa em 100 kcal | igual |

Corrigido (com teste que trava): cartões com gramas, kcal e % que fecham com a tela (maior resto); "passa em 0 kcal"; aviso de faixa pela % da tela; peso do déficit com vírgula; aviso de carboidrato abaixo de 130 g; rótulos de proteína e gordura sem afirmação sem fonte; textos do WhatsApp, do cardápio e do FAQ apontando a alimentação para o nutricionista; erros com os limites; aria-live só no resumo; divisão por refeição com os gramas da tela.

Pendente de decisão do Montinho: o piso de 800 kcal (sem fonte; 800 a 1.199 kcal entram sem aviso) e a trilha "O caminho da dieta · Cardápio" nas ferramentas de alimentação.

### 14/12/2026: Meu Shape em 12 Semanas e Calculadora de Cafeína

Especialistas: QA no navegador (computador e iPhone 13), avaliador físico e fisiologista (Meu Shape) e nutricionista esportiva (cafeína), sem ver o código, e revisor de código para cada uma.

**Meu Shape em 12 Semanas.** Fontes: Hall et al. 2011 (adaptação 0,14; 9.440 e 1.816 kcal/kg; Forbes 10,4), Aragon (teto de massa magra), Nedeltcheva 2010, Racette 2008, Seynnes 2007, Barakat 2020, ensaios SURMOUNT-1, STEP 1, SCALE e retatrutida fase 2.

| Caso | Esperado | Mostrado |
|---|---|---|
| Homem, 35, 1,75, 90 kg, 3x, 75% | 27 treinos (90%: 32); Pessoa A 21; −3,2 a −3,9 kg | 27 / 32 / 21; −3,5 kg |
| Mulher, 30, 1,65, 68 kg, 4x, 90% | 43 treinos; Pessoa A 37; −3,3 a −3,6 kg | 43 / 37; −3,0 kg (dentro da faixa) |
| Homem, 25, 1,80, 70 kg, massa, 4x, 90% | +3,3 kg | +3,5 kg |
| Mulher, 25, 1,60, 49 kg, 6x, 100% | nunca abaixo de 47,4 kg (IMC 18,5) | 42,5 kg, IMC 16,6 (corrigido: 47,5) |
| Mulher, 18, 1,50, 40 kg, recomposição | sem perda de peso | 37,5 kg (corrigido: 40) |
| 70 kg, primeiro ano, teto de músculo em 12 semanas | 1,9 a 2,9 kg | 2,1 a 3,2 kg em 3 meses, arredondado para cima (corrigido) |

Corrigido (com teste que trava): piso de IMC 18,5; passos do "como está" iguais aos do motor; choque de realidade nunca abaixo do que a pessoa faz, sem "+-", sem passos no caminho de massa e com a diferença dos números da tela; "sinal" simétrico e sem "−0,0"; seletor de treinos com o valor de hoje; seletor de passos escondido na massa; texto do gargalo sem "36 em vez de 36" e sem sessões inventadas para 0 treinos; aviso de que a projeção de massa supõe comida de ganho; proteína validada (20 a 500 g); "a menos na balança"; Seynnes citado pelo que encontrou; FAQ de 10 kg pela regra de 0,5 a 1% do peso; sem "semanas 6 a 8" e "1 a 3 anos" sem fonte; teto de músculo em 12 semanas, arredondado para baixo; nada de "treine mais" para 6+ treinos com sono curto; "acompanha" pulado não vira diagnóstico; 0 treinos sem blocos sem sentido; botão do choque leva ao gráfico; aria-live só na resposta.

Pendente de decisão do Montinho: no motor, a consistência ("fizesse dos treinos planejados") também define os dias em que a comida segue o plano. Separar treino de alimentação é mudança de modelo.

**Calculadora de Cafeína.** Fontes: EFSA 2015 (400 mg/dia; 200 mg por dose; 200 mg na gestação; 3 mg/kg para menores; teor das bebidas), ISSN 2021 (Guest et al., 3 a 6 mg/kg), Gardiner et al. 2023 (8,8 h e 13,2 h).

| Caso | Esperado | Mostrado |
|---|---|---|
| 70 kg, 2 coados + 1 expresso | 260 mg; 3,7 mg/kg; 210 a 420 mg; 14:12 e 09:48 | igual |
| 70 kg, 4 coados + 1 cola | 400 mg, no limite | 400, "perto" |
| 80 kg, 3 coados + 2 energéticos | 430; acima em 30 | igual |
| Menor, 49,9 kg, suplemento 150 | limite na tela 145; acima em 5 | "acima em 0 mg" (corrigido) |
| 70 kg, suplemento "1.000" | 1.000 mg; acima em 600; aviso de dose única | 1 mg, "dentro" (corrigido) |

Corrigido (com teste novo, scripts/cafeina-test.ts): leitor de números das outras calculadoras; status, barra e diferença pelo limite e pelo total da tela; "mais um café passa" só quando passa; aviso de dose única para suplemento acima de 200 mg; ponta de baixo arredondada para cima e aviso de 200 mg pelo número da tela; aviso quando a ponta de cima passa dos 400 do dia; "Chá preto" (sem mate); tabela de porções pelo limite, para baixo; texto do treino como informação dos estudos, com "decisão com médico ou nutricionista"; pré-treino só para adulto; FDA e Health Canada no lugar de "maioria dos órgãos"; CTA de treino; resultado não fica sob o cabeçalho; botões de 44 px; aria-live só no status.

### 13/12/2026: calculadora de calorias no boxe e calculadora de calorias nas artes marciais

Especialistas: QA no navegador (computador e iPhone 13), fisiologista do exercício para as duas (sem ver o código, com o Compêndio de 2024 e o guia com as edições 1993 a 2024) e revisor de código para cada uma.

**Boxe.** Fontes: Compêndio 2024 (15110 saco 5,8; 15120 sparring 7,8; 15113/15115/15118 saco a 60/120/180 por minuto 7,0/8,5/10,8; 07040 parado 1,3).

| Caso | Esperado | Mostrado |
|---|---|---|
| 70 kg, 60 min, saco | 426,3 → 425; líquido 352,8 → 355 | 425 / 355 |
| 70 kg, 60 min, sparring | 573,3 → 575 | 575 |
| 70 kg, 12×3/1, forte | 392,4 → 390; partes 374,4 + 18,0 | 390; partes 375 + 18 = 393 (corrigido: 372 + 18) |
| 30 kg, 5 min, sombra (mínimo) | 13,9 → 14 | 14 |
| 250 kg, 20×5/3, máximo | 5.049,2 → 5.050 | 5.050 |
| 61 kg, 2 h de sparring | 999,2 → 1.000, "você passou" | 1.000 com "para chegar às 1.000" (corrigido) |

Corrigido (com teste que trava): partes somam o total; "sem descanso" no lugar de "— de descanso"; o cartão das 1.000 kcal decide pelo número da tela; relógio mostrado como digitado; diferença do relógio arredondada para cima; "no máximo" com kgTeto (0,5); minutos e contagem de socos só inteiros, com mensagem; "1 soco"; aria-live só no total; sombra descrita como aproximação (o Compêndio não tem código de sombra; 5,5 é o saco de 2011); sem "o Compêndio mediu com as pausas"; rola "cerca de um terço acima" do sparring; 500 kcal de sparring em 52 min.

Pendente de decisão do Montinho: o valor da sombra (tirar a opção, ou manter 5,5 como aproximação declarada).

**Artes marciais.** Fontes: Compêndio 2011 e 2024 (15425 5,3; 15430 10,3, iguais nas duas edições), boxe pelos valores acima, Hall et al. (7.700 kcal/kg).

| Caso | Esperado | Mostrado |
|---|---|---|
| Jiu-jitsu 70 kg, 60 min, 15 de rola | 481,4 → 480 (190 + 290) | 480 (190 + 290) |
| Jiu-jitsu 70 kg, 60 min, 5 de rola | 419,8 → 420; partes 63 + 357 | 63 + 355 (corrigido: 63 + 357) |
| MMA 120 kg, 90 min, 30 de luta | 1.316,7 → 1.315 | 1.315; partes 650 + 670 (corrigido) |
| Muay thai 100 kg, 90 min, só luta | 1.622,3 → 1.620 | 1.620; "0 na técnica" (corrigido: "só luta") |
| Jiu-jitsu 30 kg (mínimo) e 250 kg (máximo) | 206,3 → 205; 1.719,4 → 1.720 | 205; 1.720 |
| 3 aulas por semana, gordura | líquido 1.223,8 kcal → 158 g | 188 g pelo bruto (corrigido) |

Corrigido (com teste que trava): partes somam o total; "só técnica" e "só luta, sem técnica" no lugar de "—" e "0"; "na luta" no taekwondo; "MMA" em maiúsculas; minutos só inteiros; "ritmo moderado (código 15430)" no lugar de "ritmo de luta"; "o Compêndio não ranqueia os estilos" e "kung fu, tai chi e wrestling sem valor" reescritos com os valores de 2024; gordura pelo gasto líquido, arredondada para baixo, com Hall nas referências; "entre X e Y"; aria-live só no total.

Pendente de decisão do Montinho: usar os valores próprios do Compêndio de 2024 (judô 11,3; taekwondo em simulação de combate 14,3; kickboxing 7,3) no lugar do valor geral de artes marciais.

### 12/12/2026: calculadora de calorias no Hyrox e calculadora de calorias no muay thai

Especialistas: QA no navegador (computador e iPhone 13), fisiologista do exercício para as duas (sem ver o código) e revisor de código para cada uma.

**Hyrox.** Fontes: Compêndio de Atividades Físicas 2011 (02080 esqui 6,8; 02073 remo 150 W, vigoroso, 8,5; 02040 circuito vigoroso 8,0), equação de corrida do ACSM e hyrox.com (formato e estações).

| Caso | Esperado | Mostrado |
|---|---|---|
| 70 kg, 1h30, 6:00 | 1.025,9 → 1.025 (618,8 + 407,1) | 1.025 (620 + 405) |
| 90 kg, 1h10, 5:00 | 1.156,9 → 1.155 | 1.155 |
| 90 kg, 1h55, 7:00 | 1.543,5 → 1.545 | 1.545 |
| 30 kg, 1h30, 6:00 (mínimo) | 439,7 → 440 | 440 |
| 250 kg, 1h30, 6:00 (máximo) | 3.663,9 → 3.665 | 3.665 |
| 90 kg, 2h00, 7:00, estações somadas | 795 | 791 (corrigido: 795) |

Corrigido (com teste que trava): remo descrito como vigoroso a 150 W; as 8 estações somam o número de cima (maior resto); "1h", "4h" e "1:25:30" aceitos; aviso de que pace acima de 7:30 usa o MET de 8 km/h; frase da corrida conforme a parte dela no gasto; mensagem própria quando só a corrida passa do tempo final; aria-live só no total; FAQ da musculação sem afirmação sem fonte.

Pendente de decisão do Montinho: pace mais lento que 7:30 (limitar o campo a 7:30 ou usar a equação de caminhada, como a Calculadora de Corrida); tempo mínimo das estações (hoje 8 min, 1 por estação).

**Muay thai.** Fonte: Compêndio 2011 (15425 técnica 5,3; 15430 artes marciais em ritmo moderado, que cita o muay thai, 10,3; 07040 parado 1,3), boxe na edição de 2024 (saco 5,8; sparring 7,8).

| Caso | Esperado | Mostrado |
|---|---|---|
| 70 kg, 60 min, 5×3, 1 | 461,8 → 460; partes 190 + 265 + 6 | 460; partes 190 + 265 (corrigido: com o descanso) |
| 90 kg, 75 min, 10×3, 1 | 805,6 → 805 | 805 |
| 30 kg, 20 min, sem round | 55,65 → 56 | 56 |
| 250 kg, 180 min, 20×5, 3 | 5.363,75 → 5.365 | 5.365 |
| 70 kg, 5×1, 3 de descanso: round a mais | −8,6 kcal | "quase não muda" (corrigido: "até reduz o gasto") |

Corrigido (com teste que trava): partes somam o total; "menos de 0,1 kg"; minutos só inteiros; "ritmo de luta" → "ritmo moderado"; boxe citado na edição de 2024; "fica perto de 595"; "10 rounds fortes"; 8,6 METs da corrida pela equação do ACSM; "round a mais" só quando cabe; FAQ "Como gastar mais" sem contradição; "esforço perto do máximo" → "esforço alto"; plural no WhatsApp; aria-live só no total.

### 11/12/2026: calculadora de proteína e calculadora de calorias no CrossFit

Especialistas: QA no navegador (computador e iPhone 13), nutricionista esportiva (proteína) e fisiologista do exercício (CrossFit), as duas sem ver o código, e revisor de código para cada uma.

**Proteína.** Fonte: Morton et al. (2018), meta-análise de 49 estudos (platô perto de 1,6 g/kg, intervalo até 2,2); DRI 0,8 g/kg; TACO 4ª edição. Mais de 60 casos, as 36 células da tabela por peso, o dia de exemplo e o FAQ: contas certas.

| Caso | Esperado | Mostrado |
|---|---|---|
| 70 kg | 112 / 140 / 154 g | 112 / 140 / 154 |
| 30 kg (mínimo) | 48 / 60 / 66 g | 48 / 60 / 66 |
| 300 kg (máximo) | 480 / 600 / 660 g | 480 / 600 / 660 |
| 71,25 kg | 114 / 142,5 → 143 / 156,75 → 157 | 114 / 143 / 157 |
| ovo cozido, 50 g | 13,3 g/100 g → 6,65 → 7 g | artigo dizia 6,5 g (corrigido para 7) |

Corrigido (com teste que trava):
- o texto depois do resultado dizia que quem quer ganhar massa "costuma precisar de mais" que 1,6 g/kg (Morton diz o contrário) e oferecia avaliar a meta de proteína da pessoa (orientação de macros, fora do serviço); agora diz que a meta é com o nutricionista e oferece ajuda com o treino;
- artigo `proteina-em-alimentos-tabela-completa`: ovo 6,5 g → 7 g, igual à calculadora e à TACO (updatedAt 11/12);
- cartões: "Referência eficaz" → "Ponto de platô", "Meta prática" → "Meio da faixa";
- aviso acima de 120 kg: a conta pelo peso total superestima (a própria página já dizia isso no FAQ);
- dia de exemplo: "exemplo de escala, não um cardápio"; saiu "aumentando as porções";
- FAQ dos rins com fonte (Devries et al., 2018, 28 estudos, 1.358 adultos);
- erro fora do limite diz os limites; copiar usa o peso lido; aria-live só numa linha de resumo; "suficiente para N kg" arredonda para baixo.

**CrossFit.** Fonte: Compêndio de Atividades Físicas, conferido no guia oficial que lista os METs de 2011 e 2024 por código (02040 circuito vigoroso 8,0 em 2011 e 7,5 em 2024; 02052 agachamento e terra 5,0; 02030 calistenia leve a moderada 3,5; 07040 em pé 1,3), equação da ACSM e Hall (2011). 12 casos refeitos à mão e mais de 80 na tela, todos iguais.

| Caso | Esperado | Mostrado |
|---|---|---|
| 70 kg, aula típica (60: 12/15/15 AMRAP) | 319,0 → 320; WOD 147 → 145 | 320; 145 |
| 90 kg, aula típica | 410,1 → 410 | 410 |
| 250 kg, aula típica | 1.139 → 1.140 | 1.140 |
| 80 kg, 120 min, 15/40/40 | 847 → 845 | 845 |
| 70 kg, 2× por semana, "no máximo" | 0,276 kg → 0,2 | 0,3 (corrigido para 0,2) |

Corrigido (com teste que trava):
- "no máximo" em kg arredondava para cima (0,276 → 0,3); agora para baixo, e abaixo de 0,1 diz "menos de 0,1" (antes "0,0");
- minutos e segundos de EMOM só inteiros (12,5 e 15,5 faziam as partes somarem 62 em aula de 60);
- "Na sua aula": sem "— de força" no preset sem força; o tempo em pé fecha a conta da aula (EMOM de 45 s somava 61);
- "0 no resto da aula" virou "a aula inteira foi WOD";
- aria-live só no total;
- força 5,0 descrita como "musculação vigorosa": é a 02052 (agachamento e terra); a "vigorosa" (02050) vale 6,0;
- remo "em esforço moderado" com 8,5 METs: 8,5 é o vigoroso, de 150 a 199 W, edição de 2011;
- corrida a 8 km/h (8,6 METs) atribuída à equação de corrida da ACSM, de onde o número sai;
- FAQ do iniciante diz a divisão da aula (15/15/10); "tira cerca de 41 kcal" virou 40, como a tela; "700 a 1.000 kcal exige peso alto" virou os pesos da conta (83 e 119 kg);
- nota do tempo em pé cita o Tabata; H2 "quase metade" (46%); aquecimento "calistenia leve a moderada".

**Pendente de decisão do Montinho (não mudei):**
1. CrossFit: o WOD usa 8,0 METs (circuito vigoroso, edição de 2011); a edição de 2024 traz 7,5. Trocar baixa todos os números do WOD em 6,25% (aula típica a 70 kg: de 320 para cerca de 310).
2. CrossFit: a parte de força usa 5,0 (02052, agachamento e terra); se a intenção é "força vigorosa", o código é 02050, com 6,0.
3. CrossFit: o Tabata é calculado como 2/3 do tempo a 8,0 METs; o Compêndio de 2024 tem entrada própria de HIIT com Tabata a 11,0. A FAQ "AMRAP gasta mais que Tabata" sai dessa escolha.
4. Proteína: o texto "Uso o peso atual?" manda usar o peso atual e logo diz que superestima em obesidade; entrou o aviso acima de 120 kg, mas a decisão de limitar o peso máximo (hoje 300 kg) é sua.

### 10/12/2026: calculadora de calorias no jiu-jitsu e relação cintura-altura

Especialistas: QA no navegador (computador e iPhone 13), fisiologista do exercício (jiu-jitsu) e avaliador físico (cintura-altura), os dois sem ver o código, e revisor de código para cada uma.

**Jiu-jitsu.** Fonte: Compêndio de Atividades Físicas (15425 artes marciais em ritmo lento, 5,3 METs; 15430 em ritmo moderado, que cita jiu-jitsu, 10,3; 07040 em pé parado, 1,3; os três iguais em 2011 e 2024) e equação da ACSM. 33 casos refeitos à mão, todos iguais à tela, e as tabelas e o FAQ.

| Caso | Esperado | Mostrado |
|---|---|---|
| 70 kg, 75 min, 4 rolas de 6 com 1 de descanso | 619,2 → 620; líquido 527,4 → 525 | 620; 525 |
| 70 kg, 60 min, 1 rola | 426,3 → 425 | 425 |
| 70 kg, 90 min, 8 rolas | 844,0 → 845 | 845 |
| 250 kg, 75 min | 2.211,4 → 2.210 | 2.210 |
| 70 kg, 20 min, só técnica | 129,9 → 130 | 130 |
| 3 aulas por semana, 70 kg, "no máximo" | 0,89 kg → 0,8 | 0,9 (corrigido para 0,8) |

Corrigido (com teste que trava):
- "305 kcal nos rolas, 310 na técnica" contra 620 no total: agora as partes incluem o descanso e somam o número grande;
- "no máximo" em kg arredondava para cima (0,89 → 0,9); agora para baixo, e abaixo de 0,1 kg diz "menos de 0,1" (antes "0,0");
- minutos decimais recusados (6,5 min de rola fazia técnica + rola + descanso somar 76 em aula de 75);
- resumo do WhatsApp: "1 rolas" e "0 rolas" viraram "1 rola" e "só de técnica";
- "como calculamos" não mostra mais "— de rola" ou "— de técnica" com parte zero;
- um rola a mais que reduz o gasto ganhou texto próprio (antes "quase não muda");
- 15430 descrito como "ritmo moderado" (a página dizia "ritmo de luta");
- "rola é esforço máximo" virou "esforço alto", com o aviso de que rola duro pode gastar mais que a estimativa;
- "uma das atividades mais intensas que existem" virou "atividade vigorosa"; a FAQ da arte marcial que mais gasta diz a edição de cada valor e cita entradas mais altas (boxe no ringue 12,3; taekwondo em combate 14,3);
- aria-live só no total;
- parte zerada não aparece ("0 na técnica"), e a frase do "rola a mais" só aparece quando outro rola ainda cabe na aula.

**Relação cintura-altura.** Fonte: cortes da NICE (0,4 a 0,49 saudável; 0,5 a 0,59 aumentada; 0,6 ou mais alta), Ashwell, Gunn e Gibson (2012) e Vispute et al. (2011), conferidos no PubMed. Mais de 40 casos, os cortes exatos e as 27 células da tabela: contas e faixas certas.

| Caso | Esperado | Mostrado |
|---|---|---|
| 80 / 170 | 0,4706 → 0,47 saudável | 0,47 saudável |
| 85 / 170 | 0,500 → 0,50 aumentada | 0,50 aumentada |
| 102 / 170 | 0,600 → 0,60 alta | 0,60 alta |
| 84,9 / 170 | 0,4994 → 0,49 saudável | 0,49 saudável |
| 110 / "2,20" | exatamente na metade | "0 cm abaixo" (corrigido) |
| metade de 175,3 | 87,65 | "87,7", já aumentada (corrigido) |

Corrigido (com teste novo, scripts/cintura-altura-test.ts):
- altura em metros arredondada a 0,01 cm ("2,20" virava 220,00000000000003 e a frase dizia "0 cm abaixo");
- diferença para a metade em centésimos: 0 vira "exatamente nela";
- metade mostrada com 2 casas (87,65, não 87,7);
- "0x50" e "1e2" deixaram de ser aceitos;
- texto da faixa aumentada: "chegou à metade da altura ou passou dela";
- FAQ: "resultado de 0,5 ou mais" (antes "acima de 0,5");
- fechamento fala de "número", não de "previsão";
- cintura conferida antes da altura; erro some ao corrigir; mensagem diz que a altura vale em cm ou m;
- resultado não fica mais atrás do cabeçalho fixo; leitor de tela anuncia só número e faixa;
- "a que mais pesa no risco" virou "ligada a mais risco", com Ashwell 2012; "abdominal não queima a barriga" com Vispute 2011; a página explica que o resultado é cortado em duas casas.

**Pendente de decisão do Montinho (não mudei):**
1. Cintura-altura: a faixa aumentada não sugere conversar com um médico (só a alta sugere), e o FAQ diz que 0,5 ou mais já é motivo. Uniformizar para qual lado?
2. Cintura-altura: as recomendações 1.9.14 e 1.9.15 da NICE citadas na página não puderam ser abertas (nice.org.uk bloqueado neste ambiente). Vale conferir.
3. A calculadora de artes marciais (fila, linha 28) também descreve o 10,3 como "ritmo de luta"; corrijo quando ela chegar na fila.

### 09/12/2026: calculadora de calorias no futebol e conversor mg/mL/U-100

Especialistas: QA no navegador (computador e iPhone 13), fisiologista do exercício (futebol) e farmacêutico clínico (conversor), os dois sem ver o código, e revisor de código para cada uma.

**Futebol.** Fonte: Compêndio de Atividades Físicas 2024 (pacompendium.com: 15610 futebol casual 7,0; 15195 futsal 7,8; 15605 competitivo 9,5; 07040 em pé parado 1,3) e Compêndio 2011 (15605 competitivo 10,0); equação da ACSM. Mais de 60 casos refeitos à mão, todos iguais à tela.

| Caso | Esperado | Mostrado |
|---|---|---|
| 70 kg, 60 min, pelada, 2 times | 514,5 → 515; líquido 441 → 440 | 515; 440 |
| 30 kg, 10 min, pelada, 5 times | 18,8 → 19 | 19 |
| 80 kg, 120 min, pelada, 4 times | 697,2 → 695 | 695 |
| 70 kg, 90 min, competitivo | 1.102,5 → 1.105 | 1.105 |
| 72,5 kg, 75 min, futsal, 4 times | 433 → 435 | 435 |
| 80 kg, 60 min, 3×/semana | 3 × 505 = 1.515 | 1.510 (corrigido para 1.515) |

Corrigido (com teste que trava):
- semana: a tela mostrava 505 por jogo e 1.510 por semana; agora é o jogo como aparece vezes os jogos;
- "Como calculamos": 590 + 110 = 700 contra 695 no topo; agora as partes saem dos minutos mostrados e o texto fecha com o mesmo total;
- minutos decimais recusados ("10,5" dava 7 + 4 = 11 minutos) e lateral = total menos o campo arredondado (75 min com 4 times dava 38 + 38);
- latas arredondadas para baixo, de meia em meia: 3,36 latas mostrava "3 latas e meia" ao lado de "a partir da lata seguinte";
- gramas do "no máximo" arredondados para baixo;
- "a partir da lata seguinte" só aparece de meia lata para cima;
- leitor de tela: aria-live só no total, não no bloco inteiro;
- o 10,0 METs do competitivo estava atribuído ao Compêndio 2024, que traz 9,5; a página agora diz que o valor é da edição de 2011 e lista as duas fontes;
- sem fonte, saíram: "o goleiro percorre cerca de metade da distância", "1.500 kcal por partida", "entre 400 e 800 kcal" e "pela primeira vez, o futsal"; society passou a ser decisão da calculadora, não entrada do Compêndio.

**Conversor mg/mL/U-100.** Fórmulas de primeiros princípios: concentração = mg ÷ volume final; volume = dose prescrita ÷ concentração; marca U-100 = volume × 100. Mais de 30 casos, a tabela e o FAQ: contas certas.

| Caso | Esperado | Mostrado |
|---|---|---|
| 60 mg / 2,5 mL, 2,4 mg | 0,1 mL, marca 10 | marquinha 10 |
| 60 mg / 2,5 mL, 2,5 mg | 0,1042 mL, marca 10,42 | "marquinha 10,4" (agora "entre a 10 e a 11", 0,104 mL) |
| 10 mg / 4 mL, 1 mg | 0,4 mL, marca 40 | marquinha 40 |
| 10 mg / 3 mL, 1 mg | 0,3 mL, marca 30 | marquinha 30 |
| 10 mg / 1 mL, 0,099 mg | 0,0099 mL, abaixo da marca 1 | "não cabe… até 1,00 mL" (corrigido) |
| dose "1.000" | mil (ou recusa) | 1 mg (corrigido: recusado) |

Corrigido (com teste que trava):
- "1.000", "2.500" e "1 000" passam a ser recusados, com aviso de ponto de milhar (antes "1.000" virava 1 mg, erro de mil vezes);
- o desenho do resultado mostrava a marquinha do controle de "cada marquinha" (ex.: 50) ao lado de "marquinha 10"; agora cada um tem o próprio desenho;
- dose abaixo da primeira marquinha tinha a mensagem de "não cabe, a maior vai até 1 mL"; agora tem texto próprio;
- limite de 1 mL e da marca 1 conferido na marca como a tela mostra (1,00002 mL era recusado aparecendo como 100);
- concentração calculada passa pelos limites do campo (antes "0 mg/mL");
- quantidades abaixo de 0,001 mg não aparecem mais como "0 mg";
- marquinha quebrada não vira "puxe até a 10,4": vira "fica entre a marquinha 10 e a 11", com o número exato abaixo;
- legenda da seringa com 3 casas (mostrava "10,4 = 0,10 mL" ao lado de "0,104 mL");
- linha da tabela só destaca a marca igual à do resultado;
- aviso quando o volume não cabe na seringa de 30 ou de 50 unidades;
- campo de volume pedia "quanta água foi usada", contra o FAQ, que pede o volume final; agora "volume de líquido no frasco pronto";
- "a seringa de 30, 50 e 100 têm a mesma régua / cada risquinho vale 0,01 mL": a unidade é a mesma, o espaço entre risquinhos varia; o texto agora manda ler os números impressos;
- FAQ e texto avisam que caneta aplicadora não é seringa U-100;
- a metodologia dizia que não existe caminho inverso; agora lista a quarta fórmula (só com dose já prescrita);
- texto copiado leva "U-100", "não cai numa marquinha inteira" e "conferir com quem prescreveu";
- campo da marquinha não apaga mais o que foi digitado; "Prefiro não informar" duplicado saiu do seletor; nome do composto com número não vai para minúscula ("bpc-157").

**Pendente de decisão do Montinho (não mudei):**
1. Futebol competitivo: trocar 10,0 METs (Compêndio 2011) por 9,5 (Compêndio 2024). 90 minutos a 70 kg passariam de 1.105 para cerca de 1.045 kcal.
2. Conversor, título e H1 com "UI" ("Converta a Dose em mL e UI") enquanto a página ensina a nunca dizer "UI": proposta de título vai à parte (ATUAL / PROPOSTA / MOTIVO).
3. Conversor, lista de compostos com peptídeos sem registro (retatrutida, BPC-157, TB-500 e outros) ao lado do "puxe até": o farmacêutico sugere rever.
4. Futebol no celular: o resultado aparece uns 650 px abaixo do campo de minutos, depois de jogo, times, posição e frequência; mudar a ordem é decisão de layout.
5. Graduação das seringas: a afirmação nova ("em algumas, cada risquinho vale 2 unidades; em outras, meia") veio de fontes secundárias e de um catálogo da BD; vale conferir na embalagem de uma seringa vendida no Brasil.

**Resposta do Montinho (09/12/2026):** os itens 2, 3 e 5 do conversor ficam como estão por enquanto. Não reabrir na próxima volta da fila sem ele pedir.

### 08/12/2026: simulador de emagrecimento e calculadora de calorias no elíptico

Especialistas: nutricionista esportivo (simulador) e fisiologista do exercício (elíptico), os dois sem ver o código; engenheiro de QA no computador e no iPhone 13; revisor de código nos motores.

**Simulador de emagrecimento.** Fontes: Mifflin-St Jeor 1990 (PMID 2305711), Deurenberg 1991 (PMID 2043597), Hall 2011 (PMID 21872751: 39,5 MJ/kg de gordura = 9.440 kcal; 7,6 MJ/kg de massa magra = 1.816 kcal), Forbes (C = 10,4), Compêndio 2024 (musculação 02054 = 3,5; caminhada 17190 = 3,8). A tela não mostra TMB nem kcal; a nutricionista conferiu pela curva, que só bate se elas estiverem certas.

| Caso | Esperado | Mostrado |
|---|---|---|
| M 35a, 165 cm, 80→70 kg, sentada, 0x | TMB 1.495; gasto 1.869; plano 1.495; sem 4/8/12/26/52: 79,0 / 78,5 / 77,5 / 75,0 / 71,0; −5,1 kg em 6 meses | igual |
| M 18a, 150 cm, 50→45 kg (piso de 1.200) | 49,0 / 48,5 / 47,5 / 45,25; meta ≈ 6,5 meses | 49,0 / 48,5 / 47,5 / 45,5 (arredondamento); 6,5 meses |
| H 70a, 200 cm, 200→120 kg, trabalho físico, 6+ | 198 / 196 / 194 / 188 / 180; −11,83 kg em 6 meses | 198 / 196 / 194 / 188 / 180; −11,9 |
| H 30a, 180 cm, 85→84 kg, ativo, 3x | meta no dia 19 (~3 semanas), faixa 2 a 4 | "entre 2 e 4 semanas, por volta de 3" |
| H 45a, 185 cm, 150→110 kg, trabalho físico, 4x | 148,0 / 146,5 / 145,0 / 140,0 / 133,0 | igual |
| Caso 1 com 2.200 kcal informadas | 81,0 / 81,5 / 82,0 / 84,5 / 87,5 | igual (mas a barra dizia "−0,0 kg") |

Corrigido (com teste que trava):
- "1.8 dias por semana fogem do plano" virou "cerca de 1,8 dias"; com 100%, não diz mais "0 dias"; quando a curva sobe, não diz "a curva continua descendo";
- prazos com "1 semanas" e "0 semanas";
- barra "−0,0 kg" quando o peso sobe: mostra "+x kg";
- "as calorias informadas" para quem não informou;
- calorias abaixo do mínimo: a tela dizia "a partir do que você informou" com outro número; agora diz que usou o mínimo e quanto;
- cartão da meta aparecia depois da semana 12 mesmo chegando na 7, e com o peso arredondado diferente do topo;
- "a meta não chega… termina perto de 80,0 kg" com meta de 80,0 kg (arredondamento);
- manchete destacava a ponta otimista ("29 semanas ou mais — por volta de 10 meses") e saía "em entre 22 e 45"; agora o prazo central vem primeiro e a faixa entre parênteses;
- "2.000" e "2.500" kcal eram recusados (a mensagem escrevia "6.000"); meta 0 ou negativa recebia a mensagem de IMC;
- idade com teclado numérico (também no simulador de massa, no de fim de semana e no shape 12 semanas);
- "Por que passos e movimento do dia pesa tanto" e "O treino, dois ou três" fixo para quem marcou 0x ou 5x;
- FAQ: 77 mil kcal em 10 kg de gordura contra os 9.440 kcal/kg do próprio modelo; caminhada de 30 min "130 kcal" com 3,5 MET contra os 3,8 do modelo; mês de 4 semanas contra 4,345;
- metodologia: dias fora do plano descritos como "o que você comia antes", e o código usa a manutenção estimada (texto alinhado ao código; a mudança de modelo é proposta); piso descrito só para quem não informa calorias; todos os METs atribuídos ao Compêndio 2024 (corrida é ACSM, dança é 2011);
- retatrutida "17,3% com 4 mg" (é 17,1% em 48 semanas, PMID 37366315); "média de perda média" nas 4 linhas de medicamentos;
- Racette 2008 descrito como "pesando todos os dias… quem não perdia o fim de semana emagrecia" (o resumo fala de semanas amostradas e de a perda parar no fim de semana); corrigido também no "Meu shape em 12 semanas";
- Peppard 2000 era coorte (perda "previu" queda de 26%), não intervenção em quem tem apneia;
- "proteína em toda refeição; tire bebida calórica, o segundo prato" e "300 a 500 kcal com proteína alta" saíram (regra de não passar dieta); "um aluno que perde 6 kg parece ter perdido 10" saiu (soava promessa).

**Elíptico.** Fonte: Compêndio 2024 (02048 = 5,0; 02049 = 9,0), conta MET × 3,5 × kg ÷ 200 (ACSM). 19 casos e as 2 tabelas da página, todos iguais à tela.

| Caso | Esperado | Mostrado |
|---|---|---|
| 70 kg, 30 min, moderado | 183,75 → 185; líquido 147 → 145; 6,1/min | 185; 145; 6,1 |
| 30 kg, 1 min, moderado | 2,6 → 3 | 3 |
| 250 kg, 300 min, vigoroso | 11.812,5 → 11.815 | "11815" (sem milhar; corrigido) |
| 72,5 kg, 45 min, vigoroso | 513,8 → 515; líquido 455 | 515; 455 |
| 70 kg, 500 kcal | 81,6 min (moderado) / 45,4 (vigoroso) | 1 h 22 min / 45 min |

Corrigido (com teste que trava):
- kcal acima de mil sem ponto ("1135", "11815");
- "30,5" minutos mostrava "31 minutos" com a conta de 30,5: agora pede minutos inteiros;
- visor arredondado para 5 e percentual calculado sobre a estimativa sem arredondar (visor 141 contra 125 na tela saía "15% acima"); visor 10 a 27 vezes maior ainda dizia "é comum": agora pede para conferir o número;
- aviso de tempo longo aparecia duas vezes;
- "Na mesma sensação de esforço, elíptico e esteira ficam perto" ao lado de uma tabela com 62% de diferença;
- FAQ: "90 kg passa de 475 kcal" (dá 472,5); "a diferença é pequena" para 35% contra a bicicleta; intervalado com "2 minutos leves" calculados como moderados; "um quilo de gordura guarda 7.700 kcal" (é a regra por quilo perdido); "uma das opções mais indicadas para sobrepeso" sem fonte; METs da comparação de aparelhos sem origem (agora: Compêndio 2011 e 2024 e equação da ACSM);
- tabela do celular quebrava "≈ 330 / kcal"; data de revisão de 22/09 apesar da troca de MET em 28/11.

**Pendente de decisão do Montinho (não mudei):**
1. Simulador, dias fora do plano: o motor usa a manutenção estimada, não as calorias que a pessoa informou. Para quem informa 3.200 kcal com manutenção de 2.449, o "como estou" projeta 100,1 kg em 12 semanas, contra 101,7 kg se fossem as 3.200 todos os dias. Proposta: usar as calorias informadas nos dias fora do plano.
2. Simulador: "Firme" não muda nada para quem é sentado e treina pouco (o moderado já cai no repouso e o piso iguala os dois). Há aviso, mas o botão parece quebrado.
3. Simulador: meta perto de IMC 18,5 é aceita e a curva segue abaixo dela (caso de 170 cm e meta 54 kg chega a 52,0 kg na semana 12); os marcos de saúde (Magkos, Look AHEAD) aparecem para qualquer IMC, mas foram medidos em quem tem obesidade ou diabetes com sobrepeso. Proposta: parar a curva na meta quando ela está perto do piso e mostrar os marcos de saúde só a partir de IMC 25.
4. Simulador: fatores de rotina 1,25 / 1,4 / 1,55 / 1,7 sem fonte (o 1,25 fica abaixo da faixa sedentária da FAO/OMS, 1,40 a 1,69); β = 0,14 de Hall não foi conferido no apêndice (não abriu); Forbes 2000 citado é qualitativo, a fórmula é de Forbes 1987 / Hall 2007; SCALE "8,0% contra 2,6%" não confere com o resumo (8,4 contra 2,8 kg); "0,5% a 1% por semana" sem fonte.
5. Elíptico: esteira a 5 km/h com 10% usa Compêndio no plano + componente de inclinação da ACSM (8,1 MET, 295 kcal); a equação completa da ACSM dá 7,7 (280 kcal). Ergométrica forte em 8,8 vem do Compêndio 2011 (mesma pendência da bicicleta de 26/11).
6. Elíptico: o link da fonte "ACSM" (usado em 47 lugares) aponta para pacompendium.com; o site da ACSM não abriu neste ambiente para conferir um endereço novo.
7. Celular: o botão flutuante do WhatsApp do site cobre o cartão da meta e a linha da tabela do elíptico; no elíptico, o resultado fica abaixo da dobra depois de digitar. São mudanças de layout do site todo.

### 07/12/2026: simulador de ganho de massa muscular e calculadora de calorias no spinning

Especialistas: avaliador físico (ganho de massa) e fisiologista do exercício (spinning), os dois sem ver o código; engenheiro de QA em cada ferramenta (computador e iPhone 13); revisor de código nos dois motores.

**Ganho de massa.** Fontes: Mifflin-St Jeor, Compêndio (MET líquido), Iraki 2019 (10 a 20% de superávit, 0,25 a 0,5%/sem, 1,6 a 2,2 g/kg), Forbes 2000, Aragon, Hall 2011.

| Caso | Esperado | Mostrado |
|---|---|---|
| Homem, 22 anos, 178 cm, 60 kg, 3x, sentado | manutenção 2.076,9; +156→160 / +260 / +415→420 | 2.077; +160 / +260 / +420 |
| Mulher, 30 anos, 165 cm, 55 kg, 4x | 1.670,3; +130 / +210 / +330 | igual |
| Mínimo: 18 anos, 130 cm, 35 kg | 1.152,5; +90 / +140 / +230 | 1.153; igual |
| 0 treinos | 2.009,4; +150 / +250 / +400 | 2.009; igual |
| Treinos em 12 semanas, 3x, 75% e 90% | 27 e 32,4 | 27 e 32 |

Corrigido (com teste que trava):
- "6 meses: +-0,8 kg" quando o ganho é negativo: agora "−0,8 kg";
- quem está "perdendo peso" via o cenário de hoje com 1/4 da perda real (a mistura de consistência diluía o déficit): agora o cenário atual mantém o saldo inteiro;
- calorias digitadas com ponto de milhar ("2.500") eram recusadas pela própria mensagem que usa "6.000";
- proteína de 1,57 g/kg aparecia como "1,6 — abaixo da faixa de 1,6": agora classifica pelo número mostrado;
- rota: a meta aparecia arredondada a 0,5 kg (70,6 virava 70,5) e o cartão "Meta" ficava fora de ordem;
- "a meta não chega… perto de 60,0 kg" com meta de 60,0: agora mostra o valor exato e diz "a menos de meio quilo da meta";
- "em entre 2 e 8 semanas"; "Num ritmo controlado" com o ritmo mais rápido; "Ritmo neste cenário: Ritmo…"; "Peso parado ou caindo" com o peso subindo;
- "Escolha um ritmo abaixo para ver a curva subir" quando nenhum ritmo faz subir;
- "O que esperar pelo caminho" vazio quando nenhum marco é atingido;
- "intermediario" sem acento na metodologia e na mensagem do WhatsApp;
- diagnóstico fixava "150 a 250 kcal" quando o ritmo escolhido era maior: agora "10% a 20% a mais";
- Levine 1999 (conferido no resumo, PMID 9880251): o que variou dez vezes foi o ganho de gordura, não o gasto; Iraki: o conservador de 7,5% fica abaixo dos 10–20% e a página dizia que era "da faixa".

**Spinning.** Fonte: Compêndio 2011 (02011 a 02019, conferido no Tracking Guide oficial) e MET × 3,5 × kg ÷ 200.

| Caso | Esperado | Mostrado |
|---|---|---|
| 70 kg, 45 min, 130 W, 3x | 485,1 → 485; líquido 430; 351 kJ; 0,7 kg/mês | igual |
| 70 kg, 45 min, sem watts | 468,6 → 470; líquido 415 | igual |
| 150 kg, 90 min, 270 W, 5x | 3.307,5 → 3.310; 1.458 kJ; 8,6 kg | igual |
| 80 kg, 60 min, cada faixa | 295 / 405 / 570 / 740 / 925 / 1.175 | igual |
| 50 kg, 25 min, 130 W (borda) | 192,5 → 195 | 195 |

Corrigido (com teste que trava): "0,0 kg/mês" virou "menos de 0,1"; o visor aparece como digitado (351, não "350"); visor acima da estimativa não culpa mais os watts quando o trabalho nos pedais bate com o visor; "351 kJ ≈ kcal" ganhou o número; FAQ da OMS citada sem fonte e com conta errada (três aulas de 45 = 135 min, abaixo de 150 moderados): agora cita a OMS nas referências e usa a regra da atividade vigorosa; ergométrica de 90 a 100 W era "moderada" e o Compêndio diz "moderada a vigorosa"; texto compartilhado repetia "aula de spinning"; watts negativos recebiam "Use só números."

**Pendente de decisão do Montinho (não mudei):**
1. Spinning: a página usa o Compêndio 2011 (rotulado certo); a edição 2024 mudou as faixas e a aula passou de 8,5 para 9,0 MET (70 kg, 45 min, 130 W: 485 → 441 kcal).
2. Spinning: pela equação de pedalar do ACSM, o gasto depende sobretudo da potência e pouco do peso; a frase "quem pesa mais gasta mais do que o trabalho nos pedais sugere" exagera (de memória do especialista).
3. Spinning: título de 61 caracteres reprova o teste (45 a 58); falha antiga. Proposta de título vai como ATUAL/PROPOSTA/MOTIVO.
4. Ganho de massa: o fator de rotina (1,55 e 1,70) já costuma incluir exercício e é somado à musculação, ao cardio e aos passos (300 kg, 90 anos: 8.988 kcal/dia).
5. Ganho de massa: consistência padrão de 75% sem pergunta no formulário; o exemplo do texto usa 90%.
6. Ganho de massa: constantes não declaradas na metodologia (kcal por passo; o balanço sugere um efeito térmico do alimento); números sem fonte (cintura 1 a 2 cm/mês, creatina 1 a 2 kg de água, whey 100 a 130 kcal, "visível entre 2 e 3 meses"); Dansinger e Hall usados além do que estudaram.
7. Ganho de massa: sem aviso para IMC muito alto querendo ganhar peso; faixa de avançado (0,125 a 0,25%/sem) sem fonte.

### 06/12/2026: calculadora de calorias da dança e simulador "Quanto tempo para ter shape?"

Especialistas: fisiologista do exercício (dança) e avaliador físico (shape), os dois sem ver o código; engenheiro de QA em cada ferramenta (computador e iPhone 13); revisor de código nos dois motores.

**Dança.** Fonte: Compêndio de Atividades Físicas (guia oficial de códigos 1993/2000/2011/2024) e a equação MET × 3,5 × kg ÷ 200. Líquido com MET − 1; kg/mês = líquido × vezes × 52/12 ÷ 7.700.

| Caso | Esperado (bruto / líquido / kg por mês) | Mostrado |
|---|---|---|
| Forró, 70 kg, 60 min, 3× | 404,25 → 405 / 330 / 0,6 | igual |
| Salão lento, 30 kg, 10 min, 1× | 15,75 → 16 / 11 / 0,006 | 16 / 11 / "0,0" (agora "< 0,1") |
| Academia, 250 kg, 300 min, 4× | 10.237,5 → 10.240 / 8.925 / 20,1 | igual |
| Ballet ou jazz, 70 kg, 60 min, 1× | 367,5 → 370 / 295 / 0,2 | igual |
| Ballet fitness, 50 kg, 15 min, 2× | 82,69 → 83 / 70 / 0,1 | igual |
| Samba no pé, 82,5 kg, 45 min, 2× | 506,76 → 505 / 440 / 0,5 | igual |
| Academia, 150 kg, 180 min, 4× | 3.685,5 → 3.685 / 3.215 / 7,2 | igual |

Corrigido (com teste que trava):
- a página citava só o Compêndio 2011, mas o 6,3 do ballet fitness só existe na edição 2024: cada MET agora diz de qual edição vem, e a edição 2024 entrou nas referências (junto com Wishnofsky, da regra dos 7.700);
- rótulos que não existem no Compêndio: "dança social" virou "dança de salão rápida" (código 03030) e "dança vigorosa" virou "dança geral (discoteca, folclórica)", que é o nome do 7,8 de 2011;
- salsa saiu dos exemplos de "Forró e sertanejo": o Compêndio mede salsa (4,5 em 2011; 4,8 em 2024), e a página dizia o contrário;
- FAQs de zumba (o Compêndio 2011 não lista zumba; os valores eram da aeróbica), dança do ventre (4,5, mais perto do ballet em aula que do salão), samba e forró;
- "0,0 kg/mês no máximo" virou "< 0,1";
- peso "0.100" era lido como milhar e virava 100 kg (leitura de número compartilhada por 35 ferramentas): agora o milhar exige primeiro dígito diferente de zero.

**Shape.** Fontes: Kouri et al. 1995 (FFMI e normalização para 1,80 m), Deurenberg et al. 1991 (gordura pelo IMC) e Harty et al. 2019 (FFMI de atletas mulheres). O avaliador recalculou o que a página declara; fatores de consistência, frequência e fronteiras dos estágios são classificação interna, conferidos pelo revisor de código.

| Caso | Esperado (massa magra / FFMI normalizado / ganho no 1º ano, consistente) | Mostrado |
|---|---|---|
| Homem, 175 cm, 75 kg, 15%, do zero | 63,75 kg / 21,1 / 8,3 a 9,1 kg | 64 kg / 21,1 / "cerca de 8 kg" |
| Mulher, 165 cm, 60 kg, 25%, do zero | 45,0 kg / 17,4 / 3,3 kg | motor: 45,0 kg / 17,5 (usa 6,3 na normalização; o avaliador usou 6,1) |
| Homem, 180 cm, 90 kg, 12%, 7 anos ou mais | 79,2 kg / 24,4 / cerca de 0,4 kg | 79 kg / 24,4 / "+0 a +1 kg" |
| Homem, 178 cm, 79 kg, sem %G, 30 anos | gordura 20,6% / 62,7 kg / 19,9 | motor: 20,6% / 62,7 kg / 19,9 |
| Mulher, 150 cm, 40 kg, 15%, do zero | 34,0 kg / 16,9 / 2,5 kg | motor: 34,0 kg / 17,0 (mesma diferença de 6,3 contra 6,1) |
| Homem, 200 cm, 130 kg, 10%, 7 anos ou mais | 117 kg / 28,0 / zero | motor: 117 kg / 28,0, "já chegou", sem prazo |

Corrigido (com teste que trava):
- prazo com casa decimal de anos ("cerca de 0,5 ano", "0,5 a 2,5 anos", "1,5 anos" no slider): agora "6 meses", "1 ano e meio", "2 anos e meio"; some também o plural errado ("1 anos", "0,5 anos");
- "menos por ano do que antes" aparecia em todo marco depois do primeiro, mesmo quando o ganho por ano não tinha caído (aderência baixa): frase fixa removida;
- idade inválida digitada com "Não sei" marcado continuava valendo depois de o campo sumir, e a pessoa ficava presa em "Idade entre 16 e 80 anos" sem campo de idade na tela: a idade só conta quando o campo está visível;
- quem já está no teto via "+0 a +0 kg de massa magra no total": agora "menos de 1 kg";
- citação "Fields et al., J Sports Sci, 2019" não existe: o artigo é Harty et al., J Sports Sci, 2019 (PMID 31238804);
- o modelo de McDonald é dado em quilos por ano, e a página apresentava os percentuais como se fossem dele: agora "adaptado do modelo prático de Lyle McDonald".

**Pendente de decisão do Montinho (não mudei):**
1. Dança de academia e samba no pé usam 7,8 (dança geral, 2011); na edição 2024 o mesmo código virou "dança vigorosa" com 9,8 (70 kg em 1 h: 720 kcal em vez de 575). Manter 7,8 é defensável e agora está rotulado; trocar é mudança de referência.
2. Salsa, valsa e gafieira: a edição 2024 tem salsa com par (4,8) e valsa recreativa (6,0); hoje a valsa está em 3,0 e a salsa não tem botão.
3. Minutos da dança aceitam decimal ("45,5" calcula com 45,5 e mostra "46 minutos"): aceitar só inteiro?
4. Shape, estágio só pelo FFMI: quem nunca treinou sai "Treinado" ou até "Musculoso", e o exemplo da página chega a "Avançado em 1 ano a 2 anos e meio" partindo do zero, o que contradiz a FAQ ("leva alguns anos").
5. Shape, mulheres: ritmo pela metade do percentual (dá cerca de 1/3 do ganho do homem em kg), normalização de Kouri (feita só com homens) soma mais de 1 ponto em quem tem 1,62 m, e a mulher média que nunca treinou sai "Atlético".
6. Shape, referência 26 do cenário "muito bem executado" não tem fonte (Kouri sustenta só o 25).
7. Shape, conta mensal composta: a página diz 14% no 1º ano e o motor dá 14,9% (o exemplo "9 kg" depende disso).
8. Shape: o mesmo nível aparece com dois prazos na mesma tela (bloco da referência e bloco do próximo estágio usam cenários diferentes); "Ser mais consistente" recalcula também o passado e pode reduzir a projeção; idade em branco vira 30 sem a tela dizer.
9. `FECHAMENTO_COMPARACAO` ("É impossível dar errado") é a única frase com tom de promessa na tela; é o texto da casa, fica o registro.

### 05/12/2026: calculadora de calorias da musculação e calculadora de corrida

Especialistas: dois fisiologistas do exercício (cada um só com a página e o Compêndio 2024 / equação da ACSM), QA no navegador (computador e iPhone 13) para cada ferramenta e um revisor de código.

**Contas refeitas:**

| Ferramenta | Caso | Esperado | Mostrado |
|---|---|---|---|
| Musculação | 70 kg, 60 min, tradicional | 257,25 kcal | 255 |
| Musculação | 72,5 kg, 45 min, pesado | 285,5 kcal | 285 |
| Musculação | 150 kg, 120 min, circuito | 1.827 kcal | 1.825 |
| Musculação | 85 kg, 500 kcal, circuito | 58 min | 58 minutos |
| Musculação | 1 kg, tradicional, 70 kg | 29 h 56 min | 29 h 56 min |
| Corrida | 70 kg, 10 km a 5:30 | 767,4 kcal; 55:00; 10,9 km/h | 765; 55:00; 10,9 |
| Corrida | 80 kg, 45 min a 6:00 | 7,5 km; 663 kcal | 7,5 km; 665 |
| Corrida | 70 kg, 5 km a 6:00 | 385,9 kcal; maratona 4:13:10 | 385; 4:13:10 |
| Corrida | 75 kg, 10 km a 6:00, 10% | 1.166 kcal; 14,8 MET | 1.165; 14,8 |

**Corrigido (testes em `scripts/corrida-test.ts` e no novo `scripts/musculacao-test.ts`):**
- Corrida: o botão "Maratona" não calculava desde 03/12 (a leitura de número passou a tratar "42.195" como 42 mil); o campo de km agora lê ponto como decimal e o botão grava "42,195". Pace e km calculados passam pelos limites (5 km em 1 min dava 600 km/h e 700 kcal), com aviso. Teclado do pace com vírgula. "O gasto sobe pouco mais de -4%" virou "praticamente não muda (varia 4%)". METs do Compêndio citados com os valores de 2024 (8,5 / 9,3 / 11,8), não os de 2011, e a fonte deixa de dizer "6,5 METs a 8 km/h". "Exatamente 1 kcal por quilo por km" só aparece quando vale (corrida no plano). "A mesma distância custa quase o mesmo" saiu (corrida gasta 38% mais). Milhar nas kcal e "/km" no compartilhar.
- Musculação: milhar nas kcal (tela, frase, compartilhar e WhatsApp); "1 h … representa"; "por minuto, o cardio contínuo ganha" virou "a corrida ganha; a caminhada fica acima só do tradicional"; "o maior é o circuito" só entre os três tipos da calculadora; o líquido do circuito entra para "os dois" ter referência; saiu "o Compêndio mediu a sessão inteira" (sem fonte); parênteses duplos.

**Espera decisão do Montinho:**
- Corrida abaixo de 8 km/h: a calculadora troca para a tabela da caminhada (5,5 METs) e o gasto cai 57% de 7:30 para 7:31/km. Para quem trota a 7–8 km/h, o Compêndio 2024 dá 7,8 METs (código 12029). Proposta: manter a equação da corrida até cerca de 6,4 km/h, ou usar o Compêndio nesse trecho.
- Corrida, campo de tempo só em minutos ("45:30" e "1:05:00" são recusados). Proposta: aceitar h:mm:ss.
- Musculação, corrida a 8 km/h na comparação: 8,62 METs pela equação da ACSM, sem fonte na tabela; o Compêndio 2024 dá 8,5 (12030). Proposta: citar a ACSM ao lado ou usar 8,5.
- Musculação, modo "quanto tempo": sem teto (30 kg e 3.000 kcal dão 27 h 13 min). Proposta: mesmo limite de 300 min do outro modo, com aviso.

### 04/12/2026: calculadora de calorias da natação e calculadora de passos

Especialistas: dois fisiologistas do exercício (cada um só com a página e o Compêndio 2024 / Paluch, Ding, Tudor-Locke), QA no navegador (computador e iPhone 13) para cada ferramenta e um revisor de código.

**Contas refeitas:**

| Ferramenta | Caso | Esperado | Mostrado |
|---|---|---|---|
| Natação | 80 kg, crawl leve, 40 min | 324,8 kcal; líquido 268,8; 0,3 kg/mês (2×) | 325; 270; 0,3 |
| Natação | 80 kg, crawl leve, 25 min + 15 na borda | 230,3 kcal | 230 |
| Natação | 72,5 kg, borboleta, 45 min + 10 na borda | 805 kcal (790 só nadando) | 805; tabela 790 |
| Natação | 250 kg, borboleta 180 min + 120 na borda | 11.550 kcal; líquido 10.240 | 11.550; 10.240 |
| Natação | tabela de 1 h, 70 e 80 kg | 1.015/1.160 … 425/485 | iguais |
| Passos | 10.000 passos, 70 kg, moderado | 100 min; 465,5 kcal; 8,3 km | 1 h 40 min; 465; 8,3 |
| Passos | 6.000 passos, 70 kg, moderado | 60 min; 279,3 kcal; 5 km | 1 h; 280; 5 |
| Passos | 8.000 passos, 72,5 kg, leve, passada 72,5 cm | 94 min; 5,8 km | 1 h 34 min; 5,8 |
| Passos | 60.000 passos, 250 kg, rápido, passada 120 | 72 km; 10.955 kcal | 72; 10955 (agora 10.955) |
| Passos | tabela de kcal (50 células) | 3,8 MET × 3,5 × kg ÷ 200 × passos ÷ 100 | iguais |

**Corrigido (testes em `scripts/natacao-test.ts` e no novo `scripts/passos-test.ts`):**
- Natação: "Se os 1 h tivessem sido…" virou "Se todo esse tempo (1 h)…"; o texto de compartilhar e o do WhatsApp citam a borda quando ela entra no total; "quase o dobro" virou a razão calculada (1,7); "600 kcal por aula" só nadando a aula inteira em ritmo de treino; "Nado livre, de lazer" virou "Natação de lazer, sem contar voltas" (nado livre é o crawl); kg/mês abaixo de 0,05 aparece como "< 0,1"; Wishnofsky nas fontes.
- Passos: "Faltam cerca de 0 passos" não aparece mais (arredonda para cima na centena); kcal com ponto de milhar no cartão e na tabela; "cerca de 1 dia"; "< 0,1 km"; a mensagem de erro some ao corrigir o campo; passos só inteiros; o limite mínimo vem da constante; ressalva de que demência e quedas têm evidência mais fraca no Ding 2025.

**Aprovado e aplicado no mesmo dia ("Pode seguir"):** os dois itens de passos abaixo: o "1 kg" passou a usar o gasto líquido (10.000 passos a 70 kg: 17 → 22 dias; FAQ de ~165 mil para ~224 mil passos) e o km sem passada usa 70 cm (10.000 passos: 8,3 → 7 km). O tempo e as kcal continuam saindo da cadência do ritmo.

**Espera decisão do Montinho (antes de 04/12, histórico):**
- Passos, "dias para 1 kg" e o FAQ "quantos passos para perder 1 kg": usam gasto bruto (inclui o repouso); a natação usa líquido. Com líquido, 10.000 passos a 70 kg passam de ~17 para ~22 dias, e 1 kg de ~165 mil para ~224 mil passos.
- Passos, km sem passada: sai do ritmo, o que equivale a passada de 78 a 87 cm; a própria página trata 70 a 80 cm como típico e diz "10.000 passos ≈ 7 km". Opções: padrão de 70 cm ou pedir a altura (0,413/0,415 × altura).
- Natação: título com 60 caracteres (o teste pede 45 a 58); proposta de título a fazer junto.
- Pontos menores: crawl "forte" usa o 18230 (9,8) e não o 18280 (10,5); falta opção de crawl médio (8,0); costas e peito recreativos (4,8 e 5,3) existem no Compêndio.

### 03/12/2026: calculadora de whey e calculadora de polichinelos

Especialistas: nutricionista esportivo (whey, só página, Morton 2018 e ISSN 2017), fisiologista do exercício (polichinelos, só página e Compêndio 2024), QA no navegador (computador e iPhone 13) e revisor de código.

**Contas refeitas:**

| Ferramenta | Caso | Esperado | Mostrado |
|---|---|---|---|
| Whey | 80 kg, ganhar, treina; come 125; rótulo 30/24 | meta 160; falta 35; 43,75 → 44 g; 1,46 porção | 160; 35; 44 g; 1,46 |
| Whey | 40 kg, manter, não treina; come 0; rótulo 30/18 | meta 32; 53,3 → 53 g; 1,78 porção | 32; 53 g; 1,78 |
| Whey | 150 kg, emagrecer, treina; come 200; rótulo 30/27 | meta 330 (faixa 240–330); 144 g; 4,81 porções | 330; 144 g; 4,81 |
| Whey | 70 kg, ganhar; come 150 | meta 140; falta 0 | 140; 0 ("já atinge") |
| Whey | pacote 900 g, R$ 120, 30/24, dose 44 g | R$ 0,133/g; R$ 4,00 a porção; R$ 4,17 por 25 g de proteína | R$ 0,133; R$ 4,00; R$ 4,17 |
| Whey | comparador 30/24 R$ 120 x 30/27 R$ 150 (900 g) | A R$ 4,17 x B R$ 4,63 por 25 g | iguais |
| Polichinelo | 70 kg, 100, moderado | 14,97 kcal; 2,22 min | 15 kcal; 2 min |
| Polichinelo | 30 kg, 1, leve | 0,06 kcal; 2 s | "menos de 1 kcal" (antes "0 kcal") |
| Polichinelo | 250 kg, 10.000, moderado | 5.347 kcal; 222 min | 5.345 kcal; 3 h 42 min |
| Polichinelo | 70 kg, meta 100 kcal, moderado | 14,84 min; 668 | 15 min; 670 |
| Polichinelo | 70 kg, 30 min de caminhada moderada | 128,6 kcal; 859 | 130 kcal; 860 |
| Polichinelo | 72,5 kg, "1.000", moderado | 155,1 kcal; 22,2 min | 155 kcal; 22 min (antes: 1 polichinelo, 0 kcal) |

**Corrigido (com teste em `scripts/whey-test.ts` e `scripts/polichinelo-test.ts`):**
- Leitura de número (usada pelas calculadoras do site): "1.000", "1.800" e "R$ 1.299,90" passam a ser milhar; "72.5" continua decimal.
- Polichinelos: quantidade digitada aparece como foi digitada (125 não vira 130); MET com vírgula; ponto de milhar nos cards, na frase e no limite; peso 72,5 não vira 73; "quase o dobro" → "cerca de uma vez e meia"; o texto não diz mais que "não existe uma terceira medição" (existe a calistenia moderada 02022, sem polichinelo); polichinelo nomeado só na entrada vigorosa; cadência inválida esconde o resultado; singular e "menos de 1 kcal"; tempo da metodologia sai da quantidade mostrada.
- Whey: 2,0 g/kg não é mais "o meio da faixa"; "Usar este valor" não confirma estimativa acima de 400 g (nem dispara o evento); "outros" inválido avisa; plurais de medida, dia e semana; "40,5 g" com vírgula; "esse 1 g" e "1 g fornece"; comparador abaixo de 1% diz "praticamente iguais"; aviso no inverso fora de 1–500 g e no comparador com dado impossível.

**Espera decisão do Montinho:**
- Whey, "emagrecer com treino": usa 1,6–2,2 g/kg com referência 2,2 e atribui à ISSN, mas a faixa da ISSN é 1,4–2,0 (e 2,3–3,1 g/kg de massa magra em déficit); 1,6–2,2 é do Morton. Proposta: manter os números e trocar a fonte e o texto para "faixa de Morton, no topo por causa do déficit".
- Polichinelos, MET do moderado: 5,5 (interpolação) ou 3,8 (02022, calistenia moderada, sem polichinelo nos exemplos). Mudar baixa cerca de 30% todos os números do ritmo padrão.
- Polichinelos, caminhada moderada (5 km/h): 3,5 (Compêndio 2011) ou 3,8 (17190, Compêndio 2024, já usado na Calculadora de Caminhada).
- Pontos menores para decidir junto: cadências (30/45/60 por minuto) sem fonte; os modos "Quantos polichinelos" e "Quanto tempo" fazem a mesma conta; no modo calorias, cadência maior diminui o gasto da mesma quantidade (o MET fica preso à intensidade).

### 28/11/2026: calculadora de calorias da escada e substituição de alimentos (Troca Certa)

Especialistas: fisiologista do exercício (escada, só página e Compêndio), nutricionista esportiva (Troca Certa, só página e TACO), QA no navegador (computador e iPhone 13) e revisor de código.

**Contas refeitas:**

| Ferramenta | Caso | Esperado | Mostrado |
|---|---|---|---|
| Escada | 70 kg, 2 andares × 4, passo do dia a dia, desce a pé | 18,6 kcal; líquido 13,7; mês (5×) 297,3 | 19; 14; 297 |
| Escada | 70 kg, treino 5 × 10, desce a pé | 132,7 kcal; 18,3 min; mês 2.388,6 | 135; 18 min; 2.389 |
| Escada | 30 kg, 10 andares, elevador | 6,3 kcal; mês 102,4 | 6; 102 |
| Escada | 250 kg, 10 andares, elevador | 52,5 kcal; mês 853,1 | 53; 853 |
| Escada | 70 kg, 60 andares, treino, desce a pé, todo dia | 159,3 kcal; 22 min; mês 4.013 | 160; 22 min; 4.013 |
| Troca | 100 g arroz cozido → batata-doce cozida | 152,7 → 150 g; 115 kcal | 150 g; 115 kcal |
| Troca | 100 g frango grelhado → ovo cozido | 240,6 → 240 g; 350 kcal | 240 g; 350 kcal |
| Troca | 50 g pão francês por calorias → arroz | 117 → 120 g | 120 g |
| Troca | 1.000 g arroz → pão francês | 478,8 → 480 g | 480 g |
| Troca | 50 g arroz cru → batata-doce crua | 139,7 → 140 g | 140 g |

**Corrigido (com teste em `scripts/escada-test.ts` e `scripts/equivalencia-test.ts`):**
- Escada: cartão do mês e compartilhar dizem "líquidas"; frase da descida usava a descida bruta dentro do total líquido (70 kg, 2×4: "7 delas" → ~5).
- Escada: "quase o mesmo por andar" virou "cerca de 22% a mais"; alerta acima de 1 h de escada por dia; andares e subidas só inteiros ("1.000" é milhar, cai no limite); "1 andar"; "menos de 10 g" no lugar de "até 0 g"; ajuda diz o que falta quando só o peso foi preenchido; "0 delas na descida" some.
- Escada: Wishnofsky (7.700 kcal/kg) nas fontes; descida e "100 degraus" vêm das constantes (~6 andares com 17 degraus).
- Troca: troca direta respeita o teto do grupo do destino (150 g de frango por iogurte dava 1.180 g; whey por feijão, 1.610 g).
- Troca: biscoito, bolo, açúcar e bebidas saem do grupo de carboidratos (biscoito recheado e açúcar viravam arroz).
- Troca: "1.000" g é milhar (era 1 g); "1e3" e "0x64" recusados; gramas com vírgula decimal ("9,5 g"); valor inválido não mostra mais a conta antiga; busca acha "Arroz branco cru"; textos da página (arredondamento de meio grama, itens pesados secos, "Arroz branco cru").

**Decidido pelo Montinho em 28/11 ("Pode corrigir tudo") e aplicado no mesmo dia:** escada passou para o Compêndio 2024 (17133 = 4,5; 17134 = 9,3; 17070 = 3,5; por andar, 70 kg: 1,65 e 1,90 kcal; o ritmo de treino gasta ~15% a mais por andar); elíptico moderado corrigido de 6,0 para 5,0 METs (02048), com o artigo `eliptico-emagrece` refeito pelo Compêndio (updatedAt 28/11); artigo `subir-escada-emagrece` com os números novos (updatedAt 28/11); convite "Montar meu cardápio" trocado por "Abrir a tabela de alimentos"; medidas estranhas excluídas (abacate em colher de sopa, lentilha em escumadeira, batata-doce em concha, patinho em fatia, banana-nanica em fatia).

**O que estava pendente:**
1. Escada: os METs da escada são do Compêndio 2011 (4,0 / 8,8), e o simulador e a caminhada usam o de 2024. Pelo 2024 (17133 = 4,5; 17134 = 9,3), o andar sobe de 1,47 para 1,65 kcal (passo) e de 1,80 para 1,90 (treino), para 70 kg. Proposta: passar para 2024 e citar os códigos.
2. Elíptico (fora da auditoria de hoje): `lib/eliptico.ts` usa 6,0 METs para esforço moderado, mas o Compêndio 2024 dá 5,0 (02048); o 6,0 é do código seguinte (02050). Superestima uns 20% em toda a calculadora do elíptico e no FAQ da escada.
3. Troca: o convite "Montar meu cardápio" depois do resultado esbarra na regra de não sugerir cardápio.
4. Troca: medidas caseiras estranhas não conferidas na POF (abacate 1 colher de sopa = 45 g, lentilha em escumadeiras).

### 27/11/2026: calculadora de calorias pulando corda e calculadora de calorias da caminhada

Especialistas: fisiologista do exercício (só a página e o Compêndio, sem código), QA no navegador (computador e iPhone 13) e revisor de código.

**Contas refeitas (70 kg salvo indicação; kcal/min = MET × 3,5 × kg ÷ 200):**

| Ferramenta | Caso | Esperado | Mostrado |
|---|---|---|---|
| Corda | moderado, 10×30 s / 60 s | 86,6 kcal | 87 |
| Corda | moderado, 15×60 s / 45 s, 3× | 233,5 kcal; 0,34 kg/mês | 235; 0,3 |
| Corda | 30 kg, 1×60 s (mínimo) | 6,2 kcal | 6 |
| Corda | 250 kg rápido, 1×60 s (máximo) | 53,8 kcal | 54 |
| Corda | 1×1.800 s moderado | 433,6 kcal | 435 |
| Caminhada | 30 min moderado (3,8 MET) | 139,6 kcal | 140 |
| Caminhada | 30 kg / 250 kg, 30 min | 59,9 / 498,8 | 60 / 500 |
| Caminhada | 10.000 passos moderado | 465,5 kcal; 8,3 km | 465; 8,3 km |
| Caminhada | meta 300 kcal moderado | 64,4 min | 1 h 4 min |
| Caminhada | 95 kg, 6 km/h, 9%, 45 min | 705,5 kcal | 705 |

**Corrigido (com teste em `scripts/corda-test.ts` e `scripts/caminhada-test.ts`):**
- `formataTempo` (`lib/polichinelo.ts`, usado por várias calculadoras) mostrava "1 h 60 min" e "60 minutos"; agora arredonda antes de separar as horas.
- Caminhada: "Como calculamos" citava a faixa do botão de ritmo, não a da velocidade digitada; abaixo de 4 km/h dizia "interpolado" quando o valor fica preso na ponta.
- Caminhada: kcal sem ponto de milhar (cartão, frase, compartilhar, WhatsApp).
- Caminhada: modo passos mostrava distância; agora mostra a cadência usada.
- Caminhada: "a distância também quase dobra" virou "cresce mais de 60%".
- Caminhada: passos e meta aceitam "10.000" e "10 000".
- Caminhada: velocidade digitada inválida não mostra mais o resultado do ritmo como se fosse o dela.
- Corda: descanso vazio com 1 bloco vale 0; com mais blocos, a tela diz que falta.
- Corda: aviso acima de 1 h pulando (o QA chegou a 167 kg/mês sem aviso).
- Corda: "1.800 segundos" com ponto; FAQ diz que a corrida a 10 km/h (385 kcal) sai da equação da ACSM, a mesma da calculadora de corrida (o fisiologista esperava o Compêndio 2024, 9,3 MET, cerca de 340).

**Decidido em 27/11 (o Montinho deixou a escolha para o bom senso da auditoria) e aplicado no mesmo dia:** opção B no item 1 (valor da faixa do Compêndio, sem interpolar) e correção do item 2 pelo Compêndio 2024 (2,3 METs abaixo de 3,2 km/h; 2,8 de 3,2 a 3,8 km/h). O 12-3-30 para 70 kg foi de 315 para 320 kcal (plano de 135 para 140) e o artigo `caminhada-na-esteira-inclinada` foi atualizado com os números novos (updatedAt 27/11). Teste em `scripts/caminhada-test.ts` trava cada faixa.

**O que estava pendente:**
1. Esteira: o MET no plano é interpolado também dentro das faixas do Compêndio (4,8 km/h dá 3,6 MET, o Compêndio dá 3,8). Diferença de até cerca de 19 kcal em 30 min. Opção A: manter e dizer na página que interpola dentro da faixa. Opção B: usar o valor da faixa.
2. Abaixo de 4 km/h o MET fica em 3,0; o Compêndio 2024 dá 2,3 abaixo de 3,2 km/h e 2,8 entre 3,2 e 3,9. A 3 km/h a página superestima cerca de 26 kcal em 30 min.

### 26/11/2026: calculadora de calorias na bicicleta e calculadora de creatina

Primeira rodada. Especialistas: fisiologista do exercício (bicicleta) e nutricionista esportivo (creatina), cada um refazendo as contas sem ver o código; engenheiro de QA no navegador (computador e iPhone 13); revisor de código nos dois motores.

**Bicicleta.** Fonte da conta: MET × 3,5 × kg ÷ 200 (ACSM) com os METs do Compêndio de Atividades Físicas (rua, trilha, subida e trabalho conferidos com a edição 2024; ergométrica e spinning pela escada de 2011, como a página declara). 39 casos refeitos à mão (rua, ergométrica por esforço e por watts, ida e volta do trabalho, fronteiras de faixa): nenhum acima de 1 kcal de diferença.

| Caso | Esperado | Mostrado |
|---|---|---|
| 70 kg, 20 km/h, 45 min | 441 kcal | 440 |
| 40 kg, 10 km/h, 30 min | 73,5 | 74 |
| 150 kg, 30 km/h, 60 min | 1.890 | 1.890 |
| 70 kg, ergométrica 201 a 270 W, 45 min | 771,8 | 770 |
| 70 kg, trabalho, 12 km, 45 min, 5 dias | 750/dia, 3.750/semana | igual |

Corrigido (com teste que trava):
- parado maior ou igual ao tempo total era cortado em silêncio (resultado de 72 kcal com 45 min parado em 45): agora a tela avisa;
- modo trabalho aceitava 300 km em 5 min (3.600 km/h): agora valida a velocidade média;
- FAQ de 30 minutos dizia "pouco mais da metade" para um número que é 72% do outro: agora mostra o número da conta;
- FAQ de 1 kg usava o gasto bruto e o "kg por mês" da calculadora usa o líquido: agora as duas usam a mesma base, dita no texto;
- watts decimais saíam com ponto e km do mês sem separador de milhar.

**Creatina.** Fonte: posição da ISSN (Kreider et al., 2017): manutenção 0,03 g/kg limitada a 3 a 5 g, saturação 0,3 g/kg por 5 a 7 dias. Mais de 40 casos (pesos de 30 a 250 kg, massa magra, pote, custo, comparador, limites e entradas inválidas): nenhum acima de 0,1 g.

| Caso | Esperado | Mostrado |
|---|---|---|
| 70 kg | 2,1 g, piso 3 g; saturação 21 g | 3 g; 21 g |
| 116,7 kg | 3,501 g, arredonda para 4 g | 4 g |
| 150 kg | 4,5 g, arredonda para 5 g; saturação 45 g | 5 g; 45 g |
| 80 kg, 12% de gordura | 70,4 kg × 0,075 = 5,28 g, vira 5,5 g | 5,5 g |
| Pote 300 g, 70 kg, com saturação | (300 − 105) ÷ 3 + 5 = 70 dias | 70 dias |

Corrigido (com teste que trava):
- 200 e 250 kg: "arredonda para 5 g" era corte no teto da faixa; agora o texto diz isso;
- 45% de gordura: o texto afirmava "bastante músculo" só porque a dose passou de 3 g; agora fala da massa magra sem essa conclusão;
- FAQ "mulher precisa de menos": 60 kg com 28% dá 3 g, igual à referência pelo peso, e o texto dizia "chega a menos";
- dosador: "0 medidas" (3 g com medida de 20 g) virou "menos de meia medida", e a tela mostra os gramas equivalentes;
- pote com saturação avisa que conta 5 dias, o mínimo da faixa de 5 a 7;
- o fator 0,1 g/kg aparecia com duas origens contraditórias na mesma página; ficou só o que a página sustenta.

**Pendente de decisão do Montinho (não mudei):**
1. Escada de watts da ergométrica: usa o Compêndio 2011 (101 a 160 W = 8,8 MET; 201 a 270 W = 14,0) e a edição 2024 dá valores menores (101 a 125 W = 6,8; 126 a 150 W = 8,0). A página avisa que é proposital, para bater com a calculadora de spinning. Trocar é decisão de referência.
2. Última faixa de rua (26 a 60 km/h, 12 MET): o Compêndio 2011 tem uma entrada acima de 20 mph (cerca de 32 km/h) com 15,8 MET. A especialista não conseguiu confirmar; vale conferir a fonte antes de decidir.
3. Saturação da creatina sem teto: 0,3 g/kg dá 45 g/dia em 150 kg e 75 g/dia em 250 kg. A conta bate com a fórmula declarada, mas é muito acima do que os protocolos costumam usar; vale decidir se entra um aviso ou um teto.
4. Fontes não verificadas: Gann 2015 (0,075 g/kg de massa magra), Candow 2015 e Cribb 2007 (0,1 g/kg) não puderam ser abertas; a atribuição precisa vem de memória. Os PMIDs do código precisam ser conferidos um a um.
5. Aceitos como estão: a porção da saturação arredondada a 0,5 g (4 porções de 5,5 g somam 22 g para uma dose de 21 g, "cerca de"); o salto de 3,5 para 5,8 MET entre 11 e 12 km/h; limites de 600 minutos na bicicleta (aceita 41 h por semana).

### 26/12/2026 — pendências da auditoria de 25/12 (autorizadas pelo Montinho)

- **Academias com diária:** o Montinho liberou os sites das academias no ambiente e as 9 ofertas externas foram relidas na fonte oficial (HTML guardado só na sessão). Mudou: Ironberg (o day pass é comprado pelo site da unidade, com 7 dias para usar; não há mais respaldo para "na recepção, no dia"), BlackSheep experimental (a página de Alphaville virou HYROX), Tecfit (o site chama de "experiência"), CrossFit Barueri e Fábrica Premium (agendamento pelo WhatsApp, não pelo site), G13 (agendamento confirmado), Scelta (aula experimental está no site oficial, sem modalidade nem valor; segue fora da lista). Smart Fit: a central de ajuda não abriu (verificação de navegador, não contornada); segue não confirmada. Preço continua só na Arena 18 (decisão de 18/11); os sites da NitroGym, Ironberg e BlackSheep publicam valor, o que fica como proposta.
- **Comparador de exercícios:** linha "Ênfase" na tabela e nas principais diferenças (parte de cima do peitoral no inclinado, braquial na martelo, dorsais × meio das costas, lombar sustentando o tronco). Camada só do comparador: a base de músculos da calculadora de volume não mudou. Testes em `scripts/comparador-test.ts`.

### 26/12/2026 — Potencial Natural e Mata a Vontade

**Potencial Natural** (`lib/potencial.ts`, teste `scripts/potencial-test.ts`). Avaliador físico sem ver o código, QA e revisor.

| Caso | Esperado (à mão) | Tela |
|---|---|---|
| H 1,78 m, 80 kg, 15% | magra 68,0; FFMI 21,6; faltam 10,8 kg; 92,7 kg | igual |
| M 1,65 m, 62 kg, 24%, 1 a 3 anos | FFMI 18,3; faltam 10,2 kg; 0,31 a 0,62 kg/mês | igual |
| H 1,95 m, 95 kg, 12% | FFMI 21,0 (bruto 22,0); faltam 15,1 kg | igual |
| H 1,55 m, 60 kg, 12% | FFMI 23,6 (bruto 22,0); faltam 3,5 kg | igual |
| H 1,80 m, 72,9 kg, 10% (borda x,x5) | FFMI 20,25 → 20,3; faltam 15,4 kg | igual |
| H 1,80 m, 89,9 kg, 10%, mais de 3 anos | faltam 0,1 kg; 0,2 a 0,4 mês | "entre 0 meses e 0 meses" (agora "menos de 1 mês") |
| H 1,80 m, 92 kg, 12% | faltam 0,04 kg | "ainda cabem 0,0 kg" (agora "na referência") |

Corrigido: fronteira da referência pelo número exibido; `fraseDoPrazo` (sem "0 meses", pontas iguais viram uma, ponta lenta acima de 5 anos vira "mais de cinco anos", "de X a Y"); trava de plausibilidade (FFMI fora de 10 a 32 pede para conferir os campos); nota e leitura próprias para mulher; FFMI acima do que as fontes mediram (26 homem, 25,5 mulher) pede para conferir a gordura em vez de elogiar; nota de tempo por nível; "gramas por mês, não em quilos" ao lado de kg/mês; "Seu FFMI (normalizado)"; altura e ritmo com duas casas; erro de campo anunciado (`role="status"`, `aria-invalid`); frase dos "dois anos" (6,0 kg são 8 a 16 meses no modelo); FAQ da normalização (o bruto favorece quem é mais alto). Fonte feminina: o PMID 30893018 é de Blue et al. (266 atletas, média 16,9, 13,3 a 25,5), não "Fields et al."; o percentil 97,5 de 23,9 é de Harty et al. (PMID 31238804), agora citado; a frase "a maioria das modalidades de força fica entre 20 e 22" saiu.

Espera decisão: referência feminina 22 (sem estudo que a dê; a página agora diz que é escolha dela); correção de altura e taxas de Aragon aplicadas a mulheres; taxa como % do peso total (peso e gordura altos inflam o ritmo: 110 kg e 35% dá 1,1 a 1,65 kg/mês "perto da referência"); link de Aragon é a home, sem edição; cortes 0,94 e 0,80 da leitura sem fonte; "ainda cabem" e "limite" no vocabulário; resultado abaixo da dobra no celular (sem rolagem automática porque calcula ao digitar).

**Mata a Vontade** (`lib/mata-vontade/`, teste `scripts/mata-vontade-test.ts`). Nutricionista sem ver o código, QA (cerca de 700 fluxos, as 40 receitas) e revisor.

| Receita | Esperado (TACO e rótulo, à mão) | Tela |
|---|---|---|
| Mousse de morango | 117 kcal, 15,9 g | 115, 16 g |
| Milkshake proteico | 320 kcal, 31,5 g | 320, 30 g |
| Brigadeiro na medida | 202 kcal, 16,2 g | 200, 15 g |
| Bolo de forma (1 de 6) | 178 kcal, 15,1 g | 170, 14 g |
| Bombom de paçoca (1 de 2) | 267 kcal, 15,3 g | 270, 15 g |
| Bolo de caneca vulcão | 284 a 301 kcal | 280 (−7% no pior caso) |
| Cookie de air fryer | 345 kcal só com 10 g de chocolate | 350; a receita dizia "gotas" (agora "10 g") |

Corrigido: nomes "sem whey" em receitas com whey; chips Lactose e Vegano só aparecem se houver receita (hoje não há); `trocaPermitida` (pão sob glúten, granola sob castanhas); `titulos` ("Melhor match" só no maior match, senão "Com vídeo da receita"; "Mais rápido" só se for mais rápido; "Mais proteína" e "Menos calorias" decididos e rotulados pelo número do cartão); chip "o original" em paçoca e doce de leite; equipamento todo desmarcado filtra; temperatura de um doce não derruba o outro; `interpretar` ("vontade de mousse de chocolate" é mousse, "bolo com chocolate" é bolo, "biscoito salgado" é salgado); "é na chocolate"; "o chocolate que você procura" para quem não pediu chocolate; "falta 1"; "tanto faz" limpa aroma e temperatura; vazio sem "achei isso" nem CTA e citando equipamento; chocolate com gramatura nos dois cookies; iogurte nomeado como proteico, com aviso sobre o grego comum; nota de fonte cita o USDA; FAQ (terceiro cartão, 60 a 90 s).

Espera decisão: receita com vídeo antes do maior match (regra travada por teste); whey desmarcado por padrão (sem "posso comprar", as 15 famílias ficam vazias); criar receitas sem lactose e veganas; fator da tapioca (fécula seca para tapioca pronta, cerca de 35 kcal a mais nos churros); cottage e cream cheese sem marca declarada; "bolo de cenoura" cai em bolo de chocolate; link compartilhado não reabre o resultado e diz "Calculei aqui"; fechamento escrito à mão em vez de `FECHAMENTO_COMPARACAO`; chips de mesmo id entre famílias.

### 31/12/2026 — Bicicleta e Creatina (começo da segunda volta)

Especialistas: fisiologista e nutricionista (sem ver o código), QA e revisor de código, em cópia local. METs lidos em pacompendium.com; estudos no PubMed e no PMC.

**Bicicleta** (`lib/bicicleta.ts`, teste `scripts/bicicleta-test.ts`).

| Caso (70 kg) | Esperado | Tela |
|---|---|---|
| 20 km/h, 45 min | 441 | 440 |
| 15 km, 60 min, 15 parado | 465 (20 km/h) | 345, "15 km/h" (agora 465) |
| 8 km, 60 min, 30 parado | 298 (16 km/h) | 175 (agora 300) |
| 2,4 km em 12 min | 85 (12 km/h) | 51 (agora 85) |
| 22,4 km/h, 60 min | 588 (12 a 13,9 mph) | 735 (agora 590) |
| 60 kg, trabalho, 8 km, 30 min, 5 dias | 430/dia, 2.150/semana | 2.140 (agora 2.150) |
| 40 km em 90 min, 90 kg | 1.701 | 1.700 |

O desconto duplo passou na 1ª volta porque nenhum caso cruzou distância com parada. Corrigido também: 14 mph é 22,5 km/h (a faixa trocava em 22); velocidade fora de 3 a 60 no modo distância sumia sem aviso; "42.195" km; "0,0 kg/mês"; nota da tabela com o mesmo número; "maior valor da bicicleta" (o Compêndio tem 16,0 e 16,8); FAQ "caminhar e pedalar ficam parecidos" (130 contra 295 kcal); o que a edição de 2024 mudou nos watts; aviso de vácuo acima de 32 km/h; parada do corpo ao sentir dor no peito ou tontura; evento de uso espera 4 s (até hoje a faixa gravada podia ser a do primeiro dígito, e `per_week`, o padrão); `aria-invalid` nos 8 campos. Aviso de privacidade do WhatsApp agora aparece também quando ele é o link secundário (todas as ferramentas). Artigo `bicicleta-emagrece`: 175 e 325 kcal em vez de 180 e 320, "na ergométrica" nas 18 horas, e a fonte dos watts é a edição de 2011.

Espera decisão: escada de watts de 2024 na bicicleta e no spinning juntas (95 W: 6,8 → 6,0; 113 W: 8,8 → 6,8; 75 W: 4,8 → 5,8; aula 8,5 → 9,0); pergunta "sozinho ou no pelotão" acima de 32 km/h (16,8 METs, 01060: 70 kg em 1 h, 1.235 em vez de 880); caminhada da FAQ em 3,8 METs (140 kcal).

**Creatina** (`lib/creatina.ts`, teste `scripts/creatina-test.ts`).

| Caso | Esperado | Tela |
|---|---|---|
| 80 kg, 20% | 3 g; saturação 24 (4 × 6); massa magra 5; alta 8 | igual |
| 117 kg | 3,51 → 4 g | igual |
| 150 kg, 15% | 5 g; saturação 45; 9,5; 15 | igual, sem aviso (agora avisa) |
| 30 kg (mínimo) / 250 kg (máximo) | 3 g / 5 g | igual |
| Pote 150 g, 100 kg, com saturação | dá os 5 dias | "acaba antes do fim" (agora certo) |
| Pote 300 g, R$ 90, 80 kg, com saturação | R$ 7,20 por dia na saturação; R$ 0,90 depois | R$ 0,90 (agora os dois) |
| Dosador 12 g, dose de 3 g | não serve (meia medida = 6 g) | "equivalem a 0,5 medidas" (agora manda usar balança) |

Fontes corrigidas: Cribb é o PMID 17986903; Gann são 14 homens **sem** treino regular, em resumo de congresso, e os autores dizem que dose menor provavelmente bastaria; "menor dose estudada" caiu (Hultman manteve com 2 g; Rawson 2011 usou 2,3 g); a revisão de 2021 aceita 0,1 g/kg, e a página dizia que não era consenso; Candow são adultos de 50 a 71 anos; entrou o ensaio de 2025 sobre queda de cabelo (Lak). Corrigido também: "1 meses", "1 dias", "0% mais barato"; 99,9 kg; massa magra abaixo da faixa; peso saiu do texto compartilhado.

Espera decisão: teto de 25 g/dia na saturação (hoje 45 g em 150 kg e 75 g em 250 kg, com aviso); teto de 10 g/dia na dose alta e na massa magra.

### 30/12/2026 — Zonas de Frequência Cardíaca e Calorias de Bebidas

Especialistas: fisiologista e nutricionista (sem ver o código), QA e revisor de código. O site no ar foi barrado em parte pela verificação de robô; os casos rodaram em cópia local. Com esta dupla a fila acabou: amanhã recomeça do topo.

**Zonas de FC** (`lib/fc.ts`, teste `scripts/fc-test.ts`). Tanaka 2001 e Helgerud 2007 lidos no PubMed; classificação do ACSM conferida em PMC13815790.

| Caso | Esperado | Tela |
|---|---|---|
| 40 anos | 180; zona 2 108 a 126 | igual |
| 10 anos (mínimo) / 100 (máximo) | 201 / 138 | igual |
| 65 anos | 162,5 → 163; zona 2 98 a 114 | igual |
| 40 anos, repouso 60 | zona 2 132 a 144 | igual |
| 33 anos, repouso 61 | 185; zona 2 135 a 148 | igual |
| 90 anos, repouso 120 | zonas de 2 a 3 bpm | igual, sem aviso (agora avisa) |

Corrigido também: "a diferença parece pequena" (são 24 bpm); ±10 bpm é erro-padrão, não limite; divisa que cai em duas zonas; repouso inválido trocava de método em silêncio; copiar sem retorno; percentual sem dizer de quê; aviso do WhatsApp dizia "o seu resultado" quando não vai nenhum (vale para todas as ferramentas sem resumo); nota para menores de 18; lista de referências. Artigos: `zonas-de-frequencia-cardiaca` (ACSM, "abandonada", "passa de dez" aos 70 quando são 9, mais gordura em zona 4 sem fonte, infográfico), `treino-zona-2` (usava 220 − idade: 175 contra 177) e `caminhada-japonesa` (trecho rápido em 60–70%; agora zona 3, como na ferramenta).

Espera decisão: no modo Karvonen, usar os cortes do ACSM por reserva (30/40/60/90%), porque hoje a "Leve" já é vigorosa; campo para a FC máxima medida em teste.

**Bebidas** (`lib/bebidas.ts`, teste `scripts/bebidas-test.ts`). IN 75/2020, Lei 7.678, Compêndio 2024 e o documento do Ministério da Saúde lidos na fonte; TACO só pela busca (PDF bloqueado).

| Caso | Esperado | Tela |
|---|---|---|
| 1 lata | 142,5 kcal; 13,8 g | 140 no total, 142 na linha (agora explica o arredondamento) |
| 3 latas + 2 brut | 638,2; 69,8 g; 137 min | 640; 70 g; 2h15 |
| 30 latas (máximo) | 4.273,5; 414 g | 4.275; 414 g |
| Outra: 350 ml, 5%, sem carboidrato | 96,6 (só o álcool) | 97, sem aviso (agora avisa; com 33 g/L dá 143) |
| Outra: 350 ml, 0%, sem carboidrato | 0 kcal, 0 minutos | "5 minutos" (agora 0) |

Corrigido também: "1 bebida somam"; a outra bebida sumia do total ao fechar o painel; texto da faixa alta normalizava ("é uma noite pesada, e acontece"); "quem fecha a garrafa… pode estar bem"; grávidas, lactantes e quem tem problema com bebida no aviso; TACO é por 100 g; link da IN 75; evento do pós-resultado espera 3 s parado; "Zerar" limpa os campos; ferramenta entrou no snapshot. Artigos: `alcool-e-emagrecimento` (mandava cortar 200 a 300 kcal antes de beber, saiu; tabela igual à da ferramenta) e `cerveja-engorda` (caipirinha).

Espera decisão: vinho (a conta só do álcool dá 108 kcal por taça; a nutricionista lembra de 122 a 127 em tabela que analisa a bebida, mas o USDA não abre daqui) — por isso `vinho-engorda`, que diz 125, não mudou; cachaça com 38% em vez de 40% nas gramas de álcool; receita da caipirinha; frase de fechamento "impossível dar errado" depois de uma soma de bebidas.

### 29/12/2026 — Calorias na Zumba e Peso da Classic Physique

Especialistas: fisiologista e avaliador físico (sem ver o código), QA (site no ar e cópia local; a zumba no ar foi barrada em parte pela verificação de robô) e revisor de código.

**Zumba** (`lib/zumba.ts`, teste `scripts/zumba-test.ts`). METs conferidos em pacompendium.com, estudos no PubMed.

| Caso | Esperado (MET × 3,5 × kg ÷ 200 × min) | Tela |
|---|---|---|
| 70 kg, 60 min, metade, 3× | 452 kcal; 147,5 g; 0,64 kg/mês | 450; 147; 0,6 |
| 70 kg, 60 min, sem salto / tudo com salto | 367,5 / 536,6 | 370 / 535 |
| 30 kg, 10 min, sem salto, 1× (mínimo) | 26,3 kcal; 0,01 kg/mês | 26; "0,0" (agora "até 0,1") |
| 250 kg, 120 min, tudo com salto, 5× (máximo) | 3.832,5; 0,47 semana por quilo | 3.835; "0 semanas" (agora "menos de 1 semana") |
| 70 kg, 45 min, metade | 23 + 22 min | "23 + 23" (agora soma 45) |

Corrigido também: minuto inteiro antes da conta; "o gasto cai pouco" trocado pelos números; as duas edições do Compêndio declaradas, com o código próprio da zumba; 5,0 é estimado, não medido; caminhada de 3,8 METs creditada a 2024; zumba em casa com o dado (5,5 contra 6,5 METs; Delextrat e Neupert 2016); "até" no número de quilos; "são poucos" saiu do bloco final; evento espera 4 s parado (o histórico de `jumps` e `per_week` não serve); `aria-invalid`. No artigo `zumba-emagrece`: a chamada oferecia "alimentação flexível", e "meio quilo a cada 2-3 semanas" usava gasto bruto (são 3 a 4).

Espera decisão: METs de 2024 (4,8 e 8,0; a metade daria 6,4, perto dos 6,5 da zumba; 70 kg em 1 h: 355, 470 e 590 kcal); resultado de 9,3 kg/mês no extremo dos campos.

**Classic Physique** (`lib/classic-physique.ts`, teste `scripts/classic-physique-test.ts`).

| Caso | Esperado | Tela |
|---|---|---|
| 180 cm, 85 kg | 99,3 kg; 14,3 abaixo | igual |
| 181 cm, 102,5 kg (Ramon) | 103,0 kg; 0,5 abaixo | igual |
| 120 cm (mínimo) / 250 cm (máximo) | 80,3 / 128,8 | igual |
| 180,34 cm = 5'11" | 99,3 | 103,0 em cm e 99,3 em pés (agora 99,3 nos dois) |
| 172,72 cm = 5'8" | 89,4 | 92,5 (agora 89,4) |
| "5,9" no campo de pés | pedir os dois campos | 99,3 sem aviso (agora avisa) |

Corrigido também: qualquer mudança de campo ou unidade limpa o resultado; trocar kg/lb converte o número; erro da altura junto do campo; peso inválido não esconde o limite; erro em lb fala em lb; acima do limite por gramas em lb não vira "exatamente"; "180cm" aceito; botões com 44 px; evento com a unidade certa; nota de que a regra é em libras; criação da categoria (anunciada em 2015, estreou em 2016); frases de regra sem fonte suavizadas. A data de conferência da tabela (25/09) não mudou, porque a página oficial não foi aberta.

Espera decisão: opção amador (NPC e NPC Worldwide usam 10 lb a menos por faixa; exige ler a tabela oficial); o artigo `ramon-dino-peso-altura` diz que não reproduz os outros valores e embute a tabela inteira.

### 28/12/2026 — Massa Magra no GLP-1 e Calorias por Atividade

Especialistas: avaliador físico e fisiologista do exercício (sem ver o código), QA (computador e iPhone 13, cópia local; o site no ar barrou parte dos arquivos com a verificação de robô) e revisor de código.

**Massa Magra no GLP-1** (`lib/glp1.ts`, teste `scripts/glp1-test.ts`). Fontes conferidas no PubMed em 28/12.

| Caso | Esperado | Tela |
|---|---|---|
| 100 → 90 kg, sem treino, 90 g | magra 2,5 a 4,0; gordura 6,0 a 7,5; faltam 54 g | igual |
| 100 → 90 kg, 3×, 144 g | 0,5 a 1,5 kg | igual |
| 100 → 90,1 kg, 3×, 144 g (piso exibido) | completa | parcial e "mais 0 g" (agora completa) |
| 60 → 58,7 kg, sem treino, 50 g | diferença 0,2 a 0,3 kg | "0,3 e 0,3" (agora 0,2 e 0,3) |
| 39 → 36 kg, 3×, meta | máximo 0,5 kg | 0,4 (agora 0,5) |
| 95 → 94,95 kg | não estimar | "0,0 a 0,0 kg" (agora avisa) |

Corrigido: PMIDs de Abe (30706656; o antigo abria estudo com adolescentes) e de Prado (39265590; o antigo abria estudo de stent), autor de Abe; os ensaios tiveram orientação de dieta e atividade física, sem programa de treino de força; 5% a 15% e 15% a 30% declarados como estimativa do site, com a metanálise de 2026 ao lado (Eisa e Barood, 20 ensaios: 17,5% com treino de força); piso de proteína comparado com o número exibido; 1,2 g/kg explicado na tela; ideal como faixa (180 a 198 g); números arredondados antes de somar; perda mínima de 1 kg; proteína mínima de 1 g e aviso acima de 3 g/kg; meta ideal acima do limite do campo não aparece; "sem treino de força" virou "regular" para quem treina 1 a 2×; evento e bloco final esperam a digitação parar (até hoje o nível gravado era o do primeiro dígito, então o histórico de `protection` não serve); aviso do WhatsApp diz que a medicação vai na mensagem; "nada sai do navegador" virou "peso e proteína"; `aria-invalid` e `role="status"`; o ajuste da proteína é remetido ao nutricionista.

Espera decisão: faixa de 5% a 15% (a metanálise achou 14,2% a 20,8% com treino de força); cortes de 1,2 e 1,6 g/kg; usar peso de referência em vez do peso atual (300 → 299 kg ainda pede 478 g); título "Quanto do Peso Perdido é Músculo", que contradiz a tese da página; dica de "priorizar a proteína no primeiro prato"; "É impossível dar errado" ao lado de uma estimativa de saúde; botão "calcular minha meta de proteína" para quem já está na meta.

**Calorias por Atividade** (`lib/atividades.ts`, teste `scripts/atividades-test.ts`). METs conferidos em pacompendium.com em 28/12.

| Caso | Esperado (MET × 3,5 × kg ÷ 200 × min) | Tela |
|---|---|---|
| Corda, 50 kg, 5 min (mínimo) | 51,6 | 52 |
| Corda, 80 kg, 45 min | 743,4 | 745 |
| Spinning, 72,5 kg, 60 min | 647,1 | 645 |
| Elíptico, 70 kg, 20 min (meio exato) | 122,5 | 125 |
| Corda, 120 kg, 300 min (máximo) | 7.434 | 7.435 |
| Corda, 70 kg, 7,5 min | 8 min: 115 | "8 minutos" com 110 (agora 115) |

Corrigido: a página dizia que todos os METs são de 2024; agora declara as edições, as três linhas de 2011, o polichinelo interpolado, o forró por aproximação e o efeito da equação da ACSM no lugar da corrida; tempo para 1 kg também em gasto líquido (9 h 42 e 37 h 25); "um pouco menor" virou a conta; "a calculadora de cada atividade mostra os dois" virou "quase todas"; minuto inteiro; empate divide a posição; link da linha com 48 px; mensagens "digite só o número".

Espera decisão: trocar para 2024 (spinning 8,5 → 9,0; CrossFit 8,0 → 7,5; zumba 7,3 → 6,5 na aula), nas calculadoras próprias, e o comparador herda; na calculadora de polichinelos, a caminhada moderada está em 3,5 METs e no resto do site em 3,8; a de zumba diz que as fontes de 2024 se contradizem, e o site oficial é claro (entra na auditoria dela, linha 59).

### 27/12/2026 — Beliscômetro e Calculadora de Preço de Personal

**Beliscômetro** (`lib/beliscometro/`, teste `scripts/beliscometro-test.ts`). Nutricionista sem ver o código, QA no site no ar e revisor.

| Alimento e medida | Esperado (TACO × gramas, à mão) | Tela |
|---|---|---|
| Chocolate, 2 quadradinhos (10 g; 539,6) | 54 | ≈ 55 |
| Pão de queijo, 1 médio (30 g; 363,1) | 109 | ≈ 110 |
| Amendoim, punhado médio (30 g; 605,8) | 182 | ≈ 180 |
| Cerveja, 1 lata (350 ml; 40,7) | 143 | ≈ 140 |
| Pizza, 1 pedaço (100 g; USDA 266) | 266 | ≈ 270 |
| Presunto, 1 fatia (15 g; 93,7), menor caso | 14 | ≈ 15 |
| Destilado, 1 dose (50 ml; 215,7) | 108 | ≈ 110 |
| 5 itens somados (QA): dia 760 | semana 5.320 | 5.290 (agora 5.320) |
| Simulador (QA): antes 760, depois 680 | −80 | −75 (agora −80) |

Corrigido: `unidades` com substantivo no singular e no plural ("1 brigadeiro", "5 ou mais brigadeiros", "2 pedaços"); campo livre vazio, zero ou letra volta para a medida padrão, aceita vírgula e arredonda, rótulo em pt-BR ("3.000 ml"); `arred` nunca devolve 0 para linha com alimento; semana exibida = dia exibido × 7; diferença do simulador = antes exibido − depois exibido; opção sem efeito não é oferecida; etapa nova ignora toque por 450 ms; perfil "variado" quando nenhuma resposta aponta padrão, e "só um" só com episódios pequenos; "não tenho horário" fora do horário campeão e do insight; insight próprio para um item só e para itens grandes; "nunca pensei nisso" com frase própria; "menos de 1" episódio por dia; linha do tempo sem parênteses aninhados; nota de arredondamento no total. Capítulo 2: frases de período (`em`, `dos`), mesmas kcal do capítulo 1, "menos de 0,01 kg" em vez de "0,0". Cartão: bloco `valor` quebra em linhas. Página: "TACO e, quando o alimento não existe nela, USDA". "Suco" virou "Suco natural de laranja" (é o que a TACO mede).

Espera decisão: refrigerante 34 kcal/100 ml pela TACO (rótulo das colas fica perto de 42); peso de 1 pedaço de pizza (100 g) e do brigadeiro (15 g); "castanhas" como caju e "bolo" como bolo de chocolate; destilado em ml tratado como g e "caipirinha" caindo na dose pura; receita do brigadeiro (385) não registrada; período "fim de semana" do capítulo 2 usa a média diária × 2; itens em dobro (batata do prato de alguém nas duas listas); botão "QUERO REDUZIR SEM CORTAR NADA" e "criar uma estratégia" num resultado só de comida (regra de não passar dieta); botão flutuante do WhatsApp cobrindo botões no celular; total abaixo da dobra; sem "voltar" no capítulo 2; busca ("coca" acha paçoca); gramas das medidas não aparecem na tela.

**Calculadora de preço** (`lib/preco-personal.ts`, teste `scripts/preco-personal-test.ts`). Conferente sem ver o código, QA (100 combinações) e revisor.

| Caso | Esperado | Tela |
|---|---|---|
| Alphaville, condomínio, 3× | 13 aulas; R$ 650 a 3.900 | igual |
| Alphaville, 1× | 4 aulas; R$ 200 a 1.200 | igual |
| Alphaville, 5× | 22 aulas; R$ 1.100 a 6.600 | igual |
| Barueri, academia, 1× (cai em 1.000) | R$ 160 a 1.000 | igual |
| Santana de Parnaíba, 4× | 17 aulas; R$ 680 a 4.250 | igual |
| Online, Alphaville, 1× e 5× | R$ 110 a 550 nas duas | igual |

Corrigido: `avisoDe` (o aviso do teto do online não aparece no presencial de Tamboré e Aldeia); memória sem "13, arredondado para 13" e sem a linha de arredondamento quando ela não muda nada; "no Centro de Barueri"; piso do online como "valor informado"; online sem "frequência escolhida" e sem a ressalva de aula de 30 e 60 minutos; nota de que pacote e avulsa de origens diferentes não se comparam; FAQ ("de R$ 50 a R$ 300", faixa de Barueri e Santana dita uma vez); resultado com margem para o cabeçalho fixo e rótulo de região; evento do online sem frequência.

Espera decisão (é preço, não mexi): conferi em 27/12 no site do Personal por Perto e a base de lá traz aula avulsa de R$ 40 a 250 para Barueri e Santana (a página cita R$ 90 a 220 dessa fonte) e teto do online de R$ 540 para Tamboré e R$ 550 para Aldeia da Serra (a página diz que eles não têm faixa própria e usa R$ 500). Em Barueri e Santana o teto da aula no pacote (R$ 250) fica acima do teto da avulsa (R$ 220), contra a frase "o pacote costuma sair mais em conta". O artigo `quanto-custa-personal-trainer-alphaville` repete os mesmos números. Também: link compartilhado não leva a seleção; "piso de R$ 110" é o único valor pontual da página.
