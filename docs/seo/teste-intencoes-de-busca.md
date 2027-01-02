# Teste: intenções de busca em artigos antigos

Início: 29/09/2026 · Medição: 27/10/2026 (4 semanas) · Fonte da linha de base:
Search Console, 01/06 a 29/09/2026 (Web).

Método: aplicar ao artigo o que os prints do Google mostram (autocompletar,
visão geral por IA, "As pessoas também perguntam", "Outras pessoas
pesquisaram") — título, meta, H2 e FAQ. O grupo controle não é tocado.

## Braço A — perto do topo (posição 8–10, muita impressão)

Hipótese: título, descrição e FAQ pelas buscas reais sobem o CTR e a posição de quem já está na 1ª página.


| Artigo | Impr. | Pos. | Cliques | Alterado em | Commit |
|---|---|---|---|---|---|
| crossover-vs-crucifixo | 5.081 | 8,3 | 14 | 29/09 | ver git log |
| treino-upper-lower-superior-inferior | 3.280 | 8,6 | 56 | 29/09 | ver git log |
| cardio-ou-musculacao-mounjaro | 1.898 | 8,4 | 3 | 29/09 | ver git log |
| calorias-para-ganhar-massa-muscular | 643 | 10,1 | 2 | 29/09 | ver git log |
| frutas-antes-do-treino | 622 | 8,2 | 1 | 29/09 | ver git log |

## Braço B — 2ª página (posição 10–19)

Hipótese: cobrir as intenções reais tira o artigo da 2ª página. Antes de cada um, checagem de canibalização (causa comum de artigo empacado).

| Artigo | Impr. | Pos. | Cliques | Alterado em | Suspeita de canibalização |
|---|---|---|---|---|---|
| hip-dips-musculacao | 242 | 13,1 | 0 | 29/09 | nenhuma forte |
| quanto-tempo-para-aparecer-resultado-na-academia | 111 | 10,2 | 0 | 29/09 | quanto-tempo-para-ganhar-massa-muscular (306 imp, pos 9,8) |
| exercicios-para-gluteo-medio | 104 | 18,7 | 0 | 29/09 | como-fazer-abducao-quadril-maquina (84 imp, pos 7,5) |
| cafeina-no-treino-dose-timing | 81 | 15,2 | 0 | 29/09 | cafe-antes-do-treino (9 imp, pos 6,2) |
| treino-para-mulher-iniciante | 74 | 11,5 | 3 | 29/09 | treino-de-gluteos-feminino, hipertrofia-para-iniciantes |

Observação: com menos de 250 impressões, a medição do braço B é mais ruidosa; olhar posição e tendência, não só cliques.

## Grupo controle (não mexer até 27/10)

| Artigo | Impr. | Pos. | Cliques |
|---|---|---|---|
| quanto-de-cardio-fazer | 439 | 9,4 | 1 |
| treino-de-biceps | 426 | 8,4 | 2 |
| yoga-e-musculacao | 379 | 8,1 | 3 |
| fibras-musculares-tipo-1-tipo-2 | 332 | 8,5 | 0 |
| agachamento-bulgaro-como-fazer | 322 | 9,0 | 0 |

## Resultado (medido em 27/10/2026)

Fonte: Search Console via Supermetrics (`GW`, Web). Janelas de 28 dias:
**antes** 01/09 a 28/09/2026 e **depois** 29/09 a 26/10/2026. A linha de base
acima (01/06 a 29/09) tem tamanho diferente e não foi usada na comparação.

| Grupo | Impr. antes → depois | Cliques antes → depois | CTR antes → depois |
|---|---|---|---|
| Braço A (5) | 7.672 → 13.543 (+77%) | 45 → 70 (+56%) | 0,59% → 0,52% |
| Braço B (5) | 284 → 700 (+146%) | 2 → 4 | 0,70% → 0,57% |
| Controle (5) | 819 → 1.694 (+107%) | 4 → 5 | 0,49% → 0,30% |
| Site inteiro | 246.550 → 325.363 (+32%) | 1.803 → 1.713 (−5%) | 0,73% → 0,53% |

Por página (impressões, cliques, posição — antes → depois):
- upper-lower 2.403 → 6.338, 34 → 53, 10,0 → 12,1 · crossover-vs-crucifixo 3.603 → 4.800, 9 → 11, 8,1 → 8,8 ·
  cardio-mounjaro 942 → 867, 1 → 2, 7,8 → 7,2 · calorias-massa 256 → 475, 0 → 2, 10,3 → 9,3 · frutas 468 → 1.063, 1 → 2, 7,9 → 8,4
- hip-dips 120 → 93, 0 → 0 · quanto-tempo-resultado 60 → 163, 0 → 1 · cafeína 51 → 256, 0 → 0 · mulher-iniciante 53 → 188, 2 → 3, 8,6 → 19,5 ·
  glúteo médio 0 → 0 (as 104 impressões da base são todas de antes de setembro)
- controle: cardio 139 → 395 · bíceps 285 → 327 · yoga 200 → 179 · fibras 89 → 166 · búlgaro 106 → 627

Leitura:
- Todo mundo cresceu em impressões, inclusive o controle (o site inteiro subiu 32%). Impressão não separa o efeito do método.
- O sinal está no clique e no CTR: o braço A ganhou 25 cliques (+56%) enquanto o site perdeu 5%, e o CTR do A caiu 12%, contra 27% no site e 39% no controle.
- O ganho é concentrado: upper-lower responde por 19 dos 25 cliques novos. Sem ele, o braço A foi de 11 para 17 cliques.
- Braço B e controle têm números pequenos demais para concluir (2 a 5 cliques por mês).
- Posição não melhorou de forma consistente: as páginas passaram a aparecer em mais buscas, várias delas em posições piores.

Recomendação: manter o método como padrão para artigo novo (já é regra) e aplicar
nos artigos antigos só no perfil do braço A (1ª página, posição 7–11, centenas de
impressões), em lotes registrados com antes/depois. Não reescrever artigos da 2ª
página nem o blog inteiro com base neste resultado.

Auditoria dos dados: soma das 5 páginas do braço A conferida com consulta
agregada à fonte (13.543 / 70 e 7.672 / 45, iguais); total do site consultado
direto; sem variações de URL com parâmetro nas 15 páginas. Limites: 4 semanas,
efeito de crescimento geral do site, termos ocultos do Search Console, e o
artigo quanto-tempo-para-ganhar-massa-muscular também foi tocado (ver registro).

## Registro das mudanças

### crossover-vs-crucifixo (29/09)
- Título: "Crossover vs Crucifixo: Qual é Melhor para o Peito?" → "Crossover ou Crucifixo: Qual o Melhor para o Peito?"
- metaTitle: "Crossover ou Crucifixo: Qual Ativa Mais o Peitoral?" → "Crossover ou Crucifixo: Qual o Melhor? (Polia Alta, Média, Baixa)"
- metaDescription reescrita (halteres/máquina, polias, substituto).
- H2 novos: polia alta/média/baixa (tabela); crucifixo com halteres ou na máquina; qual músculo o crossover trabalha; qual exercício substitui o crossover; qual o melhor, afinal.
- FAQ +4: qual o melhor; qual músculo trabalha; qual substitui; máquina ou halteres.
- Observação: o artigo já era citado na visão geral por IA e aparecia como "Preferencial" no Google.

### treino-upper-lower-superior-inferior (29/09)
- metaTitle: "Treino Upper Lower: Fichas Prontas de 4 Dias e Como Montar" → "Treino Upper Lower: Fichas de 2, 3, 4 e 5 Dias (Masc. e Fem.)"
- metaDescription reescrita (2/3/4/5 dias, masculino/feminino, hipertrofia, push pull legs).
- H2 novos: upper lower 2, 3, 4 ou 5 dias (tabela); masculino e feminino; é bom para hipertrofia.
- FAQ +4: 3 dias; 5 dias; hipertrofia; feminino.
- Fora: "pacholok" (nome de influenciador) e "pdf" (possível isca futura, como a planilha da São Silvestre).

### hip-dips-musculacao (29/09) — braço B
- Título: "Hip Dips: O Que São e Como Minimizar com Musculação" → "Hip Dips: O Que São, Dá para Corrigir e Quais Exercícios Ajudam"
- metaTitle: "Hip Dips: O Que São e Como Minimizar" → "Hip Dips: O Que É, Como Corrigir e Exercícios (Antes e Depois)"
- metaDescription reescrita (depressão trocantérica, dá para acabar, exercícios, antes e depois, preenchimento).
- H2 novos: é possível acabar; melhora com academia (com links para abdução na máquina e glúteo médio, separando os temas); antes e depois; preenchimento e cirurgia (sem valores, encaminha ao médico).
- FAQ +4: o que é ter; dá para acabar; melhora com academia; quanto custa corrigir.

### cardio-ou-musculacao-mounjaro (29/09) — braço A
- metaTitle: "Cardio ou Musculação no Mounjaro? Qual Preserva Músculo" → "Cardio ou Musculação com Mounjaro? O Que Fazer (e Quanto)"
- metaDescription reescrita (tem que malhar, quanto de cada, cardio todo dia).
- H2 novos: quem toma Mounjaro tem que malhar (link p/ mounjaro-faz-perder-musculos); pode fazer cardio todo dia; parágrafo "pode aplicar e ir treinar" (sem regra de dose, encaminha ao médico).
- Observação de canibalização: há 12 artigos sobre Mounjaro. As buscas "treino para quem toma", "faz perder massa" e "cardápio" pertencem a outros artigos do cluster; aqui só apontamos para eles. "Preço" e "5mg emagrece quantos quilos" ficam de fora (fora do escopo de um personal).

### quanto-tempo-para-aparecer-resultado-na-academia (29/09) — braço B
- metaTitle: "Quanto Tempo Para Aparecer Resultado na Academia?" → "Quanto Tempo Para Ver Resultado na Academia? 1 Semana a 6 Meses"
- H2 novos: 1 semana; 1 mês; 3 meses (link p/ quanto-tempo-para-ganhar-massa-muscular); quanto tempo para definir; por região (pernas, barriga, glúteos, braços); mulheres.
- Canibalização tratada: no artigo concorrente (quanto-tempo-para-ganhar-massa-muscular), a pergunta "Quanto tempo leva para ver resultado na musculação?" virou "Quanto tempo leva para ver ganho de massa muscular?". Cada artigo fica com a sua busca: "resultado na academia" aqui, "ganhar massa" lá. ATENÇÃO na medição: o artigo de massa também foi tocado (só essa pergunta).

### calorias-para-ganhar-massa-muscular (29/09) — braço A
- metaTitle: "Quantas Calorias Para Ganhar Massa Muscular? Como Calcular" → "Calorias Para Ganhar Massa Muscular: Quantas, Como Calcular e O Que Comer"
- H2 novos: calorias boas / o que comer (com lanches); calorias ou kcal; calculadora (links TMB/TDEE e macros; diabetes → médico).
- Fora: "1.200/1.500 calorias é saudável" (intenção de emagrecer, outro artigo).

### exercicios-para-gluteo-medio (29/09) — braço B
- metaTitle: "Exercícios para Glúteo Médio — Os 6 Mais Eficazes" → "Glúteo Médio: Onde Fica, Função e os 6 Melhores Exercícios"
- H2 novos: onde fica e para que serve (origem/inserção); máximo, médio e mínimo (tensor da fáscia lata); sintomas de glúteo médio fraco; como ativar; na polia e na máquina; antes e depois.
- Canibalização: técnica da cadeira abdutora fica em como-fazer-abducao-quadril-maquina (link); hip dips linkado.

### frutas-antes-do-treino (29/09) — braço A
- metaTitle: "Frutas Antes do Treino: Quais Comer e Quanto Tempo Antes" → "Frutas Antes do Treino: As Melhores, Quanto Tempo Antes e É Bom?"
- H2 novos: é bom; o que comer 30 min antes; quantas bananas; vitamina/salada/iogurte; antes ou depois; hipertrofia ou emagrecimento (diabetes → médico/nutricionista).
- Fora: arritmia (tema médico).

### cafeina-no-treino-dose-timing (29/09) — braço B
- metaTitle: "Cafeína como Pré-Treino: Dose, Timing e Efeitos Colaterais" → "Cafeína no Treino: Para Que Serve, Quanto Tomar e Quando"
- H2 novos: para que serve; 200 mg ou 400 mg; 200 mg tira o sono; quem deve ter cuidado (gestante, gastrite, TDAH → médico); cápsula ou pré-treino pronto.
- Fora: marcas (Growth). cafe-antes-do-treino segue com a intenção "café".

### treino-para-mulher-iniciante (29/09) — braço B
- metaTitle: "Treino para Mulher Iniciante: Guia Completo de Musculação" → "Treino para Mulher Iniciante na Academia: Full Body, ABC e Em Casa"
- H2 novos: ABC; 5 vezes na semana; em casa (link p/ treino-em-casa-sem-equipamento); para emagrecer.
- Pendente: "PDF" (ficha feminina) como isca futura, no molde da planilha da São Silvestre.

## SEO local — rodada 1 (29/09/2026)

`/personal-trainer-alphaville` — base (GSC até 15/09): 162 impressões, 1 clique, posição 33,1.
- Título antes: "Personal Trainer em Alphaville | Montinho Personal Trainer" → depois: "Personal Trainer em Alphaville: Planos e Atendimento | Montinho".
- Nova seção "Quanto custa um personal trainer em Alphaville?" (tipos de plano, 3x/semana, é vantajoso, personal na sua academia) sem publicar valor, CTA WhatsApp `personal-trainer-alphaville:planos`.
- FAQ: +3 perguntas do PAA (valor de 1 hora, 3x por semana, é vantajoso).
- Medir em 27/10 junto com o teste A/B, comparando com a base acima.

`/personal-trainer-barueri` — base (GSC até 15/09): 331 impressões, 6 cliques, posição 14,4.
- Título antes: "Personal Trainer em Barueri | Montinho Personal Trainer" → depois: "Personal Trainer em Barueri: Planos e Atendimento | Montinho".
- Seção "Quanto custa um personal trainer em Barueri?" (planos, 3 ou 5 vezes, é vantajoso) sem valor; CTA `personal-trainer-barueri:planos`; +4 FAQs do PAA; links Alphaville e Osasco (buscas relacionadas).

`/personal-trainer-tambore` — base (GSC até 15/09): 266 impressões, 8 cliques, posição 19.
- Título antes: "Personal Trainer Tamboré | Montinho Personal Trainer" → depois: "Personal Trainer no Tamboré (Barueri): Planos e Atendimento | Montinho".
- Seção de planos sem valor (inclui "taxa de personal externo"); CTA `personal-trainer-tambore:planos`; +4 FAQs do PAA; links Barueri/Alphaville.

`/personal-trainer-santana-de-parnaiba` — base (GSC até 15/09): 142 impressões, 4 cliques, posição 9,3.
- Título antes: "Personal Trainer em Santana de Parnaíba | Montinho Personal Trainer" → depois: "Personal Trainer em Santana de Parnaíba: Planos e Atendimento | Montinho".
- Seção de planos sem valor (+ emagrecer, desambiguação com o bairro de Santana, Instagram); CTA `personal-trainer-santana-de-parnaiba:planos`; +4 FAQs do PAA.

## SEO local — grupo 2: páginas "quanto custa personal" (29/09/2026)
Faixas de preço existentes (Alphaville, Tamboré) mantidas por decisão do Montinho; nenhum número novo.
Adicionado nas 5 páginas: FAQs do PAA (valor de 1 hora, 3x/semana, 3 ou 5 vezes, vale a pena) e seção "Os tipos de plano" com CTA (4 artigos do blog). Títulos NÃO alterados.
Base (GSC até 15/09): quanto-custa-personal-trainer-alphaville 88 impr / 4 cliques / pos 6,7.

## SEO local — grupo 3: personal a domicílio (29/09/2026)
5 páginas (Alphaville, Barueri, Santana de Parnaíba, Aldeia da Serra, Tamboré): +4 FAQs do PAA (valor em casa, 3x/semana, grupo de WhatsApp → consultoria online, é vantajoso) e seção de tipos de plano sem valores. Títulos intactos. Condomínio fica para a próxima rodada.

## Títulos de academias com CTR baixo (29/09/2026) — mudança SÓ de metaTitle e metaDescription
Base (GSC até 15/09): bluefit-alphaville 153 impr / 0 cliques / pos 9 · academia-24-horas-barueri 122 / 1 / 7,6 · smart-fit-barueri 107 / 1 / 9,4 · quanto-custa-academia-em-barueri 77 / 0 / 7,1 · skyfit-alphaville 71 / 0 / 8,9.
Antes → depois:
- bluefit-alphaville: "Bluefit Alphaville Vale a Pena? Prós e Contras por Perfil" → "Bluefit Alphaville: Vale a Pena? Estrutura, Lotação e Para Quem É"
- smart-fit-barueri: "Smart Fit Barueri Vale a Pena? Análise Honesta" → "Smart Fit Barueri: Vale a Pena? Prós, Contras e Qual Plano"
- academia-24-horas-barueri: "Academia 24 Horas em Barueri: Onde Treinar" → "Academia 24 Horas em Barueri: Quais Redes Abrem de Madrugada"
- skyfit-alphaville: "SkyFit Alphaville: Vale a Pena? Análise Honesta" → "SkyFit Alphaville: Vale a Pena? Prós, Contras e Teste de 30 Minutos"
- quanto-custa-academia-em-barueri: "Quanto Custa Academia em Barueri? Faixas e Dicas" → "Quanto Custa Academia em Barueri? Preços do Low-Cost ao Premium"
Hipótese: parte do CTR baixo é busca de navegação (endereço/horário) que a página não responde; título sozinho tem efeito limitado.

## SEO local — condomínio (29/09/2026)
personal-trainer-em-condominio-alphaville (21 impr, pos 8,4) e /personal-trainer-condominio-tambore: +4 FAQs do PAA e seção de planos sem valores (só no blog). Títulos intactos.
Canibalização a decidir: 5 URLs de condomínio (em/para × Alphaville/Tamboré + página do Tamboré) dividem ~35 impressões.

`blog/personal-trainer-aldeia-da-serra` — base (GSC até 15/09): 107 impressões, 6 cliques, posição 17,6. Visão geral por IA já cita o Montinho (29/09).
- Título antes: "Personal Trainer Aldeia da Serra | Montinho Personal Trainer" → depois: "Personal Trainer na Aldeia da Serra (Barueri): Planos | Montinho".
- Seção de planos sem valor, +5 FAQs (PAA + "Barueri ou Santana de Parnaíba?").

`blog/academias-em-alphaville` (30/09) — base (GSC até 15/09): 107 impressões, 3 cliques, posição 11,1.
- Título antes: "Academias em Alphaville: Guia Completo 2026" → depois: "Academias em Alphaville (Barueri): 24h, Wellhub e Premium 2026".
- Seção nova com os dados verificados pelo Montinho em lib/academias/base.ts (24h, Wellhub, TotalPass, faixa de preço), desambiguação de outros Alphavilles, +5 FAQs do PAA.

`blog/academias-em-barueri` (30/09) — base: 14 impressões, 0 cliques, posição 9,4 (o cluster é puxado por melhores-academias-de-barueri: 84 impr, pos 5,8).
- Título antes: "Academias em Barueri: Guia Completo 2026" → depois: "Academias em Barueri: Centro, 24h, TotalPass e Preços 2026".
- Seção-hub com links para as 14 páginas de academia de Barueri, +3 FAQs (TotalPass/Gympass, 24h, Centro). Sem dados de convênio de Barueri (não verificados).

`blog/academias-em-santana-de-parnaiba` (30/09) — base: 87 impressões, 2 cliques, posição 8,5.
- Título: "Academias em Santana de Parnaíba: Guia 2026" → "Academias em Santana de Parnaíba: Centro, Fazendinha e Preços 2026".
- Hub com links para as páginas de academia da cidade + Fábrica Premium, crianças/adolescentes, "de graça", desambiguação com o bairro de Santana; +3 FAQs.

`blog/academias-perto-de-alphaville` (30/09) — base: 86 impressões, 1 clique, posição 21,8.
- Título: "Academias Perto de Alphaville: Melhores Opções" → "Academia Perto de Mim em Alphaville: Opções por Região".
- Seção "por região" (Industrial, Iguatemi, Centro Comercial, Santana de Parnaíba, Tamboré, Aldeia, Castelo/estação) com links para 12 páginas; +3 FAQs. Feito sem print novo (intenção "perto de mim" veio dos prints de Barueri e Santana de Parnaíba).

## Ferramentas — rodada 1 (30/09/2026)

`/ferramentas/calculadora-de-proteina` — sem base do GSC (conector expirado; snapshot local só cobre SEO local).
- Título antes: "Calculadora de Proteína: Quantos Gramas por Dia" → depois: "Calculadora de Proteína por Dia e por Peso (g/kg)".
- Seção nova: quem não treina (0,8 g/kg), gestantes (~1,1 g/kg, DRI/National Academies), links para /alimentos (por alimento) e calculadora de whey. +4 FAQs do PAA (cálculo por kg, sedentário, gestantes, 100 g/dia).
- Fora: marcas (Herbalife, Growth, Nestlé, Piracanjuba). "App" não se aplica.

`/ferramentas/calculadora-tmb-tdee` (30/09) — sem base do GSC.
- Título antes: "Calculadora de TMB e TDEE: Gasto Calórico Diário" → depois: "Calculadora TMB e TDEE: Gasto Calórico Diário (Grátis)".
- Seção Katch-McArdle (TMB com percentual de gordura) com link para composição corporal; FAQ visível + FAQPage (5 perguntas: diferença, feminino, % gordura, musculação, déficit). Calculadora não alterada.

`/ferramentas/calculadora-deficit-calorico` (30/09) — sem base do GSC.
- Título antes: "Calculadora de Déficit Calórico para Emagrecer" → depois: "Calculadora de Déficit Calórico Grátis para Emagrecer (TDEE)".
- FAQ visível + FAQPage (5: calorias por dia, déficit diário, pelo TDEE, calorias dos alimentos, grátis) e links para /alimentos, FitChef, TMB. Calculadora não alterada. Fora: Unimed, micron-app.

`/ferramentas/calculadora-macros` (30/09) — sem base do GSC.
- Título antes: "Calculadora de Macros: Proteína, Carbo e Gordura" → depois: "Calculadora de Macros e Calorias: Emagrecer e Hipertrofia".
- FAQ visível + FAQPage (5: emagrecer, hipertrofia, TDEE, alimentos, grátis) + links TMB/alimentos/FitChef. Calculadora não alterada. Fora: Growth, Gorgonoid, "blog".

`/ferramentas/calculadora-1rm` (30/09) — sem base do GSC.
- Título antes: "Calculadora de 1RM: Descubra sua Carga Máxima" → depois: "Calculadora de 1RM: Carga Máxima e Tabela de Porcentagem".
- FAQ visível + FAQPage (4: o que é, cálculo com Epley e Brzycki, tabela de %, protocolo do teste). Calculadora não alterada.

`/ferramentas/zonas-de-frequencia-cardiaca` (30/09) — sem base do GSC.
- Título antes: "Calculadora de Zonas de Frequência Cardíaca por Idade" → depois: "Zonas de Frequência Cardíaca: Calculadora por Idade (Z1 a Z5)".
- FAQ visível + FAQPage (5: as 5 zonas, Z1–Z5 corrida/ciclismo, aeróbica × anaeróbica, queima de gordura, Garmin/Apple Watch/Strava). Calculadora não alterada.

`/ferramentas/calculadora-calorias-caminhada` (30/09) — sem base do GSC.
- Título antes: "Calculadora de Calorias da Caminhada: Tempo, Km e Passos" → depois: "Calorias da Caminhada: Calculadora por Tempo, Km e Passos".
- Tabela nova por distância (1, 3, 5, 7, 10 km), +4 FAQs (km, 2 horas, 500 kcal, diabetes/OMS 150–300 min). Números saem de lib/caminhada.ts. Calculadora não alterada.

`/ferramentas/calculadora-calorias-bicicleta` (30/09) — sem base do GSC.
- Título antes: "Calculadora de Calorias na Bicicleta: Rua e Ergométrica" → depois: "Calorias na Bicicleta: Calculadora para Rua e Ergométrica".
- +5 FAQs do print (500 kcal, 20 min ergométrica leve/horizontal, 1 km, 40 min/dia, hérnia de disco), números calculados por lib/bicicleta.ts. Calculadora não alterada.

`/ferramentas/calculadora-whey` (30/09) — sem base do GSC.
- Título antes: "Calculadora de Whey Protein: Quanto Tomar por Dia?" → depois: "Quanto Whey Tomar por Dia? Calculadora por Peso e Objetivo" (termo exato do autocompletar primeiro).
- +5 FAQs do print (70 kg, mais de 30 g, 2x/dia e 4 scoops, Mounjaro/GLP-1, cálculo renal e gastrite → médico). Calculadora não alterada. Fora: Growth, Integralmédica.

`/ferramentas/calculadora-creatina` (30/09) — sem base do GSC.
- Título antes: "Calculadora de Creatina: Quanto Tomar por Dia?" → depois: "Quanto de Creatina Tomar por Dia? Calculadora e Tabela por Peso".
- +5 FAQs (70 kg, 10 g, 20 g/saturação, colher/scoops, hipertrofia). Calculadora não alterada. Fora: Dark Lab, Growth.

`/ferramentas/calculadora-corrida` (30/09) — sem base do GSC.
- Título antes: "Calculadora de Corrida: Pace, Tempo e Calorias" → depois: "Calculadora de Pace: Corrida, Esteira (km/h), Tempo e Calorias".
- Tabela nova pace × km/h × tempo (5k, 10k, meia, maratona), +3 FAQs (cálculo manual, converter para esteira, meia maratona). Calculadora não alterada. Fora: Tempo Run, Corrida Perfeita, Strava; "pace natação" (outra conta, por 100 m).

`/ferramentas/composicao-corporal` (30/09) — sem base do GSC.
- Título antes: "Calculadora de Composição Corporal e Bioimpedância" → depois: "Percentual de Gordura: Composição Corporal e Bioimpedância".
- +4 FAQs (como se calcula: fita/Marinha, dobras Jackson-Pollock 3/7, bioimpedância, DXA; 20%; 23%; 70 kg é gordo?). Calculadora não alterada.
- Descompasso de intenção: a busca quer CALCULAR o % (fita ou dobras); a ferramenta parte do % pronto. Proposta ao Montinho: modo "estimar pela fita (Marinha)" — decisão dele.

`/ferramentas/simulador-emagrecimento` (30/09) — sem base do GSC.
- Título antes: "Simulador de Emagrecimento: Quanto Tempo até a Meta?" → depois: "Quanto Tempo para Emagrecer 10 kg? Simulador de Emagrecimento".
- +5 FAQs (10 kg em 1 mês/20 dias, 2 ou 3 meses, caminhando, na academia, sem comer), faixa 0,5–1%/semana de lib/meta.ts. Simulador não alterado. Fora: "cardápio para perder 10 kg pdf" (pauta de isca), livro Dieta do Metabolismo Rápido.

`/ferramentas/calculadora-volume-treino` (30/09) — sem base do GSC.
- Título antes: "Calculadora de Volume de Treino: Séries por Músculo" → depois: "Quantas Séries por Semana para Hipertrofia? Calculadora de Volume".
- FAQ visível + FAQPage (6: séries por grupo/músculo, 3 ou 4 séries, repetições/7 reps, 3×15 vs 4×12, exercícios por treino, 4x/semana). Calculadora não alterada.

`/ferramentas/calculadora-calorias-natacao` (30/09) — sem base do GSC.
- Título antes: "Calculadora de Calorias na Natação: Por Nado e Tempo" → depois: "Natação Gasta Quantas Calorias? Calculadora por Nado e Tempo".
- +5 FAQs (1 km/500 m/2 km com premissa de 30 min/km, 45/50 min, aula de iniciante, × corrida/academia, diabetes/insuficiência cardíaca → médico). Números de lib/natacao.ts. Calculadora não alterada.

`/ferramentas/calculadora-calorias-pular-corda` (30/09) — sem base do GSC.
- Título antes: "Calculadora de Calorias Pulando Corda: Blocos e Saltos" → depois: "Pular Corda Gasta Quantas Calorias? Calculadora por Tempo e Saltos".
- +4 FAQs (por minuto e 5/15/20/30 min, 100/200/500 pulos, equivalente a 1 h de caminhada e × corrida, diabetes/gravidez → médico). Números de lib/corda.ts e lib/caminhada.ts. Calculadora não alterada.

`/ferramentas/calculadora-calorias-spinning` (30/09) — sem base do GSC. Já aparece na 1ª página para "spinning gasta quantas calorias" (print de 30/09).
- Título antes: "Calculadora de Calorias no Spinning: Watts e Aula" → depois: "Spinning Gasta Quantas Calorias? Calculadora por Aula e Watts".
- +4 FAQs (30/40/45/50 min, × musculação, × esteira, frequência/todo dia). Números de lib/spinning.ts. Calculadora não alterada. Fora: "antes e depois", "como fica o corpo" (fotos, sem fonte).

`/ferramentas/calculadora-calorias-escada` (30/09) — sem base do GSC. Já aparece na 1ª página para "subir escada gasta quantas calorias" (print de 30/09).
- Título antes: "Calculadora de Calorias Subindo Escada: por Andar" → depois: "Subir Escada Gasta Quantas Calorias? Calculadora por Andar e Tempo".
- +5 FAQs (5 a 60 min, 5/8/10/12/14/18 andares, 100 degraus, 20 min emagrece, gravidez/insuficiência cardíaca → médico). Números de lib/escada.ts. Calculadora não alterada.

`/ferramentas/calculadora-calorias-danca` (30/09) — sem base do GSC. Já na 1ª página para "dança gasta quantas calorias".
- Título antes: "Calculadora de Calorias na Dança: Forró, Funk e Salão" → depois: "Dança Gasta Quantas Calorias? Calculadora por Ritmo e Tempo".
- +4 FAQs (20/30/60/120 min, 1 h por dia e quilos, dança do ventre/K-pop/em casa, hérnia de disco → médico). Calculadora não alterada.

`/ferramentas/calculadora-calorias-futebol` (30/09) — sem base do GSC.
- Título antes: "Calculadora de Calorias no Futebol: Pelada e Futsal" → depois: "Futebol Gasta Quantas Calorias? Calculadora de Pelada e Futsal".
- +4 FAQs (30/40/60 min, jogador por jogo, qual esporte gasta mais/1.000 kcal, 2 mil kcal por dia). Números de lib/futebol.ts. Calculadora não alterada.

`/ferramentas/calculadora-calorias-zumba` (01/10) — sem base do GSC.
- Título antes: "Calculadora de Calorias na Zumba: Aula e Quilos" → depois: "Calculadora de Zumba: Calorias por Aula, 30, 45 Minutos e 1 Hora".
- +3 FAQs (45 min, 2x por semana, 7.000 kcal/4 kg em 15 dias). Calculadora não alterada. Fora: "zumba online grátis/para iniciantes" (aula, não calculadora), "pão com 2 ovos".

`blog/caminhada-na-esteira-inclinada` (01/10) — sem base do GSC.
- Ferramenta trocada: calculadora de FC → calculadora de caminhada (conta do leitor: calorias do 12-3-30). Decisão do Montinho.
- Título antes: "Caminhada Inclinada na Esteira: Método 12-3-30 Funciona?" → depois: "Método 12-3-30 na Esteira: Funciona? Calorias e Como Fazer".
- Seção nova: calorias por peso (lib/caminhada.ts), quanto é 12% de inclinação, 12-5-30. +3 FAQs (funciona, minutos para 1 kg, 30 min todo dia). updatedAt 01/10.

## 2026-09-30 — por-que-ramon-dino-perdeu-mr-olympia-2026 (novo) e resultado-classic-physique-mr-olympia-2026
- Prints: "por que ramon dino perdeu" e "ramon dino lesão". PAA: para quem perdeu, o que aconteceu no Olympia, qual a polêmica, o que aconteceu hoje, lesão.
- Novo artigo com H2/FAQ dessas perguntas. Resultado: top 5 completo, premiação, declaração de Ramon (updatedAt 30/09).
- Fora de escopo (pauta): "por que Ramon saiu da Max / da Growth", "quantos cm de braço" — sem fonte verificada ainda.

## 2026-09-30 — /ferramentas/calculadora-calorias-eliptico
- Antes: "Calculadora de Calorias do Elíptico: Por Tempo e Peso"
- Depois: "Calorias no Elíptico: 10, 20, 30 Minutos e 1 Hora (Calculadora)"
- Prints "elíptico calorias": por minuto, 10/15/20/30/40 min, 1 hora, gastas, calculadora; PAA 30 min, perder barriga, elíptico x esteira, 20 min emagrece; relacionadas elíptico x bicicleta, benefícios abdômen, para que serve.
- Tabela por tempo passa a ter 15 e 40 min; kcal por minuto no texto; FAQ: por minuto, 15, 40, 1 hora, 20 min emagrece, elíptico x bicicleta; "perder barriga" reescrito como pergunta real. Calculadora intocada.

## 2026-09-30 — /ferramentas/calculadora-calorias-boxe
- Antes: "Calculadora de Calorias no Boxe: Aula e Rounds"
- Depois: "Boxe Queima Quantas Calorias? 30 Minutos, 1 Hora e Aula"
- Prints "boxe calorias": treino/aula, 20 min, 30 min, 1 hora, por hora, sombra, queima/perde; PAA 1h de boxe, boxe x academia, qual luta queima mais, 500 kcal em 30 min; relacionadas musculação 1h, muay thai, luva/treino de boxe.
- Seção nova "Boxe por tempo: 20, 30 minutos e 1 hora" (sombra/saco/sparring, 70 kg) com link para jiu-jitsu; FAQ: 1h, 30 min, 20 min, sombra, qual luta queima mais (rola x sparring), 500 kcal em 30 min. Calculadora intocada.
- Pauta: muay thai (sem ferramenta), luva de boxe (fora do tema).

## 2026-09-30 — /ferramentas/calculadora-calorias-jiu-jitsu
- Antes: "Calculadora de Calorias no Jiu-Jitsu: Aula e Rolas"
- Depois: "Jiu-Jitsu Queima Quantas Calorias? Por Hora, Aula e Rola"
- Prints "jiu jitsu calorias": por hora, queima (muitas) calorias, treino/aula, perde, gastas, kcal; PAA arte marcial que mais queima, emagrece antes e depois, hérnia de disco; relacionadas musculação 1h, muay thai, tabela de MET, kimono.
- Seção "Jiu-jitsu: calorias por hora" (60–100 kg: só técnica, aula com 3 rolas, rola sem parar) + tabela de MET e link para o boxe; FAQ: por hora, queima muitas calorias?, arte marcial que mais queima, tabela de MET. Calculadora intocada.
- Pauta: hérnia de disco e jiu-jitsu (saúde, precisa fonte), muay thai; kimono fora do tema.

## 2026-09-30 — /ferramentas/calculadora-calorias-muay-thai (NOVA)
- Título: "Muay Thai Queima Quantas Calorias? Por Hora e Por Aula"
- Prints "muay thai calorias": por hora, gastas, queima (muitas), treino, quantas perde em 1 hora; PAA arte marcial que mais queima, academia x muay thai, ajuda a emagrecer, define o corpo; relacionadas emagrece quantos quilos por semana, 1 hora queima quantas, define o corpo feminino, benefícios/malefícios.
- Motor lib/muaythai.ts: Compêndio 2011, 15425 (5,3 METs, técnica) e 15430 (10,3, ritmo de luta, cita muay thai), descanso 1,3. Rounds fortes = manopla, saco em ritmo de luta, sparring. METs importados do jiu-jitsu.
- Embutida em /blog/muay-thai-emagrece (ARTIGOS_COM_CALCULADORA_MUAY). Tag "muay thai" saiu do cartão do boxe no catálogo.
- Pauta: benefícios do muay thai (mente, corpo feminino/masculino, adolescentes), desvantagens, define o corpo em quanto tempo.

## 2026-09-30 — /ferramentas/calculadora-calorias-crossfit
- Antes: "Calculadora de Calorias no CrossFit: Aula e WOD"
- Depois: "CrossFit Queima Quantas Calorias? Por Hora, Aula e WOD"
- Prints "crossfit calorias": por hora, por treino/aula, iniciante, 1 hora, 30 e 50 minutos, remo, air bike, gasta mais que musculação, conversor; PAA 1 hora, academia x crossfit, elimina barriga, artrite reumatoide; relacionadas resultados 1 mês, emagrece quantos quilos/em quanto tempo, define o corpo, dá músculo.
- Seção "CrossFit: calorias por hora e por minuto" (60–100 kg) com link para HYROX; FAQ: 1 hora, por minuto, 30 min, 50 min, iniciante, CrossFit x musculação (resposta honesta: aula inteira ≈ 1 h de musculação vigorosa), remo (8,5 METs, mesmo valor da calculadora de HYROX). Calculadora intocada.
- Pauta: air bike (sem MET verificado), artrite reumatoide (saúde, fonte médica), resultados em 1 mês, CrossFit dá músculo.

## 2026-09-30 — /ferramentas/calculadora-calorias-hyrox
- Antes: "Calculadora de Calorias no Hyrox: Prova e Estações"
- Depois: "HYROX Queima Quantas Calorias? Prova, Treino e Estações"
- Prints "hyrox calorias": treino calorias, queima/gasta quantas, ou crossfit, nutrition, campeonato; PAA quantas calorias, peso oficial, 10 esportes que mais queimam, precisa musculação. A visão por IA cita "www.mo..." com o ícone M (provável fonte: este site).
- Seção "Treino de HYROX: quantas calorias?" (60–100 kg; 10 aquecimento + 40 circuito no MET médio das estações + 10 pausa, estimativa declarada) com link para CrossFit; FAQ: por hora, treino, HYROX x CrossFit, precisa musculação. Calculadora intocada.
- Pauta: peso oficial das estações (precisa fonte oficial HYROX), nutrição para HYROX, esportes que mais queimam calorias.

## 2026-09-30 — /ferramentas/previsor-sao-silvestre
- Antes: "Previsor São Silvestre 2026: Qual Seu Tempo nos 15 km?"
- Depois: "Previsor São Silvestre 2026: Tempo Médio e Seu Tempo nos 15 km" (a marca "Previsor São Silvestre 2026" já aparece no autocompletar; mantida no início).
- Prints "são silvestre tempo" e "são silvestre 15km": tempo médio, recorde, de prova, limite, máximo, do vencedor, real, 2025; PAA recorde, tempo médio 21 km, quantos km 2026, tempo máximo; relacionadas 42 km, quantos km, percurso, inscrição, valor, premiação, vencedores, pódio 2025.
- Seção "Tempo médio e pace na São Silvestre" (1h10 a 2h30 → pace) + recorde masculino 42min59s (Kandie, 2019: Gazeta Esportiva, Tupi, Wikipédia), vencedores 2025 44min28s / 51min08s (CNN, Olympics.com, SBT), tempo limite 2h30 da última onda (regulamento oficial 2025). FAQ: recorde, vencedor, tempo limite, quantos km, pace para 1h30, 42 km?
- Fora: recorde feminino (fontes divergem: 48min35s x 48min48s), "sempre foi 15 km" (precisa 2 fontes), inscrição/valor (já no artigo de inscrição), 21 km (outra prova).

## 2026-09-30 — /consultoria-online (landing page do Google Ads)
- Antes: "Consultoria Online de Treino | Personal Trainer Online — Montinho"
- Depois: "Consultoria Online de Treino Personalizado com Personal Trainer" (+ " | Montinho Personal Trainer" do template; o título antigo repetia a marca); descrição com "personal trainer online" e "como funciona".
- Prints "consultoria online de treino" e "personal trainer online": como funciona, e dieta, academia, personalizado, valor, grátis, vale a pena, melhor, mulher, ao vivo, barato; PAA valor, vale a pena, melhores consultorias, melhor aplicativo, 3x por semana.
- Só FAQ (topo, CTAs e ordem intocados; sem preço): como funciona, vale a pena, online x presencial, inclui dieta (não), como escolher, versão grátis (não, confirmado pelo Montinho), serve para mulheres; "Quanto custa" virou "Qual o valor de uma consultoria online de personal trainer?".
- Medir: taxa de conversão da campanha antes x depois de 30/09 (mudança única, para atribuição).
- Fora: "ao vivo" e "melhor aplicativo" (não confirmado se há aula ao vivo ou app).

## 2026-10-01 — /consultoria-online e /consultoria (reposicionamento de copy)

Marco para comparar conversão do Google Ads antes/depois (landing page
/consultoria-online). Mudou SÓ texto visível: subtítulo do hero, frase da
prova no topo, seção "O que acontece depois que o treino chega" (antes
"Tudo o que está incluso"), passos 4–5, um item do comparativo, fechamento,
rótulos "Falar com o Montinho" (botão final e barra fixa). Saiu a frase de
escassez ("número limitado de alunos"). Preservados: URL, H1, title, meta
description, schema, mensagens do WhatsApp, data-cta/eventos. Comparar
taxa de clique no WhatsApp/sessão e leads com Ref da LP: 14 dias antes ×
14 dias depois.

## 2026-10-05 — Mapa Muscular: páginas de grupo (/exercicios/*)

Seções `extras` a partir dos prints: peito, glúteos, posterior de ombro,
costas (description nova aprovada), bíceps, tríceps, abdômen, quadríceps.

- **Pauta: "treino de abdômen rápido"** (Outras pessoas pesquisaram, em
  exercícios para abdômen). Canibalização: já existem
  `treino-de-abdomen-em-casa`, `quantos-abdominais-por-dia`,
  `treino-de-30-minutos-funciona` e `abdomen-inferior-exercicios`. Antes
  de artigo novo, avaliar virar seção "treino rápido (10–15 min)" em
  `treino-de-abdomen-em-casa`. Pedir prints de "treino de abdômen rápido".
- Pauta: "treino de costas completo pdf" (isca, fora da página de grupo).

## Registro de prints por ferramenta (conferido em 06/10/2026)

Antes de pedir prints, conferir esta lista E o histórico do git
(`git log -i --grep="intenç\|prints\|buscas"`). Em 06/10 uma lista de
"pendentes" saiu errada porque várias páginas não estavam registradas aqui.

Com prints aplicados: Beliscômetro (02/10, #658), Simulador do Fim de Semana
(24/09, #487), Whey (03/10, #670), Simulador de Ganho de Massa (#711),
Muay thai (#712), Calorias por atividade, Potencial natural (#714), Quanto
tempo para ter shape (#715), Polichinelos (#716, título em #776), Teste de
mobilidade (#717), Monte seu Cardápio (#718), Massa magra GLP-1 (#719),
Artes marciais (#720), Classic Physique (#721), Conversor U-100 (#722), Meu
Shape 12 semanas (#723), Mata a Vontade (#724), Caminhada (#725),
Musculação (#726), Passos (#731), Percentual de gordura (#732), Teste de
Cooper (#733), IMC (#737), Descanso entre séries (#739), Substituidor
(#743–#746), Comparador (#764–#766), Corrida, Bicicleta, Meta de peso,
Consultoria online (#608), São Silvestre (#607), HYROX (#606).

Prints de 06/10 aplicados: Treino Para Minha Rotina (3x e 4x por semana),
Superávit calórico, Relação cintura-altura, Cafeína. Fora/pauta: "treino 3x
semana pdf" (isca), "superávit calórico preço/onde comprar/remédio"
(produto homônimo), "relação cintura-quadril" (outra ferramenta),
"quanto tempo diminui a barriga", "o que comer antes de treinar de manhã".

### habitos-que-sabotam-seu-emagrecimento (06/10)
- Prints "hábitos que atrapalham o emagrecimento": +6 FAQs (o que mais atrapalha / maior vilão, idade mais difícil — Pontzer 2021, sinais de metabolismo lento, hormônio, 10 kg em 7 dias, perda de peso preocupante → médico).
- Fora: frases, artigo científico, "5 alimentos que não deixam emagrecer", tabela de alimentos e o que comer (nutrição), doenças que causam perda de peso (saúde).
- Pendente aprovação: metaDescription termina em "..." (mostrar ATUAL/PROPOSTA/MOTIVO).

### como-prevenir-lesoes-no-treino (06/10)
- Prints "como prevenir lesões na musculação": +6 FAQs (evitar lesão muscular, como saber se lesionei, tipos de lesão, machuquei a lombar → travou-a-lombar, exercícios que prejudicam a coluna, malhei perna e não consigo andar → DOMS). Sem diagnóstico: sinais de alerta → médico/fisioterapeuta.
- Fora: pdf, artigo científico, musculação emagrece, benefícios da musculação feminina, "o que tomar" (remédio).

### erros-comuns-no-treino-de-musculacao (06/10)
- Prints "erros na musculação": +4 FAQs (erros no ganho de massa, pior inimigo da hipertrofia, carga leve demais, amplitude/descida). Já cobria erro mais comum e quantas vezes por semana. O artigo aparece no autocompletar do Google.

### por-que-voce-nao-consegue-emagrecer (06/10)
- Prints "por que não consigo emagrecer": +8 FAQs (mesmo com dieta e exercício, já tentei de tudo, não consigo parar de comer, doença/hormônio, menopausa, Mounjaro → dose é do médico, jejum intermitente, barriga).
- Fora: livro, Desire Coelho (pessoa), frases, "5 alimentos" (nutrição), "estou deprimida" (saúde mental — não tratar em FAQ).

### como-nao-perder-o-shape-no-natal (06/10)
- Prints "como não engordar no natal": +4 FAQs (como não engordar, 10 kg até o Natal, 4 kg em um mês, o que mata a fome). Fora: gestação/gravidez, barriga, "o que jantar à noite" (cardápio).

### como-aproveitar-ceia-sem-exagerar (06/10)
- Prints "ceia de natal saudável": +5 FAQs (como fazer, o que comer sem engordar, light/low carb, simples e barata, sobremesa fit). Sem cardápio nem receita (regra de não prescrever nutrição).
- Pauta: "receitas de natal saudáveis", "lista de ceia para 20 pessoas" (fora do escopo). "Opções de ceia antes de dormir" é outro sentido de ceia.

### como-manter-dieta-festas-fim-de-ano (06/10)
- Prints: +5 FAQs (pular refeições antes da festa, álcool, quantos kg até o Natal, desinchar 3 kg em 3 dias, voltar à dieta depois). Fora: pdf/livro, "o que comer na ceia à noite" e "que comida servir" (cardápio).

### como-evitar-ganhar-peso-nas-ferias (06/10)
- Prints "como não engordar nas férias": +4 FAQs (buffet/café incluso, 2 kg em 1 semana, desinchar depois das férias, se movimentar sem treinar). Já cobria o que comer, álcool, treino sem academia.

### como-manter-massa-muscular-nas-ferias-verao (06/10)
- Prints "perder massa muscular nas férias": +4 FAQs (1 semana, 15/20 dias, recuperar / memória muscular, preciso treinar nas férias). Um dos prints era de outra busca ("banco do povo") e foi ignorado.

### o-que-fazer-entre-natal-e-ano-novo (06/10)
- Prints "treino entre natal e ano novo": +4 FAQs (treino curto em casa, treinar de ressaca, método 12-3-30, treinar pouco perde o resultado). Fora: frase para treinar no frio, meta de treinos por ano.

### como-voltar-rapidamente-apos-festas (06/10)
- Prints "voltar a treinar depois das festas": +4 FAQs (como voltar, depois de 2 semanas, depois de 1 mês ou mais, academia depois do jantar). Fora: frase motivacional; 12-3-30 já está em o-que-fazer-entre-natal-e-ano-novo.

### como-voltar-rotina-depois-do-carnaval (06/10)
- Prints "voltar à rotina depois do carnaval": +3 FAQs (como voltar à rotina, retomar treinos após tempo parado, treinar ajuda a voltar ao ritmo). Fora: "o que significa voltando a rotina", "por que a Quaresma acontece depois do Carnaval".

### como-voltar-academia-depois-de-parado (06/10)
- Prints "como voltar a treinar depois de parado" aplicados NESTE artigo (não em como-recuperar-ritmo-dos-treinos): é ele que já recebe a busca (237 impressões, posição 7,7, contra 8 impressões do outro). Evita canibalização.
- +7 FAQs (1 semana, 1 mês, 3 meses, anos, quanto tempo para perder músculo, memória muscular, ânimo). Fora: frases, "tem crase", vídeos.

### vale-a-pena-comecar-academia-agora (07/10)
- Prints "vale a pena começar academia": +6 FAQs (vale a pena fazer academia, 1x por semana, pagar academia cara, resultado com 1 mês, 30 minutos por dia, musculação emagrece). Fora: "é vantajoso abrir uma academia" (outra intenção), "prancha".

### retatrutida-faz-perder-musculos (07/10)
- Prints "retratutida perde massa magra" (busca que mais cresceu no artigo: 31 → 98 impressões/semana): +6 FAQs (perde massa magra, preserva massa muscular, quantos kg se perde, como age, perdi muita massa magra, é melhor que Mounjaro). Grafia "retratutida" incluída. Fora: perde cabelo, dose, efeito colateral (decisão médica / outra pauta), bimagrumabe (já tem artigo).

### como-manter-motivacao-apos-carnaval (07/10)
- Prints "como manter a motivação para treinar": +6 FAQs (ter motivação para malhar, motivação na academia, treinar em casa, sem disposição, o que tomar para ter ânimo, 3 pilares da musculação). Fora: frases/status, motivação para estudar, "3 elementos da motivação", como motivar alguém.
- Obs.: o anúncio da campanha "Pesquisa | Consultoria Online | Conversão" aparece nessa busca (marcada como qualificada).

### Batalha dos Wheys — /ferramentas/comparador-whey-protein (prints 08/10, ainda não publicada)
- "comparador de whey": autocompletar = comparador de whey protein, comparador whey isolado. Concorrentes: myfoodcompare, Compare Suplementos, calculadora da própria Growth, Proteste. IA = tipos (concentrado/isolado/hidrolisado). Relacionadas: whey dux, whey growth, whey isolado, teste whey anvisa, teste whey inmetro, proteste whey, calculadora whey gorgonoid.
- "melhor whey custo benefício": autocompletar = 2026, isolado, do mercado, reddit, para emagrecer, e sabor, hoje. PAA = 5 melhores whey; por que a Growth é tão barata; marca mais confiável; mais gostoso e barato. Relacionadas: para ganhar massa, 100% puro, growth, para emagrecer e definir.
- Decisão: uma página (comparador) cobre "comparador" + "custo-benefício"; "confiável / teste Anvisa-Inmetro-Proteste" vira seção com fonte, nunca selo inventado; "isolado" fica como filtro/modo, não página separada, até ter dados.

### personal-trainer-alphaville (08/10) — primeiro teste com Answer the Public
- Export "personal trainer alphaville": personal trainer alphaville (90/mês), em alphaville (30), alphaville sp (10); demais termos sem volume. Os dois CSVs recebidos eram idênticos.
- PAA (23 perguntas): a página já cobria 1h, 3x/semana e "é vantajoso". +4 FAQs: 2x/semana dá resultado; quanto tempo dura a aula; academia sem personal dá resultado; como funciona o pagamento (sem preço publicado).
- Fora: "ironberg alphaville" (atendimento não confirmado lá), nome de outra profissional, "personal mulher", "quanto ganha um personal CLT" (intenção de quem quer ser personal), "pode treinar 1 hora da manhã".
- Processo: a partir daqui o export do Answer the Public + 1 print da primeira página substitui os 4 prints (regra no AGENTS.md).

### personal-trainer-barueri (08/10) — Answer the Public
- Export: "personal trainer em barueri" 110/mês (CPC US$ 0,56). Novidade do export: prompts de ChatGPT/Gemini (preço, a domicílio, online, emagrecimento, iniciantes, reabilitação, "como escolher", "academias com personal incluso", "feminina").
- A página já cobria 1 mês, 3x/semana, 3 ou 5 vezes, é vantajoso, domicílio, online, iniciantes, idosos, emagrecimento. +4 FAQs: quanto custa 2x/semana (sem valor); melhor com ou sem personal; diferença coach × personal; como escolher personal em Barueri.
- Fora: salário/faculdade/bio do Instagram/"outros nomes" (intenção de quem é ou quer ser personal), "qual horário o músculo cresce" (pauta de blog), "personal feminina", "academias com personal incluso" (não afirmar academia não confirmada).
- 08/10, 2º export (modelos de IA): ChatGPT cita "Montinho" entre os personal trainers de Alphaville "com avaliações positivas" (ao lado de outros 4 nomes). +2 FAQs: quanto custa 2x/semana (sem valor) e como escolher um bom personal em Alphaville. Pendentes de confirmação do Montinho: treino ao ar livre e em grupos pequenos/dupla.

### personal-trainer-tambore (08/10) — Answer the Public
- Export sem aba de volume do Google; PAA quase igual ao de Alphaville (+ Smart Fit, Goiânia/Fortaleza). Prompts de IA: emagrecimento, grupo, iniciantes, reabilitação, avaliação física completa, domiciliar, horários flexíveis, online, hipertrofia, "como escolher".
- A página já cobria 1h, 3x/semana, taxa de personal externo, é vantajoso, iniciantes/60+, restrições, pouco tempo, online. +4 FAQs: 2x/semana (sem valor), duração da aula, como funciona o pagamento, como escolher (com regra de condomínio para personal externo).
- Fora: Smart Fit (preço/salário/diária), outras cidades, salário CLT, "pode treinar 1 hora da manhã". Pendente de confirmação: treino em grupo e avaliação física completa.
- 08/10: Montinho confirmou treino ao ar livre, em dupla/grupo pequeno e avaliação física. +3 FAQs em cada página local (Alphaville, Barueri, Tamboré), com redação diferente por página.

### personal-trainer-santana-de-parnaiba (08/10) — Answer the Public
- Export sem volume do Google. PAA: valor médio, 3 ou 5 vezes, 1 mês, 3x/semana, vale a pena, "3 motivos para treinar com personal". IA: domicílio, online, emagrecer, hipertrofia, reabilitação, "o que perguntar a um personal", agendar avaliação, aula experimental.
- A página já cobria valor/1h/3x, vale a pena, emagrecer, condomínio, frequência, iniciantes, idosos, online, casa. +6 FAQs: 3 ou 5 vezes; 3 motivos; o que perguntar antes de contratar; ar livre; dupla/grupo; avaliação física.
- Fora: Teresina, "melhores personal trainers do Brasil", horário em que o músculo cresce (pauta). Pendente: aula experimental (confirmar se existe).

### blog/personal-trainer-aldeia-da-serra (08/10) — Answer the Public
- PAA: 1h, 2x/semana, 3 ou 5 vezes, diferença instrutor × personal (cluster forte), Ironberg/CrossFit (fora). IA: domicílio, emagrecimento, idosos, reabilitação, hipertrofia, "como escolher", sessão experimental.
- Já cobria: 1 mês, 3x, é vantajoso, emagrecer, divisa Barueri/Santana, condomínio, casa, ar livre, restrição médica, lombar, deslocamento. +6 FAQs: instrutor × personal; 3 ou 5 vezes; 2x/semana (sem valor); dupla/grupo; avaliação física; como escolher. updatedAt 08/10.
- Fora: Ironberg, CrossFit, salário de instrutor, "como se escreve personal trainer", "maior academia do mundo".

### PAA dos exports locais → FAQ de artigos existentes (08/10)
Perguntas informativas que apareceram nos exports locais e já tinham artigo (sem criar página nova, para não canibalizar):
- sono-e-crescimento-muscular: "Qual horário o músculo cresce?" (Barueri, Santana, Aldeia).
- frequencia-de-treino: "É melhor treinar 3 ou 5 vezes na semana?".
- quanto-tempo-para-aparecer-resultado-na-academia: "É possível ver resultado com 1 mês de academia?".
- primeira-semana-na-academia: "O que muda no corpo com 1 semana de academia?".
updatedAt 08/10 nos quatro. Artigo novo candidato: instrutor × coach × personal (aguarda export + print).

### blog/diferenca-entre-instrutor-de-academia-e-personal-trainer (novo, 08/10)
- Export + prints "diferença entre instrutor e personal trainer": volume ~40/mês somando variações. Autocompletar: instrutor de academia e personal, precisa ser formado, o que faz, é professor, quanto ganha, precisa de faculdade, plural. PAA: é o mesmo que personal; é obrigatório ter instrutor; quanto custa 1h; instrutor é professor. IA: atendimento coletivo × exclusivo, custo incluso × à parte, ambos formados com CREF. Concorrentes: UniFOA, Engenharia do Corpo, vídeos YouTube/Instagram.
- Fato com fonte: Lei nº 9.696/1998 (Planalto), com redação da Lei 14.386/2022 para o diploma.
- Fora: salário/CBO/faculdade como carreira, plural/grafia, instrutor de autoescola. "É obrigatório ter instrutor na academia?" ficou de fora por falta de fonte oficial verificada.
- Ferramenta: ARTIGOS_SEM_FERRAMENTA.

### blog/treinar-2-vezes-por-semana-da-resultado (novo, 08/10)
- Export + prints "treinar 2 vezes por semana": principal "treinar 2 vezes por semana dá resultado" (40/mês); "treinar perna 2 ou 3 vezes" (40, pauta à parte); YouTube "treinar duas vezes por semana" (30). Autocompletar/relacionadas: é bom, emagrece, hipertrofia, full body, divisão, feminino, o mesmo músculo. PAA do export quase todo fora do tema (fibromialgia, bursite, nutrição). SERP: Hipertrofia.org, Smart Fit, Correio Braziliense, YouTube (Leandro Twin).
- Canibalização: quantos-dias-por-semana-treinar é o guia geral (GSC sem buscas de "2 vezes"); o novo artigo foca o cenário de 2 dias e linka para ele, para full-body-vs-divisao-abc e treinar-o-mesmo-musculo-duas-vezes-por-semana.
- Fontes: OMS 2020 (≥2 dias/semana de fortalecimento), Schoenfeld 2016 (PMID 27102172) e Schoenfeld, Grgic, Krieger 2019 (doi 10.1080/02640414.2018.1555906).
- Ferramenta: link da calculadora de volume (ARTIGOS_COM_LINK_VOLUME; embed no teto).
- Achado: 2 artigos antigos citam o PMID 27102172 como "Ralston et al."; o registro é de Schoenfeld 2016. Correção pendente de aprovação.

### Personal a domicílio — 5 páginas (08/10) — Answer the Public
- Export "personal trainer a domicílio": 50/mês (Google e YouTube), "em domicílio" 10, "valores" 10; muito ruído em espanhol/italiano. PAA: hora do personal, 3 ou 5 vezes, "definir o corpo treinando em casa", "ficar musculoso em casa", personal × educador físico. IA: idosos, avaliação física inicial, equipamento, emagrecimento, planos, pagamento com cartão, aula experimental.
- Ritmo: 5 páginas num PR só (mesmo tipo de mudança, texto diferente por página, revertível em um commit).
- +2 Alphaville (definir em casa, idosos); +4 Barueri (músculo em casa, equipamento, idosos, avaliação); +3 Aldeia, +3 Santana, +3 Tamboré (resultado em casa, idosos, avaliação). updatedAt 08/10 nos 4 posts do blog.
- Fora: Smart Fit Coach, salário, faculdade, insuficiência cardíaca/diabetes (médico), "10 agachamentos por dia". Pendentes de confirmação: pagamento com cartão, aula experimental.

### Personal em condomínio (08/10) — Answer the Public + confirmações
- Export "personal trainer condomínio": "em condomínio" 10/mês. PAA: Wellhub/Gympass, 3 ou 5 vezes, salário, academia de condomínio (custo, regras). IA: idosos, grupos/casais, avaliação física, credenciais/requisitos legais, aula experimental, online.
- condominio-tambore +3 (idosos, aula experimental, credenciais/CREF com Lei 9.696); blog em-condominio-alphaville +3 (idosos, aula experimental, credenciais); blog para-condominio-alphaville +3 (dupla, avaliação, aula experimental). updatedAt 08/10 nos posts.
- Montinho confirmou cartão de crédito e aula experimental (08/10): frase de cartão nas respostas de pagamento (Alphaville, Tamboré); +aula experimental em Alphaville, Tamboré, Barueri, Santana, Aldeia; +cartão em Barueri, Santana, Aldeia.
- Fora: Wellhub/Gympass, salário/piso, custo de montar academia no condomínio, Smart Fit.
- Obs.: há dois posts de condomínio em Alphaville (em-condominio e para-condominio) com intenção muito próxima — candidatos a consolidação.

### Quanto custa personal trainer — 5 páginas locais (08/10) — Answer the Public
- Export: "quanto custa um personal trainer" 2,9 mil/mês; "por mês" 320; "particular" 140; "hora" 110 (Bing); "contratar" 70; "na smart fit" 50; "2 vezes por semana" 20; "online" 20; várias capitais (fora da área).
- +3 Tamboré (2x, online mais barato, pagamento/cartão); +4 Alphaville (2x, por mês, online, cartão); +3 Barueri, +3 Santana, +3 Aldeia (2x, por mês, cartão). Nenhum número novo; a faixa de Alphaville é a já aprovada. updatedAt 08/10 nos posts.
- Pauta aberta: artigo nacional "quanto custa um personal trainer" (2,9 mil/mês) — depende de decisão sobre publicar faixa de preço com fonte.

### blog/quanto-custa-um-personal-trainer (novo, 08/10)
- Export + prints "quanto custa personal trainer": 2,9 mil/mês; por mês 320; particular 140; hora 110; contratar 70; Smart Fit 50; 2x/semana 20; online 20. SERP: visão geral por IA (PersonalGO, R$ 50–400/sessão; tabela por capital), Smart News (Smart Fit), Superprof, Reddit, YouTube; relacionadas: mensal, 2 e 3 vezes, SP, online, Bluefit/Gaviões/Panobianco/Smart Fit, perto de mim.
- Decisão do Montinho (08/10): opção 2 — faixa de mercado com fonte, sem preço próprio. Fontes: Neon (R$ 80–200/h em grandes cidades) e Superprof (média ~R$ 99/h em SP, 1ª aula grátis na maioria), conferidas pelo buscador em 08/10 (domínios bloqueados no ambiente). A tabela por capital da visão geral por IA NÃO entrou (fonte única, não verificada).
- Conta do mês em tabela (sessão × treinos × 4,3) com R$ 100 como exemplo explícito. Links para as 5 páginas locais de preço.
- Ferramenta: ARTIGOS_SEM_FERRAMENTA. Fora: preço de rede específica (Smart Fit/Bluefit etc.), salário, capitais.

### blog/bluefit-barueri (08/10) — Answer the Public
- GSC 28 dias: 231 impressões, 0 cliques, posição 8,7. Export: "bluefit barueri" 1,9 mil/mês; "avenida trindade bethaville" 90; "bethaville" 40; fotos 20, telefone 20; horário, centro, Tamboré 10. PAA: mensalidade, Bluefit × Smart Fit, por que estão fechando, plano fidelidade, taxa de cancelamento, Gympass/TotalPass, quem é o dono.
- O FAQ visível tinha só 4 perguntas; endereço e Tamboré estavam apenas no faqSchema antigo (que não vai para a página). +6 FAQs: onde fica, Tamboré, horário, Gympass/TotalPass, mensalidade, fidelidade/cancelamento. Endereços = os já verificados no site oficial; horário/preço/convênio remetem à fonte oficial (sem número). updatedAt 08/10.
- Fora: "por que estão fechando", "foi vendida", "quem é o dono" (sem fonte verificada), fotos/telefone (dado da unidade).

### blog/personal-trainer-granja-viana (08/10) — Answer the Public
- Export: "personal trainer granja viana" 20/mês. PAA: 1 mês, 3x/semana, hora, com ou sem personal, 2x, Smart Fit, salário (fora). IA: em casa, online × presencial, emagrecimento, idosos, reabilitação, corrida, credenciados, agendar.
- FAQ visível tinha 3 perguntas. +6: 1 mês (sem valor, link mental para o artigo nacional de preço), 2 ou 3 vezes, com ou sem personal, idosos, avaliação/aula experimental, cartão. updatedAt 08/10.
- Pendente: confirmar com o Montinho se o atendimento presencial na Granja Viana é real (a página afirma) e corrigir a frase "Granja Viana é um dos condomínios... entre Cotia e Santana de Parnaíba".

### blog/academia-gavioes-alphaville (08/10) — Answer the Public
- GSC 28 dias: 189 impressões, 0 cliques, posição 11,3. Export: "academia gaviões alphaville" 1,9 mil/mês (Google); "academia gaviões 24h - alphaville" 4,4 mil (Bing); "...avenida juruá alphaville barueri sp" 390; fotos 110; avaliações 50; preço 50; "em alphaville" 40. PAA: mensalidade, Gympass, dono, maior academia de Alphaville, Gaviões × Smart Fit.
- A página não tinha endereço nem horário. +5 FAQs: endereço (Av. Juruá, 253 — Wellhub + anúncio de vaga da rede, duas fontes), 24h (nome da unidade + horário no Wellhub), Wellhub/TotalPass, mensalidade (remete à fonte oficial), personal externo (regra da unidade; nada de afirmar atendimento do Montinho). updatedAt 08/10.
- Proposta pendente (ATUAL/PROPOSTA/MOTIVO): metaTitle com "Endereço e 24h".
- Fora: dono, CNPJ, franquia, salário, outras unidades (Aeroporto, Sapopemba, Carapicuíba), Ironberg/Juju Salimeni.

### blog/fabrica-premium-alphaville (08/10) — Answer the Public
- GSC 28 dias: 111 impressões, 2 cliques, posição 7,7. Export: "fábrica premium alphaville" 480/mês. Prompts de IA leram "fábrica" como indústria (descartados). PAA genérico: academia prime/premium, maior/mais cara de Alphaville, montar academia.
- Página já tinha horário, telefone, endereço, dono, mensalidade, diária. +4 FAQs: Alphaville × Santana de Parnaíba (GPS), o que é academia premium, Wellhub/TotalPass (não encontrado nos canais conferidos), personal externo. updatedAt 08/10.
- Fora: maior/mais cara de Alphaville (sem fonte), Ironberg, montar academia.

### blog/academias-perto-de-alphaville (08/10) — Answer the Public
- GSC 28 dias: 110 impressões, 2 cliques, posição 11,5. Export sem aba de volume. PAA: mais cara, maior, preço Gaviões/Fábrica/Scelta/Ironberg, mais barata, Gympass. IA: 24h, piscina, pilates, luta, estacionamento, avaliação gratuita, personal.
- +seção "por necessidade" (links para 24h, piscina, pilates, mais barata, quanto custa, premium) e +5 FAQs (24h, piscina, mais barata, mais cara, Wellhub/TotalPass). updatedAt 08/10.
- Achado: o FAQ desta página diz "Rua Juruá, 253" para a Gaviões (atribuído ao site oficial); Wellhub e anúncio de vaga dizem "Avenida Juruá, 253". Número igual; tipo de logradouro a confirmar.
- 08/10: metaTitle aprovado pelo Montinho. Antes: "Academia Gaviões Alphaville: Vale a Pena? Análise" → depois: "Gaviões 24h Alphaville: Endereço, Horário e Vale a Pena?". Base GSC (28 dias até 08/10): 189 impressões, 0 cliques, posição 11,3. Sem mudar updatedAt (título não altera conteúdo).
- 08/10: Montinho confirmou atendimento presencial na Granja Viana. Frase de abertura corrigida (era "um dos condomínios… entre Cotia e Santana de Parnaíba"; agora região entre Cotia e Carapicuíba). Correção factual, sem nova data.
- 08/10: Montinho confirmou "Avenida" Juruá, 253 (Gaviões). Corrigido "Rua Juruá" em 5 pontos (lutas-barueri e 3 posts do blog). Correção mecânica, sem nova data.

### ferramentas/comparador-whey-protein (08/10) — Answer the Public
- Export "melhor whey custo benefício": "melhor whey protein custo benefício" 1,9 mil/mês (Google, Bing, Amazon); YouTube "melhor whey custo benefício" 2,4 mil; "qual o melhor whey custo benefício" 480 (YouTube); "2026" 390 e "2025" 320 (Bing/YouTube); isolado 390/260. PAA: quanto custa whey bom, concentrado bom e barato, quanto dura 900 g, 100% puro, marcas confiáveis, Shopee, gestantes/diabetes/gastrite/rim (médico — fora). "comparador de whey protein" 50, "comparador de whey" 40.
- Nova seção dinâmica "Ranking de custo-benefício do whey hoje" (montaRanking: só preço dentro da validade e em estoque, menor preço da conferência, ordem pelo custo de 25 g, aviso de concentração < 60%). Some se houver menos de 2 válidos. Sem nome de marca escrito à mão no texto.
- +4 FAQs: melhor de 2026 (aponta para o ranking), isolado, "100% whey" no nome, quanto dura 900 g.
- Fora: Shopee, gestante/doenças (médico), creatina × whey.

### ferramentas/calculadora-calorias-muay-thai (08/10) — Answer the Public + prints
- Export "quantas calorias gasta muay thai": treino de muay thai 40/mês, em um treino 30, no muay thai 20, 1 hora 10. Autocompletar: 1h, treino, aula iniciante, 40 min, por dia, por semana, ou musculação. PAA: emagrece, academia × muay thai, define o corpo, 3x/semana, quantas vezes, afina cintura, em casa. Visão por IA: 600–1.000 kcal/h (a página já explica por que o teto é raro).
- Página já tinha 12 FAQs. +6 calculadas pela própria lib (Compêndio): 40 min, aula de iniciante, 3x/semana emagrece, quantas vezes por semana, afina cintura/corpo feminino, muay thai em casa.
- Fora: 10 leis/regras, significado da palavra, acessórios e marcas de luva, dieta (nutricionista).

### consultoria-online (08/10) — Answer the Public + prints
- Export "personal trainer online": "consultoria online personal trainer" 590/mês (Bing); "personal trainer online instagram" 210; "grátis/gratuito" 140–170; "consultoria online" 70; "musculação" 70; "como funciona" 50; "vale a pena" 30; "ao vivo" 20. Muito ruído de curso/certificação (quem quer ser personal) e outros países. Prints: autocompletar (ou presencial, vale a pena, valor, barato, mulher, ao vivo, musculação); PAA (valor, melhor, vale a pena, 3x/semana); visão por IA (Superprof a partir de R$ 20/h, R$ 70–120/h ao vivo; Biotreino); bloco de Apps (Personal Virtual, BodBot); anúncio "100% de desconto na primeira aula".
- A página (LP de anúncio indexável) já tinha 16 FAQs (funciona, como funciona, vale a pena, online × presencial, dieta, escolher, grátis, mulheres, valor…). +4: ao vivo/videochamada, musculação/ganhar massa, personal × consultoria, formas de pagamento (cartão).
- Fora: cursos/certificação/salário (quem quer ser personal), apps gratuitos, Instagram (navegacional), preço (regra: sem valor publicado).
- 08/10, 2º export ("consultoria online de treino"): 40/mês no Google; prints mostram Smart Coach (Smart Fit) na visão por IA, apps (Freeletics) anunciando e perfis de Instagram ranqueando. +2 FAQs: consultoria × aplicativo; é seguro contratar online. Fora: apps gratuitos, Smart Coach (preço/cancelamento), esteira/12-3-30.
- 08/10: regra confirmada pelo Montinho — aula experimental GRATUITA só no presencial; a consultoria online não tem aula experimental. LP de Alphaville e copy do CRM ("gratuita") estão corretas; páginas locais dizem só "tem aula experimental".
- 08/10: "gratuita" acrescentado à aula experimental em 14 respostas das páginas locais presenciais (personal-trainer Alphaville/Barueri/Tamboré/Santana/condomínio Tamboré, quanto-custa Tamboré e 4 posts quanto-custa, Aldeia, Granja Viana e os 2 de condomínio em Alphaville). Guias de academia não foram tocados (a aula experimental ali é da academia). Sem nova data.

### blog/10-melhores-academias-de-alphaville (09/10) — Answer the Public
- GSC 28 dias: 78 impressões, 7 cliques, posição 4,2. Export sem volume; PAA quase todo fora do tema (teste ergométrico, Anatoly, condomínios e casas de famosos, academia mais cara de SP). IA: sem fidelidade, desconto estudante/idoso, spinning, pilates/yoga, avaliação física e aula experimental grátis, estacionamento, piscina, horários, mais bem avaliadas.
- Página já tinha 8 FAQs (Gympass, 24h, Industrial, Fábrica Premium, melhor, preço, hipertrofia). +5: piscina, aulas coletivas/pilates/spinning, aula experimental nas academias, plano sem fidelidade, idosos/iniciantes (aponta para os guias). updatedAt 09/10.

### blog/como-fazer-cadeira-extensora (09/10) — Answer the Public + prints (teste "tráfego de IA")
- Escolhido por ser o artigo com mais visitas vindas de IA (GA4, 90 dias: 74 sessões, quase todas do ChatGPT).
- Export: "como fazer cadeira extensora em casa" 320/mês (Google, Bing, YouTube); "como fazer a cadeira extensora" 90; corretamente 40; exercício na cadeira 40; com elástico 30; drop 20. Prints: autocompletar (em casa, corretamente, unilateral, sem aparelho, elástico, sem machucar o joelho, mini band); PAA (corretamente, substituir em casa, quantas vezes por semana); relacionadas (flexora, unilateral, para glúteo/posterior). Prompts de IA leram como "construir a máquina" (descartados).
- Artigo não cobria "em casa". +seção "Como fazer cadeira extensora em casa" (caneleira, elástico/mini band, sem nada + progressão) e "extensora ou flexora"; +6 FAQs (em casa, elástico, unilateral, vezes por semana, engrossa a perna, extensora × flexora). updatedAt 09/10.
- Base para medir: GA4 IA 74 sessões/90d; acompanhar GSC para "em casa".
- Fora: construir cadeira de madeira/caseira, preço de máquina.

### blog/como-fazer-hip-thrust (09/10) — Answer the Public + prints (teste "tráfego de IA")
- 2º artigo com mais visitas vindas de IA (GA4, 90 dias: 35 sessões). Export: "como fazer hip thrust" 90/mês; "pesado" 20; em casa 10; na máquina 10. PAA: hip thrust × elevação pélvica (forte), máquina, o que substitui, músculos, em casa. Prints: na máquina, unilateral com halter, barra, no chão, explosivo, "em português". IA: equipamentos/compras (fora), halter × barra, erros, variações.
- +seções "Hip thrust é o mesmo que elevação pélvica?" e "Como fazer hip thrust em casa e sem máquina" (sofá/cadeira, halter/mochila, elástico, unilateral, máquina); +6 FAQs (× elevação pélvica, em casa, na máquina, o que substitui, músculos, com halter). updatedAt 09/10.

### ferramentas/calculadora-polichinelos (09/10) — Answer the Public
- GSC 28 dias: 7.159 impressões, 47 cliques, posição 4,8. Export "polichinelo queima quantas calorias": "100 polichinelo queima quantas calorias" 390/mês; 10 min 70; 5 min 70; 30 min 50; 20/15/2 min 20; 200 polichinelos 20; 1 min, 3 min, meia hora, 1 polichinelo 10. PAA: quantos para 300/500 kcal, 1 polichinelo, 500, 1 kg, 1 hora, 100 e 50 por dia, benefícios, é cardio, × caminhada, barriga.
- Página já tinha 13 FAQs (100, por minuto, 300, 100/dia, quantos por dia, barriga, × caminhada…). +9, todas calculadas pela lib (70 kg, ritmo moderado): 10 min (com 5/20/30), 1 hora, 1 polichinelo, 500, quantos para 300 e 500 kcal, 1 kg (simulação 7.700 kcal), 50 por dia, é cardio (Compêndio), benefícios.
- Ferramenta, sem updatedAt (página em app/).

### ferramentas/calculadora-creatina (09/10) — Answer the Public
- Export "quanto de creatina tomar por dia": termo principal 5,4 mil/mês; "devo tomar" 390; "posso tomar" 170; "tem que tomar" 90; "como calcular" 50; por peso (70 kg 40, 60/80/100 kg 20, 50/90 kg 10); "whey e creatina" 20; mulher/hipertrofia/growth 10. PAA: cabelo, todo dia, mulher 40+/50+, tomar e não malhar, sono, saturação, 20 g, medir 5 g sem dosador, cápsula, pó × cápsula, à noite, direto na boca, idoso, gordura no fígado. IA: custo-benefício/marcas, monohidratada × outras formas, dose segura.
- Página já tinha 27 FAQs (dose, por kg, 3 ou 5 g, 70/80/100 kg, 10 e 20 g, colher, hipertrofia, mulher, saturação, pote, rins, café…). +10: como calcular (50/60/90 kg pela lib), whey + creatina (aponta Calculadora de Whey), cápsulas, medir sem dosador, idoso (Candow 2015), tomar sem treinar, cabelo (Antonio 2021), à noite, direto na boca, monohidratada × outras (ISSN). Sem fonte nova: tudo das fontes já citadas.
- scripts/creatina-test.ts: contagem de FAQ estava desatualizada (22, página já tinha 27) → 37. Segue a falha antiga do título com 63 caracteres (mudar título exige aprovação).
- Fora: marcas/lojas, gordura no fígado e sono (sem fonte; assunto médico), efeito no rosto.

### ferramentas/calculadora-calorias-bicicleta (09/10) — Answer the Public
- Export "bicicleta queima quantas calorias" (3 arquivos de motores de busca idênticos, contados uma vez): "30 minutos de bicicleta" 1 mil/mês; "30 min ergométrica" 880; "20 minutos" 720; "20 min ergométrica" 480; 10 min e 40 min 390; 1 hora 320 (rua e ergométrica); 15 min 210; meia hora 170; andar de bicicleta 140; 10 km 110; 2 horas 70. PAA: 30 min todo dia, 1 hora por dia emagrece, minutos de ergométrica por dia, caminhada × bicicleta (barriga), esteira × bicicleta, afina cintura, 1 kg. IA: ergométrica × comum, estrada × montanha, como maximizar, elétrica.
- Página já tinha 17 FAQs (30 min, 40 min/dia, 500 kcal, 1 km, 10 km, 1 kg, 30 min todo dia, esteira, barriga, joelho…). +9 calculadas pela lib (70 kg, Compêndio): 30 min ergométrica (leve/moderado/forte), 20 min (+10 e 15), 1 hora (+2 h), 1 hora por dia emagrece, minutos de ergométrica por dia (OMS 150–300 min/semana), caminhada × bicicleta (MET da caminhada de lib/polichinelo), afina cintura, mountain bike × estrada, como queimar mais.
- Fora: compras, apps, acessórios, bicicleta elétrica (sem valor verificado aqui), o que comer antes (nutrição).

### ferramentas/calculadora-calorias-escada (09/10) — Answer the Public
- Export "escada queima quantas calorias" (2 arquivos de motores idênticos e 2 PAA iguais, contados uma vez): 30 min 480/mês; 10 min 480; 20 min 390; 15 min 210; 1 hora 170; 40 min, meia hora, 1h 70; subir escada 50; 5 min 50; subir e descer 30; simulador de escada 30. PAA: 10 min, 1 hora, faz bem, escada × bicicleta (barriga), todos os dias na academia, caminhar × escada, minutos por dia para barriga, 5 andares, descer faz bem, correr × escada, benefícios, engrossa ou afina as pernas, 1.000 kcal em 1 hora.
- Página já tinha 10 FAQs (1 andar, por minuto, 30 min/1 h, andares, 100 degraus, 20 min, gravidez/coração, elevador, descer, barriga). +9 calculadas pelas libs (70 kg; escada pelo Compêndio, caminhada e corrida pela equação ACSM de lib/corrida, ergométrica de lib/bicicleta): 10 e 15 min, subir e descer, caminhar × escada, correr × escada, escada × bicicleta, minutos por dia (OMS), todos os dias, engrossa/afina perna, 1.000 kcal em 1 hora.
- Título segue com 66 caracteres (falha antiga em escada-test e ferramentas-seo-test); não mexido.
- Fora: treino metabólico, manhã × noite, pão com ovos, 5 kg (outras pautas); simulador de escada da academia sem MET próprio verificado aqui.
- 09/10, 2º lote de arquivos (motores e PAA repetidos; novos só IA e "todas as categorias"): +3 FAQs — simulador de escada da academia (Compêndio 2024, código 02065, 9,3 METs; MET_SIMULADOR e fonte nova em lib/escada.ts), escada × esteira, intensidade e duração. Fora: compras de "escada fitness", apps, vestíveis, preço de personal.

### ferramentas/simulador-ganho-massa-muscular (09/10) — Answer the Public
- Export "quanto tempo para ganhar massa muscular" (XLSX de motores em dobro + CSV iguais, contados uma vez; PAA da escada reenviado, ignorado): termo principal 390/mês; "leva" 210; "demora" 170; 5 kg e 1 kg 140; "leva... na academia" 140; "de treino" 90; ectomorfo 70; academia dá resultado 70; caminhada, dormir, exercício por dia 50; calistenia e esteira 30; cardio, whey, mesomorfo 20. PAA: 5 kg, depois dos 50, truque noturno, vitamina, uma semana sem treinar, músculo cresce no descanso; fibromialgia e diabetes (fora).
- Página já tinha 19 FAQs (10 kg, 5 kg em 3 meses, 1 kg, quando começa, 3 meses, em casa, creatina, iniciante, magro, hipercalórico, whey engorda, testosterona…). +11: na academia (Aragon), 5 kg, ectomorfo, caminhada/esteira/cardio, calistenia, tempo de treino por dia (Schoenfeld 2017), sono (7 a 9 h), whey acelera (Morton 2018), depois dos 50, uma semana sem treinar, músculo cresce no descanso. Fontes já listadas na página.
- Fora: anabolizantes (durateston, hemogenin, oxandrolona), fibromialgia, diabetes/glicemia, vitamina, mulher (volume 0), comer antes do treino.
- 09/10, 2º lote (motores e PAA repetidos; novo só o arquivo de IA): +4 FAQs — constância (calculada pelo simulador: 5 kg com 90%/70%/50% dos treinos e com/sem progressão), suplementos que encurtam o prazo, duração de um ciclo de treino, acompanhamento profissional (sem promessa: o que muda são as semanas perdidas). Fora: marcas e lojas de suplemento, academias, apps, custo de nutricionista.

### ferramentas/calculadora-whey (09/10) — Answer the Public
- Export "quanto whey tomar por dia" (2 arquivos de IA idênticos, contados uma vez; sem PAA): termo principal 1,9 mil/mês; "posso tomar" 390; "para emagrecer" 140; "devo tomar" 110; "whey posso" 90; "pode tomar" 50; "ganhar massa" 40; isolado 10. IA: máximo seguro, horário, como calcular pelo peso, concentrado × isolado para iniciante, dia sem treino, emagrecimento, lactose, vegano, misturar com leite/água, combinar com outros suplementos.
- Página já tinha 29 FAQs (dose, 70/80 kg, ganhar massa, emagrecer, por kg, scoops, gramas × proteína, duração do pote, mais de 30 g, horário, todos os dias, rins, lactose, absorção de 30 g…). +7: máximo por dia (Morton, 2,2 g/kg; 80 kg pela lib), isolado (dose pela lib: 33 g × 43 g de pó para 30 g de proteína), concentrado × isolado (aponta o Comparador), dia sem treino, leite ou água, vegano/vegetariano, misturar com creatina (aponta a Calculadora de Creatina).
- Fora: lojas, marcas, entrega, "treino funcional" (mesma conta de quem treina).

### blog/como-fazer-hip-thrust — título (09/10), aprovado pelo Montinho
- metaTitle antes: "Como Fazer Hip Thrust: Técnica Correta" → depois: "Como Fazer Hip Thrust (Elevação Pélvica): Técnica Correta". Motivo: "hip thrust × elevação pélvica" foi a pergunta mais forte do export. Mesmo dia da atualização de conteúdo: o teste mede os dois juntos. Cadeira extensora e escada: título NÃO trocado (decisão do Montinho).

### ferramentas/calculadora-calorias-caminhada (09/10) — Answer the Public
- GSC 28 dias: 1.916 impressões, 5 cliques, posição 8,3. Export "caminhada queima quantas calorias" (2 arquivos de motores idênticos, contados uma vez): 1 hora 720/mês; meia hora, 5 km e 40 min 320; 20 min 260; 50 min e 1h 140; 15 min 110; 4 km, 2 horas e 10 min 70; 10 km 50; 1 km 40. PAA: 30 min/dia emagrece, quanto tempo por dia, 3 horas, 1 hora por dia, quilos com 30 min/dia, 1 kg, 30 min = quantos km, quando faz efeito, barriga, 10 mil passos. IA: 30 min moderado, caminhada × corrida leve, 5 km rápida, terreno/subida, como maximizar, apps/relógios/tênis (fora).
- Página já tinha 17 FAQs (30 min, 1 h de esteira, 10 mil passos, 300/500 kcal, inclinação, 1/5/10 km, 2 h, por minuto, 1 kg, academia × caminhada, barriga, esteira × rua…). +9 calculadas pela lib (70 kg): 1 hora por ritmo (+3 h), 20/40 min (+10/50), 5 km moderada × rápida, 30 min em km, quilos por mês com 30 min/dia (gasto líquido), tempo por dia (OMS), quando faz efeito, caminhada × corrida leve (lib/corrida), como queimar mais.
- Fora: apps, relógios, tênis, terreno (areia/trilha sem MET verificado aqui), calorias por dia de mulher, 1.500/2.000 kcal (outras pautas).

### ferramentas/calculadora-calorias-eliptico (09/10) — Answer the Public
- GSC 28 dias: 1.552 impressões, 20 cliques, posição 5,3. Export "elíptico queima quantas calorias": 20 min 480/mês; 30 min 170; 10 min 90; 15 min 70; 40 min 20; 45 min 10. PAA: como ligar/usar o elíptico, 20 min, barriga, 20 min de cardio todo dia, afina cintura, elíptico × esteira, qual aparelho de cardio queima mais, é bom cardio, bicicleta × elíptico. IA: 500 kcal, 45 min, fatores, intervalado, como maximizar; marcas/modelos (fora).
- Página já tinha 14 FAQs (10/15/20/30/40/60 min, por minuto, 20 min emagrece, bicicleta, visor, 300 kcal, esteira, emagrece, barriga). +9 calculadas pelas libs (70 kg; Compêndio): 45 min, 500 kcal, qual aparelho de cardio queima mais (escada, elíptico, ergométrica, corrida), é bom cardio, como usar, o que influencia o gasto, intervalado, 20 min todo dia (OMS), afina cintura.
- Fora: marcas e modelos de elíptico, acessórios, apps; esteira/bicicleta de casa (como ligar).

### ferramentas/calculadora-calorias-natacao (09/10) — Answer the Public
- GSC 28 dias: 1.544 impressões, 5 cliques, posição 5,7. Export "natação queima quantas calorias": 30 min e 1 hora 70/mês; 45 min 50; 50 min 30; meia hora, 40 min, 1h 20; aula, 20 min, por hora 10. PAA: 30 min, afina cintura, qual esporte gasta mais, diabetes, minutos para emagrecer, musculação/academia × natação, barriga, insuficiência cardíaca, grávidas, nadar × correr, 2 vezes por semana, define a barriga, muda o corpo, vezes por semana, por que cansa. IA: intensidade, estilo de nado, 45 min intensa, frequência, temperatura da água (fora), relógios/equipamentos (fora).
- Página já tinha 11 FAQs (por hora, nado, 30 min, 1 km, 45/50 min, aula, × corrida/academia, diabetes/coração, borda, kg/mês, barriga). +10 calculadas pelas libs (80 kg; Compêndio; corrida pela ACSM; subida de bike de lib/bicicleta): 20/40 min, 45 min intensa (crawl forte), nadar × correr, 2 vezes por semana (+OMS), vezes por semana, cintura/barriga, muda o corpo, por que cansa, grávida (obstetra), qual esporte gasta mais.
- natacao-test: segue a falha antiga do título com 60 caracteres; não mexido.

### ferramentas/calculadora-calorias-pular-corda (09/10) — Answer the Public
- GSC 28 dias: 1.957 impressões, 5 cliques, posição 6,7. Export "pular corda queima quantas calorias": 10 min 70/mês (+20 nas variações); 20 e 30 min 40; por minuto, 20 min, 1 hora 30; 5 e 15 min 20; 100 vezes 10. PAA quase todo fora (12-3-30, esteira, pressão alta, hérnia de disco, pão com ovos). IA: 30 min, × corrida, emagrece rápido, tonifica, técnica sem lesões, benefícios; cordas/contador/apps (fora).
- Página já tinha 9 FAQs (10 min, mil saltos, por minuto com 5/15/20/30, 100/200/500 pulos, × caminhada, diabetes/gravidez, tabela, kg/mês, barriga). +8 calculadas pelas libs (70 kg; Compêndio; corrida pela ACSM): 30 min contínuo × em blocos (+20 min), 1 hora, × correr (8 e 10 km/h), emagrece rápido, tonifica, como pular sem se machucar, pressão alta (médico), hérnia de disco (médico/fisio).
- corda-test: segue a falha antiga do título com 66 caracteres; não mexido.

### ferramentas/calculadora-calorias-spinning (09/10) — Answer the Public
- GSC 28 dias: 986 impressões, 12 cliques, posição 6,9. Export "spinning queima quantas calorias" (2 arquivos de motores idênticos; arquivo de IA veio vazio, bloqueado no plano): 30 min 110/mês; 1 hora 70; aula 40; meia hora, 45 min, 20 min 30; 40 min, 10 min 10. PAA: 1 hora de ergométrica, 1 hora por dia, cardio que mais queima, quanto dura a aula, como fica o corpo, spinning × musculação, minutos por dia, hérnia de disco, afina cintura, 30 min todo dia; aulas online grátis e "dar aula de spinning" (fora).
- Página já tinha 10 FAQs (aula, 1 hora, 30/40/45/50 min, × musculação, × esteira, frequência, visor, watts, kg/mês, coxa). +8 calculadas pelas libs (70 kg; Compêndio): 20 min (+10), quanto dura a aula, × ergométrica, minutos por dia (OMS), 1 hora por dia, cintura, como fica o corpo, hérnia de disco (médico/fisio).
- spinning-test: segue a falha antiga do título com 61 caracteres; não mexido.

### ferramentas/comparador-whey-protein — clareza "proteína × pó" (09/10), pedido do Montinho
- "Sua rotina" confundia gramas de proteína com gramas do produto. Pergunta agora diz "Quanta proteína por dia você quer tirar do whey?", com aviso "É a proteína, não o pó", o campo "outro (g de proteína)" e, para cada whey escolhido, "30 g de proteína = X g de pó por dia" (porção × proteína do rótulo). Cabeçalho da tabela: "g de proteína/dia", com os gramas de pó por dia em cada linha. Mudança de componente, sem efeito em SEO.
- 09/10 (2): o aviso "É a proteína, não o pó" passa a usar o rótulo do primeiro whey escolhido como exemplo ("no Growth Whey Concentrado, cada 30 g de pó têm 23 g de proteína") e a conversão em gramas de pó aparece assim que o whey é escolhido, antes do preço (catálogo ou rótulo digitado).

## 2026-10-11 — Resultado UFC Vegas 122

- `/blog/resultado-ufc-vegas-122`: resultados preenchidos (Allen finalizou Duncan no 5º round; Alice Pereira e Brendson Ribeiro venceram, Melissa Gatto empatou, Camilo, Ketlen e Ismael Bonfim perderam), bônus e pesos não batidos, FAQ nova. `updatedAt` 2026-10-11.
- `/blog/ufc-vegas-122-allen-duncan`: seção "Quem ganhou?" com o resumo e FAQ de resultado no lugar de "Tem UFC neste sábado?". `updatedAt` 2026-10-11.
- Fonte: sites de resultado bloqueados neste ambiente; publicado com os resultados consistentes entre Sherdog, Combat Press, MMA Mania, Cageside Press e Yahoo (via busca), com autorização expressa do Montinho. Detalhes divergentes entre veículos (tempo do nocaute de Bonfim, tipo de parada da luta da Alice) ficaram de fora.

## 2026-10-12 — Origem de anúncio sem cookies

- `app/api/crm/handoff/route.ts` + `lib/crm/metricas.ts` (`marcasDaUrl`): quando o clique no WhatsApp chega sem nenhuma UTM/gclid (cookies recusados), o servidor lê as marcas da URL da página ou da página de entrada. Antes, anúncio virava "Google orgânico" ou "desconhecido" pelo referrer.
- Dados: 22 cliques de 07/09 a 12/10 reclassificados para google_ads no Supabase; 4 leads corrigidos (eram 3 orgânicos e 1 desconhecido), com atividade registrando o motivo.

## 2026-10-13 — Calculadora de Calorias no Futebol (ATP)

- Export do Answer the Public de "futebol queima quantas calorias": +5 FAQs (90 minutos / 1 hora e meia, 3 horas, 20/45/50 minutos, 1 hora de society, como queimar mais), com números calculados por `lib/futebol.ts`.
- Teste `futebol-test` já falhava antes desta mudança no limite do título (62 caracteres); título não alterado (exige aprovação).

## 2026-10-13 — Calculadora de Calorias na Dança (ATP)

- Export do Answer the Public de "dança queima quantas calorias" (CSV + PAA): +6 FAQs (10/15/40 min e 3 horas, aula de dança, dançar x caminhar, tempo para 400 kcal, 500 kcal em 30 min, zumba), com números de `lib/danca.ts`, `lib/caminhada.ts` e `lib/zumba.ts`.
- `danca-test` já falhava no limite do título (59 caracteres); título não alterado (exige aprovação).

## 2026-10-13 — Títulos de futebol e dança (aprovados pelo Montinho)

| Página | ATUAL | NOVO | Motivo |
|---|---|---|---|
| /ferramentas/calculadora-calorias-futebol | Futebol Gasta Quantas Calorias? Calculadora de Pelada e Futsal (62) | Futebol Queima Quantas Calorias? Calculadora de Pelada (54) | "queima" é o termo do ATP; dentro do limite de 58 |
| /ferramentas/calculadora-calorias-danca | Dança Gasta Quantas Calorias? Calculadora por Ritmo e Tempo (59) | Dança Queima Quantas Calorias? Calculadora por Ritmo (52) | idem |

## 2026-10-13 — Calculadora de Calorias no Jiu-Jitsu (ATP)

- Export do Answer the Public de "jiu jitsu queima quantas calorias": +4 FAQs (2 horas, como aumentar o gasto, jiu-jitsu ou academia, hérnia de disco), com números de `lib/jiujitsu.ts`. Perguntas comerciais (kimono, suplemento, academias) ficaram de fora.

## 2026-10-13 — Calculadora de Calorias no Boxe (ATP)

- Export do Answer the Public de "boxe queima quantas calorias": +5 FAQs (10/15 min e 2 horas, peso perdido com 3 aulas por semana, barriga, corpo musculoso, hérnia de disco), com números de `lib/boxe.ts`. Tabata e CrossFit (perguntas relacionadas do PAA) ficam como pauta, não nesta página.

## 2026-10-13 — Calculadora de Calorias no CrossFit (ATP)

- Export do Answer the Public de "crossfit queima quantas calorias": +5 FAQs (40 minutos, como calcular, CrossFit x corrida, como gastar mais, substitui a musculação / define o corpo), com números de `lib/crossfit.ts` e `lib/corrida.ts`. Fora: frequência semanal e "quantos meses dá resultado" (sem fonte para um número), suplementos, equipamentos, apps e academias. A deriva do PAA para "quantos kg a musculação faz perder por mês" fica como pauta.

## 2026-10-13 — Calculadora de Calorias no Muay Thai (ATP)

- Export do Answer the Public de "muay thai queima quantas calorias": a página já cobria 17 perguntas (1 hora, 30/40 min, 2 horas, barriga, define o corpo, academia x muay thai, frequência, iniciante, em casa). +5 FAQs para o que faltava: muay thai x corrida, boxe x muay thai, tempo para 500 kcal, como calcular e como gastar mais, com números de `lib/muaythai.ts`, `lib/boxe.ts` e `lib/corrida.ts`. Fora: equipamentos, suplementos, apps, academias, regras/significado do muay thai e kickboxing (pauta).

## 2026-10-13 — Calculadora de Calorias da Musculação (ATP + print da 1ª página)

- Export do Answer the Public + print anônimo da busca "musculação queima quantas calorias". A página já aparece na 1ª página (abaixo de Smart Fit) e já cobria 1 hora, 20/30/40/50 min, 2 horas, EPOC, cardio, emagrecer com 1 h/dia, só musculação, 300 kcal, exercícios e barriga. +4 FAQs: 10/15/45 min e 3 horas; leve x pesada x intensa; 1.000 kcal em 1 hora; como calcular. Números de `lib/musculacao.ts`.
- Visão por IA cita 368 kcal/h para 70 kg (MET 5,0, o nosso "pesado"); a página mantém o tradicional em 3,5 METs, conferido no Compêndio. Fora: apps, wearables, suplementos, academias, "massa muscular aumenta o metabolismo basal" (sem fonte no projeto para um número). "Quantos kg se perde com 1000 calorias" e "calorias de pão com ovo" ficam como pauta.
- `seo-serp-test` tem 10 falhas anteriores, em artigos não tocados aqui (títulos e descrições longos).

## 2026-10-13 — Muay thai: print da 1ª página

- Print anônimo de "muay thai queima quantas calorias": a página aparece na 1ª página (depois de Reddit e Nav Dasa). Autocompletar, "As pessoas também perguntam" e "Outras pessoas pesquisaram" já estavam todos cobertos. A visão por IA e Nav Dasa/Superprof repetem "600 a 1.000 kcal por hora"; a pergunta "Muay thai queima 1.000 calorias por hora?" passou a "de 600 a 1.000", mostrando que os 600 só aparecem numa aula de 5 rounds para ~91 kg (70 kg ≈ 460 kcal).

## 2026-10-13 — Prints da 1ª página: CrossFit, boxe e jiu-jitsu

- CrossFit (a página aparece logo abaixo do ge): a visão por IA separa "mulheres 500–800, homens 700–1.000 kcal/h" e o PAA traz "3 vezes por semana ajuda a emagrecer?". +2 FAQs: 3 vezes por semana; homem x mulher (a conta depende do peso: 60 kg ≈ 275, 90 kg ≈ 410 kcal na aula típica).
- Boxe: autocompletar, PAA e "Outras pessoas pesquisaram" já cobertos (30 min, barriga, 1 hora, boxe ou academia, 10/15/20 min). Nada alterado.
- Jiu-jitsu: +2 FAQs do PAA: boxe ou jiu-jitsu emagrece mais; o que muda no corpo e em quanto tempo define. Kimono e "antes e depois" ficam de fora.

## 2026-10-13 — Calculadora de Calorias do Elíptico (ATP + print da 1ª página)

- Export do Answer the Public + print anônimo de "elíptico queima quantas calorias". A página já tinha 23 perguntas (10/15/20/30/40/45 min, 1 hora, 300/500 kcal, esteira, bicicleta, barriga, cintura, 20 min todo dia, intervalado). +2 FAQs: minutos por dia para emagrecer (PAA) e como calcular. Números de `lib/eliptico.ts`.
- A página não apareceu na 1ª página do print (Veera, Hipertrofia.org, Nutrola, Smart Fit). O título atual não contém "queima quantas calorias"; proposta de título enviada ao Montinho (ATUAL/PROPOSTA/MOTIVO), não aplicada.
- Fora: compra, preço, aluguel e marcas de elíptico; "como ligar o aparelho" e a deriva para bicicleta (pauta).

## 2026-10-13 — Prints da 1ª página: futebol e dança

- Nas duas buscas quem aparece na 1ª página é o artigo do blog (futebol-emagrece / dança-emagrece), não a calculadora.
- Futebol: +2 FAQs do PAA: "jogar futebol ajuda a emagrecer?" (3 peladas/semana, 80 kg ≈ 1.510 kcal líquidas ≈ 196 g) e "quanto tempo para queimar 500 calorias" (≈ 58 min para 70 kg). "É bom queimar 300 calorias por dia" fica de fora (sem número com fonte).
- Dança: autocompletar, PAA e "Outras pessoas pesquisaram" já cobertos. Nada alterado.

## 2026-10-13 — Título do elíptico (aprovado pelo Montinho)

| Página | ATUAL | NOVO | Motivo |
|---|---|---|---|
| /ferramentas/calculadora-calorias-eliptico | Calorias no Elíptico: 10, 20, 30 Minutos e 1 Hora (Calculadora) (63) | Elíptico Queima Quantas Calorias? 10, 20, 30 Min e 1 Hora (57) | termo exato da busca; a página não apareceu na 1ª página do print de 13/10 |

## 2026-10-13 — Escada: print da 1ª página

- Print anônimo de "escada queima quantas calorias" (sem export do ATP). A página já tinha 22 perguntas (andar, minuto, 10/30 min, 1 hora, 100 degraus, simulador, correr, caminhar, esteira, bicicleta, todos os dias, barriga, pernas, 1.000 kcal). +1 FAQ: 5, 20 e 25 minutos ("Outras pessoas pesquisaram"). "30 minutos velocidade 5" fica de fora: o nível do simulador muda de aparelho para aparelho.
- A calculadora não apareceu no trecho visível da 1ª página (Omni Calculator no topo). `escada-test` já falhava no título (66 caracteres, limite 58); proposta de título enviada ao Montinho, não aplicada.

## 2026-10-13 — Escada: export do Answer the Public

- +3 FAQs: 40/45/50 minutos (40 min = 70 buscas/mês); tempo de caminhada equivalente (PAA); escada x elíptico (modelos de IA). Números de `lib/escada.ts`, `lib/corrida.ts` e `lib/eliptico.ts`.
- Fora: escada ergométrica para casa, marcas, apps e manutenção; "velocidade 5" (nível muda por aparelho); deriva do PAA para 1.000 kcal/pão com ovo (pauta, já anotada na musculação).

## 2026-10-13 — Título da escada (aprovado pelo Montinho)

| Página | ATUAL | NOVO | Motivo |
|---|---|---|---|
| /ferramentas/calculadora-calorias-escada | Subir Escada Gasta Quantas Calorias? Calculadora por Andar e Tempo (66) | Escada Queima Quantas Calorias? Por Andar, Minuto e Degrau (58) | termo exato da busca; `escada-test` reprovava o título (limite 58) |

## 2026-10-13 — Pular corda: print da 1ª página

- Print anônimo de "pular corda queima quantas calorias". A página já tinha 18 perguntas (10/30 min, 1 hora, por minuto, 100/200/500/1.000 pulos, caminhada, correr, barriga, kg/mês). +3 FAQs: minutos para 500 kcal (PAA); 10 minutos x corrida ("quanto equivale 10 minutos pulando corda", corrige o "10 min = 30 min de corrida" das imagens: ≈ 14 min a 8 km/h); 15 minutos por dia (Brasil 247 na 1ª página fala em 91 mil kcal/ano; pela conta da calculadora, 70 kg ≈ 79 mil). "Pular corda sem corda" fica de fora (sem MET próprio no Compêndio).
- Calculadora não apareceu no trecho visível da 1ª página (Omni Calculator no topo). `corda-test` já falhava no título (66 caracteres); proposta enviada ao Montinho.

## 2026-10-13 — Título de pular corda (aprovado pelo Montinho)

| Página | ATUAL | NOVO | Motivo |
|---|---|---|---|
| /ferramentas/calculadora-calorias-pular-corda | Pular Corda Gasta Quantas Calorias? Calculadora por Tempo e Saltos (66) | Pular Corda Queima Quantas Calorias? Por Minuto e Saltos (56) | termo exato da busca + "por minuto" (1º do autocompletar); `corda-test` reprovava o título (limite 58) |

## 2026-10-14 — IndexNow (aviso ao Bing)

- Motivo: o ChatGPT parou de mandar visitas para cadeira extensora, hip thrust e leg press a partir de 07/09 (≈ 25 visitas/semana → 0). A busca do ChatGPT usa muito o índice do Bing, e o site não avisava o Bing das mudanças.
- `lib/indexnow.ts` + `public/<chave>.txt` + `scripts/indexnow.ts` (diff entre dois commits → URLs do sitemap → POST em api.indexnow.org). Teste: `scripts/indexnow-test.ts`. Roda sozinho no GitHub Actions a cada push para main (o ambiente das sessões bloqueia api.indexnow.org); registrado no AGENTS.md.
- Medir: visitas de chatgpt.com/bing por semana nas páginas avisadas, a partir de 14/10.

## 2026-10-14 — crossover-vs-crucifixo (ATP + print da 1ª página)

- Export do Answer the Public + print anônimo de "crossover ou crucifixo". O artigo é o 1º resultado orgânico e a principal fonte citada na visão geral por IA. Já cobria polia alta/média/baixa, halteres x máquina, músculos, substituto do crossover e supino x crossover.
- +4 FAQs: crucifixo no crossover ou peck deck; crucifixo reto ou inclinado; sentir o ombro no crucifixo; crucifixo ou supino. `updatedAt` 2026-10-14.
- Fora: tudo de "crossover" de áudio/som automotivo (modelos de IA confundiram o termo), cruz/crucifixo religioso (deriva do PAA), preço de crossover para academia, crucifixo inverso e agachamento sissy (pauta).
- `seo-serp-test` reprovava título (65) e descrição (165) antes desta mudança; proposta enviada ao Montinho, não aplicada.

## 2026-10-14 — treino-upper-lower-superior-inferior (ATP + print da 1ª página)

- Export do Answer the Public + print anônimo de "treino upper lower" (2,4 mil/mês). 1ª página: Hipertrofia.org, Smart Fit, Reddit, Hevy, fnac (ULPPL). O artigo já cobria o que é, 2/3/4/5 dias, fichas, masculino/feminino, hipertrofia e x push pull legs.
- +3 FAQs: PPL upper lower / ULPPL ("treino ppl upper lower" 590/mês, "push pull legs upper lower" 320/mês); quantas séries (cerca de 10 séries por músculo por semana — Schoenfeld 2017, já usado em lib/treino/volume.ts); upper lower ou ABC. `updatedAt` 2026-10-14.
- Fora: planilha/pdf (download), "pacholok" (nome de outro profissional), drop set, 4x10 x 3x12, pilares do CrossFit (deriva do PAA), apps.
- `seo-serp-test` já reprovava a descrição (171 caracteres; abertura igual ao título); proposta enviada ao Montinho.

## 2026-10-14 — quanto-tempo-de-esteira-para-emagrecer (ATP + print da 1ª página)

- Export do Answer the Public + print anônimo de "quanto tempo de esteira para emagrecer" (590/mês). 1ª página: UOL, Cia Athletica, sportlife, O Globo, AZON; a visão por IA diz 30 a 60 min, 3 a 5x por semana, e cita o 12-3-30. O artigo não apareceu no trecho visível do print.
- +4 FAQs: tempo para perder 1 kg (≈ 37 h de caminhada moderada para 70 kg, conta líquida com 7.700 kcal/kg, MET 3,8 de lib/caminhada.ts); 30 minutos todos os dias (≈ 720 kcal/semana, teto ≈ 0,4 kg/mês; 1 h ≈ 0,8); minutos por dia para perder barriga; o que é o 12-3-30 (mesma descrição do FAQ já publicado em outro artigo). `updatedAt` 2026-10-14.
- Fora: músculos da esteira, jejum (já respondido), melhor horário, "como fica o corpo", caminhada x academia (há artigos próprios).

## 2026-10-14 — creatina-para-quem-usa-mounjaro (modelos de IA do ATP + prints)

- Chegou só o arquivo de modelos de IA de "creatina mounjaro" (os outros dois anexos eram de novo os da esteira) + prints. 1ª página dominada por Instagram de médicos e Reddit; o artigo não apareceu no trecho visível.
- +3 FAQs: creatina atrapalha o Mounjaro (autocompletar "creatina atrapalha mounjaro"; resposta foca na retenção de água e na decisão do médico, sem afirmar interação); melhor creatina para quem toma Mounjaro/tirzepatida (monohidratada, como o próprio artigo já diz); whey e creatina juntos. `updatedAt` 2026-10-14.
- Fora: "o que não pode tomar junto com Mounjaro" (pergunta médica), colágeno, "o que a creatina faz no rosto", marcas.

## 2026-10-14 — Títulos e descrições: crossover e upper lower (aprovados pelo Montinho)

| Página | Campo | ATUAL | NOVO |
|---|---|---|---|
| /blog/crossover-vs-crucifixo | título | Crossover ou Crucifixo: Qual o Melhor? (Polia Alta, Média, Baixa) (65) | Crossover ou Crucifixo: Qual o Melhor? Halteres ou Máquina (58) |
| /blog/crossover-vs-crucifixo | descrição | Crossover ou crucifixo com halteres ou na máquina: qual o melhor para o peito, o que cada polia (alta, média, baixa) trabalha e qual exercício substitui o crossover. (165) | Crossover no cabo ou crucifixo com halteres ou na máquina: qual o melhor para o peito, o que muda na polia alta, média e baixa e o que substitui o crossover. (157) |
| /blog/treino-upper-lower-superior-inferior | descrição | Treino upper lower: o que é, como dividir em 2, 3, 4 ou 5 dias, fichas prontas, versão masculina e feminina, se é bom para hipertrofia e como se compara ao push pull legs. (171) | Fichas prontas de 2 a 5 dias, versão masculina e feminina, quantas séries fazer e como juntar com o push pull legs (ULPPL) treinando cada músculo 2x na semana. (159) |

- Motivo: `seo-serp-test` reprovava os três (limites 60/160 e abertura igual ao título); "máquina" é a busca derivada com mais volume e ULPPL a maior relacionada do upper lower. Sem `updatedAt` (título e descrição não mudam o conteúdo).

## 2026-10-14 — retatrutida-faz-perder-musculos (ATP, sem print e sem modelos de IA)

- Export do Answer the Public de "retatrutida perde massa muscular": autocompletar com volume 0 ("a retatrutida perde…", "retatrutida perde menos massa muscular", esta já respondida pelo FAQ que compara com o Mounjaro) + "As pessoas também perguntam". O Montinho mandou seguir sem o relatório de IA; não houve print da 1ª página.
- +4 FAQs, sem número novo (só o que o artigo já cita: 1,6–2,2 g/kg de Morton 2018, creatina 3–5 g): recuperar a massa muscular perdida; o que é bom para repor massa magra; perda de músculo depois dos 40 (sarcopenia); diabetes tipo 2 e ganho de massa com retatrutida (ajuste de remédio com o médico). `updatedAt` 2026-10-14.
- Fora: liraglutida, Ozempic, novos remédios para obesidade, bariátrica, glicose/peso ideal do diabético, jantar, "o que beber de manhã", suplementos (fogem do tema). "Quantos quilos consigo perder com retatrutida?" já tinha FAQ (fase 2, NEJM 2023).

## 2026-10-14 — calculadora-calorias-zumba (ATP, sem print)

- Export do Answer the Public de "zumba queima quantas calorias" (40/mês; "aula de zumba", 10, 20, 30, 40 min e 1 hora com 0–10/mês) + "As pessoas também perguntam".
- +5 FAQs, números calculados pela própria lib (70 kg, metade das músicas com salto, Compêndio 2011): 10/20/40 min (≈ 75/150/300 kcal); caminhada ou zumba (1 h ≈ 450 vs ≈ 280 kcal de caminhada moderada, MET 3,8 de lib/caminhada.ts; ≈ 1 h 37 min para igualar); quantas vezes por semana (150 min da OMS, como no elíptico); zumba ganha massa muscular; zumba para iniciantes e problema de coluna (sem salto ≈ 370 kcal/h; orientação de procurar médico ou fisioterapeuta).
- Fora: origem da zumba, quem pode dar aula, Tae Bo, ballet fitness, boxe x academia, desinchar 3 kg, exercícios para secar barriga. Dança 1 h por dia e "caminhar ou dançar" cabem na calculadora de dança.
- `zumba-test` já reprovava o título (64 caracteres, limite 58) antes desta mudança; proposta enviada ao Montinho.

## 2026-10-14 — Título da calculadora de zumba (aprovado pelo Montinho)

| Página | Campo | ATUAL | NOVO |
|---|---|---|---|
| /ferramentas/calculadora-calorias-zumba | título | Calculadora de Zumba: Calorias por Aula, 30, 45 Minutos e 1 Hora (64) | Zumba Queima Quantas Calorias? Por Aula, 30 Min e 1 Hora (56) |

- Motivo: `zumba-test` reprovava (limite 58); usa a busca principal do export ("zumba queima quantas calorias", 40/mês), no mesmo padrão de elíptico e escada.

## 2026-10-14 — retatrutida-faz-perder-musculos (print da 1ª página)

- Print anônimo de "retatrutida perde massa muscular": **o artigo é a 1ª fonte da visão geral por IA e o 1º card ao lado dela**. Depois vêm Instagram de médicos, MedEsporte Papers, sergio's, drjohnburns. Autocompletar: "perdi muita massa muscular como recuperar / o que fazer" (já cobertos). PAA: quanto se perde (já havia), efeito rebote, efeito no corpo (já havia), quanto tempo fica no organismo. Outras pesquisas: preserva massa muscular (já havia), gordura localizada, cabelo, melhor que Mounjaro (já havia), como usar, dose inicial, efeito colateral, bimagrumabe.
- Dado corrigido: o FAQ "causa mais perda muscular do que o Mounjaro?" e a lista de comparação diziam que não havia dados de composição corporal da retatrutida. Há: subestudo da fase 2 em diabetes tipo 2 (189 pessoas, DEXA, 36 semanas; The Lancet Diabetes & Endocrinology 2025, doi 10.1016/S2213-8587(25)00092-0), com gordura caindo até ~26% e perda de gordura superior à de massa magra, proporção parecida com outros tratamentos. Conferido em dois veículos (MIMS e Springer Medicine) por resumo; o artigo original não abriu daqui. Não usei o "índice de perda de gordura de 64,6%" porque as fontes secundárias divergem (62–69% numa, 75–80% noutra).
- +2 FAQs: efeito rebote (extensão do STEP 1, Wilding et al., Diabetes Obes Metab 2022: dois terços do peso recuperado um ano após parar a semaglutida); gordura localizada.
- Fora: tempo no organismo, dose inicial, como usar, efeito colateral, cabelo (perguntas médicas); status regulatório (sem aprovação da FDA até ago/2026, mas sem confirmação da Anvisa); bimagrumabe e o resultado anunciado da fase 3 (TRIUMPH-1, só comunicado da empresa, sem revisão por pares).

## 2026-10-14 — quantos-quilos-perder-ate-fim-do-ano (ATP + print da 1ª página)

- GSC (12/07–14/10): 1.892 impressões, 4 cliques, posição 5,5. Busca sazonal (sobe até dezembro); a Calculadora de Meta de Peso já está embutida.
- Print anônimo: **o artigo é a fonte citada duas vezes na visão geral por IA** ("de 2 a 10 quilos", "4 a 10 kg"); à direita Saúde/Abril, Blog São Camilo e ULBRA TV. PAA: perder 20 kg em um ano, 10 kg em 1 mês, 7 kg em 1 mês, quantos kg em 1 ano. Outras pesquisas: jejum de 7 dias, 1 kg por semana, 1 kg em um dia, cardápio, Mounjaro, jejum intermitente.
- Export do ATP (só "As pessoas também perguntam"): por mês, até o Natal, 10 kg até dezembro, 5/10 kg em 1 mês, 4 kg em uma semana, 2 kg por semana, 1 kg em um dia, em um ano.
- +7 FAQs (o artigo tinha 4), números de `lib/meta.ts` (0,5% a 1% do peso por semana, composto; 10 semanas de meados de outubro ao Natal) e 7.700 kcal/kg: por mês (80 kg: 1,6–3,2; 100 kg: 2–3,9), até o Natal (80 kg: 3,9–7,6; 100 kg: 4,9–9,6), 10 kg até dezembro, 5/7/10 kg em 1 mês (déficit de 1.375/1.925/2.750 kcal/dia), 2 e 4 kg por semana, 1 kg em um dia, 20 kg em um ano. `updatedAt` 2026-10-14.
- Fora: Mounjaro (dose é decisão médica), jejum de 7 dias e jejum intermitente, cardápios, gestante, doenças que emagrecem, "xixi elimina gordura", "70 kg é obeso" (depende da altura; há calculadora de IMC).
- Título: proposta enviada ao Montinho (CTR 0,2% na posição 5,5 — a visão por IA responde o número, e o título não diz que há calculadora).

## 2026-10-14 — polichinelo-emagrece (ATP + print da 1ª página)

- GSC (12/07–14/10): 9.581 impressões, 14 cliques, posição 7,7. Print (o card do Search Console no próprio Google): "polichinelo emagrece" 513 impressões em 90 dias, posição 9,4. 1ª página: Smart Fit, Tua Saúde e TotalPass na visão por IA; Treino Mestre. PAA: minutos para emagrecer, polichinelo todo dia, perde barriga, quantos para 1 kg.
- Export ATP: "polichinelo emagrece" 2,4 mil/mês; "a barriga" 480; "fazer polichinelo emagrece" 260; "quantos quilos por semana" 140; "sem impacto" 30; "os braços" 30; "qual parte do corpo" 20; "mais que caminhada". O XLSX de "pessoas também perguntam" derivou para esteira, jump e corda (fora).
- **Dado corrigido:** o FAQ dizia 8 a 12 kcal/min e "500 polichinelos = 150 a 200 kcal"; o corpo dizia "cerca de 10 kcal/min", "500 ≈ 90" e "100 sobe para 30 a 40 com pausas" (sem fonte). A calculadora do site (`lib/polichinelo.ts`, Compêndio 2011) dá, para 70 kg, 6,7 kcal/min no moderado e 9,2 no intenso; 500 ≈ 75 kcal. Texto e FAQ alinhados à calculadora; corda corrigida para 11–15 kcal/min (`lib/corda.ts`, 8,8 a 12,3 METs).
- +5 FAQs: barriga/braços/pernas (sem perda localizada), quilos por semana (500/dia ≈ 525 kcal ≈ 68 g), mais que caminhada (30 min a 3,5 METs ≈ 130 kcal ≈ 19 min / 860 polichinelos), sem impacto (ritmo leve ≈ 4 kcal/min), minutos e 1 kg (≈ 19 h / 51 mil, teórico). `updatedAt` 2026-10-14.
- Fora: rosto, costas, piscina, jump, polichinelo e agachamento.
- Canibalização vista: 3 páginas no mesmo grupo (este artigo responde "emagrece?"; `polichinelo-queima-quantas-calorias` e a calculadora respondem calorias/quantidade). O FAQ novo responde a pergunta e manda para a conta, sem duplicar a tabela.
- Título: proposta enviada ao Montinho.

## 2026-10-14 — Título: quantos-quilos-perder-ate-fim-do-ano (aprovado pelo Montinho)

| Página | Campo | ATUAL | NOVO |
|---|---|---|---|
| /blog/quantos-quilos-perder-ate-fim-do-ano | título | Quantos Quilos Dá para Perder até o Fim do Ano com Saúde (56) | Quantos Quilos Dá para Perder até o Fim do Ano? Calcule (54) |

- Motivo: a visão por IA já mostra o número tirado do artigo (CTR 0,2% na posição 5,5); o título passa a dizer que há calculadora. Sem `updatedAt`.

## 2026-10-14 — /ferramentas/calculadora-creatina (ATP + print da 1ª página)

- GSC (12/07–14/10): 5.320 impressões, 6 cliques, posição 9,1; "tabela de creatina por peso 60/90/120/80/50 kg" ≈ 650 impressões em 28 dias, posição ~10.
- Print anônimo de "calculadora de creatina": a página **não aparece no trecho visível**. A visão por IA entende "creatinina" (função renal: Einstein, SBN). Resultados: Ocean Drop (0,06 g/kg), SBN, Diegomaier, Fit House, Axgard. Outras pesquisas: por peso, tabela 60/90/120 kg, quanto para 70 kg, marcas (Integralmedica, Growth, Dark Lab).
- Export ATP: "calculadora de creatina" 1,9 mil/mês, "por peso" 880, "por kg" 50, Growth 30, Dark Lab 20. PAA: por kg, 3 g basta, 80 kg, medir scoop/3 g/5 g, 1 kg dura quanto, 70 kg, 4 g, 6 g, 10 g, ponto negativo, 60 kg, misturar, tomar sem malhar, marcas.
- A página já tinha 37 FAQs. +6: 1 kg dura quanto, 60/90/120 kg, 4 g e 6 g, altura muda a dose, tomar sem malhar, ponto negativo — números de `lib/creatina.ts` (0,03 g/kg, faixa 3–5 g da ISSN). `creatina-test` atualizado para 43 perguntas.
- Fora: creatinina/função renal (outra intenção), calculadoras de marca, "3 melhores marcas", "peso e altura" respondido no FAQ da altura.
- `creatina-test` já reprovava o título (63 caracteres, limite 58); proposta enviada ao Montinho.

## 2026-10-14 — dormir-depois-do-almoco-engorda (ATP + print da 1ª página)

- GSC (12/07–14/10): 1.493 impressões, 0 cliques, posição 8,9; "deitar depois de comer engorda" 127 impressões. Print anônimo: o artigo aparece no fim da 1ª página (depois de UOL, Facebook, YouTube); visão por IA cita Liv Up, UOL e Brasil de Fato.
- Export ATP: "dormir depois do almoço engorda" 1 mil/mês, "engorda ou emagrece" 50, "2 horas" 20. PAA: o que acontece, 2 horas, 30 minutos, sem jantar, sinal de diabetes, como se chama, dormir ou caminhar. Outras pesquisas: faz mal, deitar depois de comer, soneca e infarto, quanto esperar para deitar, descansar antes de treinar.
- +6 FAQs (o artigo tinha 5): deitar depois de comer engorda, 2 horas, engorda ou emagrece, nome (sesta), sinal de diabetes (orientação de procurar médico, sem afirmar relação), dormir ou caminhar (já coberto no texto). Sem número novo. `updatedAt` 2026-10-14.
- Fora: "soneca e infarto" (saúde, precisa fonte), dormir sem jantar e jejum noturno, frutas para dormir, desinchar a barriga.

## 2026-10-14 — quantas-calorias-tem-1kg-de-gordura (ATP + print da 1ª página)

- GSC (12/07–14/10): 3.674 impressões, 3 cliques, posição 7,8. Print anônimo: visão por IA responde "7.700 calorias" (ge, Globo, Instagram); o artigo não aparece no trecho visível. PAA: calorias para eliminar 1 kg, quantos quilos são 500 calorias, o que equivale a 7.000, calorias para perder 5 kg. Outras pesquisas: 1.000 calorias é 1 kg, 1 kg de gordura e 1 kg de músculo, calorias de 1 kg de músculo, perder 1 kg em 2 dias.
- Export ATP: termo principal 390/mês, "gordura corporal" 50. O XLSX de PAA derivou (jantar, absorção de calorias, 1.500 kcal).
- +6 FAQs (o artigo tinha 5), só com a conta de 7.700 kcal/kg: 500 e 1.000 kcal (≈ 65 e 130 g), 7.000 kcal (≈ 910 g), 5 kg (38.500 kcal ≈ 11 semanas a 500/dia), 100 kcal a mais por dia (≈ 4,7 kg/ano no papel), músculo pesa mais que gordura (densidade, sem número), gordura visceral. `updatedAt` 2026-10-14.
- Fora: dietas de 800/1.000/1.500 kcal (prescrição), absorção de calorias, cardápios.
- Títulos dos dois: propostas enviadas ao Montinho.

## 2026-10-14 — Títulos: calculadora de creatina e polichinelo emagrece (aprovados pelo Montinho)

| Página | Campo | ATUAL | NOVO |
|---|---|---|---|
| /ferramentas/calculadora-creatina | título | Quanto de Creatina Tomar por Dia? Calculadora e Tabela por Peso (63) | Calculadora de Creatina por Peso: Tabela de 50 a 150 kg (55) |
| /blog/polichinelo-emagrece | título | Polichinelo Emagrece? Calorias e Quantos Fazer por Dia (54) | Polichinelo Emagrece? Barriga, Quilos e Quantos por Dia (55) |

- Motivo creatina: "calculadora de creatina" 1,9 mil/mês e "por peso" 880 no ATP; buscas reais "tabela de creatina por peso 60/90/120 kg" (≈ 650 impressões em 28 dias, posição ~10, 0 cliques). `creatina-test` passa a aprovar o título (antes 63 > 58).
- Motivo polichinelo: "polichinelo emagrece a barriga" 480/mês e "quantos quilos por semana" 140/mês; "calorias" fica com `polichinelo-queima-quantas-calorias`, para as duas páginas não disputarem a mesma busca.
- Sem `updatedAt` (título não muda o conteúdo).

## 2026-10-14 — Títulos: dormir depois do almoço e 1 kg de gordura (aprovados pelo Montinho)

| Página | Campo | ATUAL | NOVO |
|---|---|---|---|
| /blog/dormir-depois-do-almoco-engorda | título | Dormir Depois do Almoço Engorda? O Que Acontece de Verdade (58) | Dormir Depois do Almoço Engorda? E Deitar Depois de Comer (57) |
| /blog/quantas-calorias-tem-1kg-de-gordura | título | Quantas Calorias Tem 1 kg de Gordura? São 7.700 kcal (52) | Quantas Calorias Tem 1 kg de Gordura? Calcule o Déficit (55) |

- Motivo dormir: "deitar depois de comer engorda" (127 impressões no GSC) não estava no título; 0 cliques em 1.493 impressões.
- Motivo 1 kg: o título e a visão por IA já entregavam o número (3 cliques em 3.674 impressões); o artigo embute a Calculadora de Déficit.
- Sem `updatedAt`.
- Correção no mesmo dia: o PR #896 foi publicado antes de o `seo-serp-test` terminar e deixou duas travas do próprio teste desatualizadas. O título de 1 kg de gordura estava pinado em `scripts/experimento-titulos.ts` (experimento encerrado em 21/09; pin atualizado, com o motivo) e `dormir-depois-do-almoco-engorda` continuava na lista de "cauda vaga pendente" (removido, título já reescrito). O teste volta às 6 falhas que já existiam.

## 2026-10-14 — NOVA: /ferramentas/substituicao-de-alimentos (Troca Certa)

- Pedido do Montinho (briefing "Troca Certa"). Pesquisa: ATP + prints de "substituição de alimentos", "substituir arroz por", "substituir frango por" e print de "tabela de substituição de alimentos".
- O que a pesquisa mudou no produto:
  - A busca dominante é **"lista de substituição de alimentos"** (590/mês); "lista … taco" 170, "tabela … pdf" 140, "para imprimir" 50, "calculadora" 70. A página entrega a calculadora E a lista pronta por grupo (com medida caseira), imprimível/salvável em PDF pelo navegador. Título: "Lista de Substituição de Alimentos: Calculadora e Tabela"; H1: "Calculadora de Substituição de Alimentos".
  - Arroz: quinoa lidera (390/mês), mas **não está na TACO** — a página diz isso em vez de inventar número. Depois batata (110), cuscuz, batata-doce (70), macarrão, mandioca; "emagrece" aparece em várias (FAQ de cuscuz e couve-flor com a conta).
  - Frango: "100 g de frango por ovo" e variações em gramas (50, 60, 120, 130, 150) e atum. A resposta sai em ovos (unidades da POF).
- Motor: `lib/alimentos/equivalencia.ts` (regra de três sobre a TACO, grupos de troca curados por slug, estado cru/pronto, arredondamento 1/5/10 g, limites por grupo, medida caseira da POF só quando cai a até 15%, avisos de diferença nos outros macros, recusas para "não é fonte"). Testes: `scripts/equivalencia-test.ts`.
- Integrações: catálogo (alimenta também o Pergunte ao Montinho), sitemap, botão "Ver substituições" em toda página de alimento (ponte por sessionStorage, nada na URL), chamada no Comparar Alimentos, CTA final para o FitChef. Eventos GA4 `food_swap_*` só com critério, grupo e contagens.
- Fora desta fase: integrar o motor ao FitChef (ele tem base e porções próprias; mudar ali pode quebrar cardápios — fica para fase 2), "mais parecido possível", filtros vegetariano/sem lactose, páginas editoriais de pares (/substituir/arroz-por-batata-doce só se houver demanda medida).

## 2026-10-14 — Troca Certa: auditoria (nutrição, código, página no ar) e correções

Três auditorias em paralelo. Corrigido:
- **Valores/lógica:** verdura crua (inhame, cará, mandioquinha) era tratada como "pronta" e trocada com cozidos — agora é crua; feijão/tofu por proteína voltava vazio (mínimo por grupo: leguminosas 4 g, laticínios 3 g, frutas 5 g de carbo); requeijão saiu de laticínios (é troca de gordura); alimentos fora da lista só entram num grupo se o macro dominar (chocolate não vira "carboidrato"); arredondamento 0,5 g < 10 g, 1 g < 50 g, 5 g < 100 g, 10 g acima (erro ≤ ~5% a partir de 10 g; o anterior chegava a 14%); medidas da POF que enganam excluídas por alimento (mamão formosa "1 unidade = 310 g", batata-doce "1 unidade = 355 g", melancia em copo, tapioca em fatia, carne moída em bife, frango em fatia de 180 g, banana-nanica); medida preferida dá contagem de 1 a 4 (azeite = 1 colher de sopa; iogurte = 1 copo americano); aviso de calorias quando a diferença passa de 15% (antes 40 kcal fixos); recusas com motivo certo; nota do atum sem fonte removida; "quase tudo água" → "cerca de dois terços"; FAQ do pão responde em pão de forma e mostra a diferença de calorias.
- **Acrescentados:** óleo de soja, sardinha em lata, ovo frito, tangerina, kiwi, goma de tapioca (fécula), macarrão com ovos cru, tofu, verduras cruas.
- **Código/acessibilidade:** critério sugerido não depende do anterior; quantidade digitada não é sobrescrita; foco gerenciado; região viva curta; quantidade apagada mantém a última conta; busca só com 2+ letras; bônus de curadoria; toque ≥ 44 px; contraste; impressão sem páginas em branco; evento de abertura não duplicado.
- **Página:** nomes de exibição com o nome da TACO em letra pequena; apelidos e ordem da busca ("frango" → peito grelhado; "arroz" → arroz branco); dica para "macarrão cozido"; "kcal de calorias" corrigido; rolagem até a calculadora ao vir da página do alimento; links das tabelas para as páginas de alimento; 4 artigos relacionados.
- Pendente (aprovação): título/H1 com "lista de substituição de alimentos". Não feito: botão flutuante do WhatsApp cobre parte da tela no celular (componente do site inteiro); payload ~33 KB gzip (mesma ordem do comparador).

## 2026-10-14 — H1 da Troca Certa (aprovado pelo Montinho)

| Página | Campo | ATUAL | NOVO |
|---|---|---|---|
| /ferramentas/substituicao-de-alimentos | H1 | Calculadora de Substituição de Alimentos | Lista de Substituição de Alimentos: Calculadora e Tabela |

- Motivo: "lista de substituição de alimentos" é a busca principal do ATP (590/mês) e só estava no `<title>`. Sem `updatedAt` (ferramenta).

## 2026-10-14 — Links rastreados do vídeo do Substituidor

- `/l/yt-sub`, `/l/ig-sub` e `/l/wa-sub` → `/ferramentas/substituidor-de-exercicios`, para medir o vídeo "O aparelho está ocupado. E agora?" por canal (YouTube descrição, Instagram Reels, status do WhatsApp).

## 2026-10-15 — Troca Certa: whey e tilápia

- Pedido do Montinho. Entram fora da TACO, em `lib/alimentos/extras-troca.ts`, cada um com a fonte na tela no lugar da linha "TACO: …" e com asterisco na lista pronta.
- Whey protein concentrado: rótulo de referência do whey concentrado Growth, porção de 30 g = 122 kcal, 23 g de proteína, 4 g de carboidrato, 1,6 g de gordura (valores declarados pelo fabricante, conferidos em reprodução da tabela; o site da marca bloqueia acesso automático). Medida "scoop" de 30 g. 1 scoop ≈ 70 g de peito de frango grelhado em proteína.
- Tilápia (filé cru e grelhado): USDA FoodData Central SR Legacy, NDB 15261 (cru: 96 kcal, 20,08 g P, 1,7 g G) e 15262 (calor seco: 128 kcal, 26,15 g P, 2,65 g G). A API do USDA não abriu na sessão; valores conferidos em duas reproduções independentes.
- O aviso "Whey não está na TACO" foi removido da busca.

## 2026-10-15 — Troca Certa: whey pelos números do site e granola

- Whey alinhado ao valor que o site já usa no Mata a Vontade (Growth, 30 g = 123 kcal, 23 g P, 2,9 g C, 2,2 g G), a pedido do Montinho. Proteína não mudou: 1 scoop continua ≈ 70 g de frango grelhado.
- Granola entra no grupo de carboidratos com o mesmo valor do Mata a Vontade: USDA, granola caseira (NDB 08037), 489 kcal, 13,7 g P, 53,9 g C, 24,3 g G por 100 g. A tela manda conferir o rótulo da de pacote. Troca por arroz sai sempre com aviso de calorias.

## 2026-10-15 — Troca Certa: abóbora

- Abóbora cabotiá (cozida e crua, TACO) entra no grupo de carboidratos, com apelidos "abóbora", "cabotiá", "japonesa", "kabocha". 100 g de arroz branco ≈ 260 g de cabotiá cozida, com calorias parecidas.

## 2026-10-15 — Vídeo tutorial no Substituidor de Exercícios

- O Short "O aparelho está ocupado. E agora?" (YouTube Mck7dwGz0as) entra em /ferramentas/substituidor-de-exercicios, logo depois da ferramenta, na seção "Como usar, em vídeo".
- Carrega como capa com play (VideoMedido, agora com seletor configurável): o YouTube só é chamado quando a pessoa clica, e o play é medido em `article_video_play` com placement "substituidor-de-exercicios".
- Sem VideoObject por enquanto: a data de publicação precisa ser conferida no YouTube Studio.

## 2026-10-15 — Página do vídeo do Substituidor

- /videos/o-aparelho-esta-ocupado, com VideoObject (data de publicação 14/10/2026, conferida no YouTube Studio pelo print do Montinho; 0:45). Liga para o Substituidor e para três artigos (hip thrust, glúteos em casa, quando trocar o treino).
- Correção: o teste de vídeos (scripts/videos-test.ts) procurava o seletor antigo do VideoMedido; ajustado para o seletor configurável com padrão `.prose-blog`.

## 2026-10-15 — Troca Certa: nome "Abóbora cozida"

- A pedido do Montinho, a cabotiá aparece como "Abóbora cozida" / "Abóbora crua". A variedade continua visível na linha "TACO: Abóbora, cabotian, cozida".

## 2026-10-15 — Substituidor: vídeo no fim, atalho no topo

- A pedido do Montinho, a seção "Como usar, em vídeo" foi para o fim da página (#como-usar), e o topo ganhou o atalho "▶ Ver como usar (vídeo de 45 s)" logo abaixo do texto de abertura.

## 2026-10-15 — Links rastreados da Calculadora de Whey

- `/l/ig-whey` (stories do Instagram) e `/l/wa-whey` (status do WhatsApp) → `/ferramentas/calculadora-whey`, para medir a divulgação por canal.

## 2026-10-15 — Links rastreados da Calculadora de Déficit

- `/l/ig-deficit` (stories do Instagram) e `/l/wa-deficit` (status do WhatsApp) → `/ferramentas/calculadora-deficit-calorico`.

## 2026-10-15 — Link do YouTube da Calculadora de Whey

- `/l/yt-whey` → `/ferramentas/calculadora-whey`, para a descrição do vídeo tutorial no YouTube.

## 2026-10-15 — Vídeo tutorial na Calculadora de Whey

- Short "Quanto de whey tomar por dia?" (YouTube es4IiOkVqsg, publicado em 15/10/2026, 0:46, conferido no print do YouTube Studio) no fim de /ferramentas/calculadora-whey (#como-usar), com atalho "▶ Ver como usar (vídeo de 46 s)" no topo. Mesmo padrão do Substituidor: capa com play, YouTube só carrega no clique, play medido.
- Página /videos/quanto-whey-tomar-por-dia com VideoObject, ligando para a calculadora e três artigos de whey/proteína.

## 2026-10-15 — Monte seu Cardápio: só os alimentos marcados, e botão "excluir"

- Pedido do Montinho. Quem marca alimentos no formulário recebe cardápio só com eles: nada de banana, pasta de amendoim ou azeite que a pessoa não escolheu. Ordem: os marcados da refeição; se a refeição não tem marcados (ou é a ceia, que não é perguntada), os marcados das outras refeições que servem nela; se a pessoa pulou a etapa inteira, o banco completo, como antes.
- As versões da semana também só trocam entre os marcados. O "trocar" que a pessoa toca continua mostrando o banco, com os marcados primeiro.
- Novo botão "excluir" em cada item: tira o alimento, reequilibra as porções do dia sem trazer alimento novo e remove o item das escolhas daquela refeição. Evento `meal_item_removed`.
- Texto do formulário e da página: "o cardápio usa só os alimentos que você marcar".

## 2026-10-15 — Monte seu Cardápio: + e − em cada alimento

- Botões "−" e "+" em cada item: mudam a quantidade um passo de porção caseira por vez (meio filé, meia escumadeira), entre um passo e o dobro do teto do motor. Não reequilibram o resto do dia: a escolha é da pessoa, e as calorias/macros da refeição e do dia atualizam na hora. Evento `meal_portion_changed` (só a direção).
- No celular, os controles ficam na linha de baixo do nome do alimento.

## 2026-10-15 — Calculadora de Ciclo de Carboidratos (Fase 1)

- Nova ferramenta em /ferramentas/ciclo-de-carboidratos. Pesquisa: prints do Google do Montinho (autocompletar, visão geral por IA, "As pessoas também perguntam", "Outras pessoas pesquisaram"); sem export do Answer the Public, por decisão dele.
  - Usado: como fazer, para emagrecer, cutting, 5x2, carb cycling, dieta ciclo (pdf → página com tabela de exemplo), "ciclar carboidratos ajuda a emagrecer?".
  - Fora (nome de outro profissional/marca): dudu haluch, gorgonoid, pef 360.
  - Pauta, não cabe na página: "o que acontece se ficar 7 dias sem carboidratos?", "quais são os 3 carboidratos mais ruins?".
  - A visão geral por IA diz que o ciclo "evita que o metabolismo fique lento": a página responde que não há evidência disso.
- Motor em lib/carboidratos/ciclo.ts: média de macros pela cascata de lib/macros; pontuação de demanda por tipo × duração × intensidade (oculta); níveis relativos à semana; semana homogênea fica plana; calorias e proteína estáveis, gordura compensa entre 20% e 35%; dia baixo ≥ 130 g quando a média permite; alto ≤ 1,6× baixo; média semanal preservada. Testes em scripts/ciclo-carboidratos-test.ts.
- Divisão de papéis com o artigo /blog/ciclo-de-carboidratos-carb-cycling: a ferramenta fica com calculadora/como montar/quanto em cada dia; o artigo, com o que é/funciona. O artigo saiu do registro da Calculadora de Macros e ganhou o cartão "Montar meu ciclo" (também em treino-low-carb-musculacao). A Calculadora de Macros ganhou o link "montar meu ciclo de carboidratos", com a ponte de calorias e peso.
- Eventos `carb_cycle_*` só com categorias (objetivo, nível, origem das calorias), nunca peso ou calorias.

## 2026-10-15 — Ciclo de carboidratos: texto em português

Pedido do Montinho ("brasileiro não sabe inglês direito"). Na ferramenta, dois H2, uma pergunta do FAQ e o link para o artigo trocaram "carb cycling" por "ciclo de carboidratos". "Carb cycling" segue só no title (entre parênteses), numa resposta do FAQ que explica o termo e nas tags de busca. Title e H1 não mudaram.

## 2026-10-15 — Artigo ciclo de carboidratos: título em português e correção de afirmações

Aprovado pelo Montinho.
- Title: "Carb Cycling: Funciona? Protocolo Completo" → "Ciclo de Carboidratos Funciona? O Que Diz a Ciência". H1: "Ciclo de Carboidratos (Carb Cycling): Funciona? Protocolo Completo" → "Ciclo de Carboidratos Funciona? O Que É e o Que Diz a Ciência". Slug e description sem mudança. Motivo: português na frente; o artigo fica com "funciona? / o que é" e a ferramenta com "calculadora / como montar".
- Removido: "dia baixo cria déficit sem prejudicar o treino", insulina/ambiente anabólico, "maior oxidação de gordura contribui para composição corporal".
- Tabela de g/kg (dia baixo 0,5–1 g/kg) e exemplo de 80 kg (60 g no dia baixo, 320 no alto) trocados por exemplo calculado pela calculadora (280 g baixo / 370 g alto, 2.500 kcal).
- Corrigido o link "Burke et al., 2011", que apontava para outro estudo (PMID 24149627); agora PMID 21660838. Citações novas: Impey 2018 (29453741), ACSM/AND/DC 2016 (26891166), Henselmans 2022 (35215506), conferidas no PubMed.
- updatedAt: 2026-10-15.

## 2026-10-15 — Mapa Muscular (/exercicios): prints de "mapa muscular" e "exercícios por músculo"

A página já aparece no autocompletar de "mapa muscular". Title, description e H1 sem mudança.
- Nova seção H2 "Mapa muscular do corpo humano: costas, pernas, braços e glúteos" (autocompletar: das costas, da perna, da coxa, braço, glúteo, do corpo humano, academia), com as regiões linkando as páginas de músculo.
- FAQ + FAQPage (8): o que é mapa muscular; quais os 7 grupos musculares; qual site mostra exercícios para cada músculo; como usar o mapa para montar o treino; quantos exercícios por músculo é o ideal; 3 exercícios por grupo é suficiente; como dividir o treino por grupo muscular; rosto e pescoço (visão geral por IA lista cabeça e pescoço). Respostas de volume alinhadas à Calculadora de Volume.
- Fora: "quais são os 3 tipos musculares" (anatomia; fonte oficial não acessível agora, NCBI/MedlinePlus com CAPTCHA); "melhor aplicativo gratuito para estudar músculos"; anatomia 3D, atlas, desenho fácil.
- Pautas: "mapa muscular para imprimir / pdf" e "exercícios e músculos trabalhados pdf" (isca); "quantos exercícios por músculo" (cluster forte no autocompletar: ideal, hipertrofia, full body, na semana, dois exercícios) — avaliar artigo próprio ou seção na Calculadora de Volume, verificando canibalização com volume-de-treino-ideal; "lista de exercícios para iniciantes"; "10 melhores exercícios de musculação".

## 2026-10-15 — /exercicios/lombar entra no Google (prints de "exercícios para lombar")

Aprovado pelo Montinho. A página era `isIndexable: false` desde #748.
- Title: "Exercícios Que Trabalham a Lombar | Montinho" → "Exercícios Para Lombar: Academia, Máquina e Casa | Montinho". H1: "Exercícios que trabalham a lombar" → "Exercícios para lombar". Description nova. isIndexable: true (entra no sitemap e no hub).
- SERP dominada por dor (inflamada, travada, na cama, fisioterapia, parar de doer, aliviar em 3 minutos, desinflamar). Página fica no treino (academia, máquina, musculação, em casa, em pé, melhores, 10 exercícios para fortalecer na academia) e manda dor para os artigos: exercicios-para-dor-nas-costas-coluna, dor-lombar-na-musculacao, travou-a-lombar-o-que-fazer.
- Extras: melhores para fortalecer na academia; na máquina; em pé e em casa; prancha e ponte (aparecem no snippet da Veja Saúde); dor/travada/inflamada → médico ou fisioterapeuta.
- Fora: alongamentos para alívio (visão geral por IA), "como aliviar em 3 minutos", "o que é bom para desinflamar", "qual posição alivia", "na cama", "vídeo de exercício para coluna" — intenção clínica.

## 2026-10-15 — /exercicios/antebraco entra no Google (prints de "exercícios para antebraço")

Aprovado pelo Montinho (duas partes).
- Base de exercícios: +5 (rosca de punho invertida, rosca de punho na polia, rosca inversa na polia, rosca de punho com elástico, suspensão na barra), com perfil em biomecanica.ts. Página vai de 3 para 8 exercícios; os novos aparecem também no Substituidor e na Calculadora de Volume.
- Title: "Exercícios Para Antebraço | Montinho" → "Exercícios Para Antebraço: Academia, Halter, Polia e Casa | Montinho". Description nova. isIndexable: true.
- Extras: melhores na academia; com halter; na polia; em casa e sem equipamento (elástico); feminino; rosca martelo × rosca inversa (visão geral por IA lista as duas).
- Intenção 100% de treino (academia, halter, polia, em casa, feminino, elástico, sem equipamento, caseiro).

## 2026-10-15 — Deltoide anterior, parte superior das costas e adutores entram no Google

Aprovado pelo Montinho. As três eram `isIndexable: false` desde #748; agora o Mapa tem as 19 regiões indexáveis.
- Base: +2 deltoide anterior (elevação frontal na polia, com anilha) e +6 adutores (adução na polia, Copenhagen, afundo lateral, adução deitado, adução com elástico, agachamento sumô com halter). Deltoide anterior 6 → 8; adutores 2 → 8.
- Deltoide anterior. Title → "Exercícios Para Deltoide Anterior: Academia, Halteres e Polia | Montinho". Extras: melhores; com halteres; máquina e polia; as 3 porções (PAA); precisa treinar separado? Fora: função, origem e inserção, alongamento.
- Parte superior das costas. Title → "Exercícios Para Parte Superior das Costas: Academia e Casa | Montinho". Extras: melhores (visão geral por IA: remada pronada aberta, crucifixo inverso, face pull); fortalecer na academia; feminino; dor → médico/fisioterapeuta + artigo. Fora: aliviar dor, "como definir as costas rápido", "treino de costas completo pdf" (já pauta).
- Adutores. Title → "Exercícios Para Adutores (Parte Interna da Coxa) | Montinho" (nome popular nas buscas). Extras: como treinar (PAA); academia; em casa e sem máquina (caneleira); adutores × abdutores; como endurecer a parte interna da coxa (sem redução localizada). Fora: fisioterapia, "quais são os 3 adutores principais" (anatomia).

## 2026-10-16 — Vídeo na página Minha História

Short do Montinho (Dg8Sbv6_V8w) no topo de /minha-historia, logo depois da foto principal e antes do texto, com medição de play (VideoMedido, slug "minha-historia"). Título, description e H1 sem mudança. Ainda fora de /videos: falta a data de publicação para o VideoObject.

## 2026-10-16 — Vídeo "aprenda a recomeçar rápido" nas páginas locais do blog

O short Dg8Sbv6_V8w é o "aprenda a recomeçar rápido" (VideoRecomecar), que já estava em todas as páginas de atendimento em app/ desde 01/10. Correção do registro anterior: em /minha-historia o bloco saiu como "Minha história em vídeo"; agora tem o título certo do vídeo e o link para o resumo em /videos.
- Uma mudança de componente, de uma vez (AGENTS.md: um componente em N páginas é uma mudança só): VideoRecomecar no fim de 81 artigos locais do blog (lib/video/recomecar.ts) e em /academia-com-personal-trainer-tambore, a única página de atendimento em app/ que não tinha.
- Sem updatedAt: componente renderizado em lote não muda o que o leitor aprende.
- 16/10, segunda parte (pedido do Montinho): +79 guias de academia (regionais e de marca) no mesmo registro. Ficam de fora 18 artigos genéricos sobre academia (primeira semana, como escolher academia, vergonha de treinar etc.). Total: 160 artigos.

## 2026-10-16 — Vídeo do Montinho no artigo Upper Lower

treino-upper-lower-superior-inferior: o vídeo de terceiro (rux_N9zfPXY, treinos AB/ABC/ABCD) foi trocado pelo short do Montinho (pNphDSjlr2I), no mesmo lugar (fim do artigo), em formato vertical. Sem updatedAt: troca de vídeo não muda o texto. Fora de /videos até ter a data de publicação.

## 2026-10-16 — Upper Lower: afirmações corrigidas

Aprovado pelo Montinho. Title, description e H1 sem mudança. updatedAt 2026-10-16.
- "2x por semana produz ~40% mais hipertrofia, com volume igual": removido. O link "publicada no JSCR" apontava para um estudo de ashwagandha (PMID 26609282). Agora: Schoenfeld, Ogborn e Krieger 2016 (Sports Med, PMID 27102172) e a revisão de 2019 dos mesmos autores (J Sports Sci, PMID 30558493), que conclui que com volume igual a frequência não muda a hipertrofia de forma relevante. Vantagem apresentada como prática (distribuir séries e recuperar).
- "documentadamente superior", "sinal anabólico constante", "excepcionalmente", "reduz 50% do potencial hormonal e metabólico", "a divisão que a ciência mais valida", "possivelmente a melhor divisão existente": removidos ou reescritos.
- Excerpt e abertura: removida a atribuição sem fonte de preferência a Brad Schoenfeld, Eric Helms e Mike Israetel.
- Pendente de aprovação: H1 "Treino Upper/Lower: A Divisão que Maximiza Hipertrofia em 4 Dias" (superlativo sem sustentação).

## 2026-10-16 — HYROX SP 2026: programação provisória (varredura automática)

Fonte: hyrox.com/event/hyrox-sao-paulo-2 (oficial), lida em 16/10. Entraram a tabela de largadas por categoria (sábado 8h–20h30, domingo 8h–13h10), o check-in no dia (sáb 6h30–20h30; dom 6h30 até a última bateria), o check-in antecipado confirmado pelo HYROX (16/10, 10h–19h, Puma Morumbi Shopping, só atletas de sábado), briefing do Relay e faixa das cerimônias, mais 2 FAQs (horário, retirada de kit). Ingressos/esgotado: sem nova verificação (plataforma do HYROX Brasil inacessível daqui), segue "até 9/10". Capa sem mudança. updatedAt 2026-10-16.

## 2026-10-16 — Maratona de Curitiba 2026: largada, ondas, hidratação e premiação (varredura automática)

Fonte: maratonadecuritiba.com.br (FAQ oficial), lida em 16/10. Largada às 5h em 3 ondas (ACD 42/21; elite e geral 42/21; 10/5), funil por pace, chegar 40 min antes; hidratação; premiação (bruto geral, líquido por categoria na maratona, dinheiro só elite e ACD do CPB). FAQ do horário atualizada. updatedAt 2026-10-16. Brasília: sem fato novo verificável (site oficial devolve 406 a acesso automatizado; não contornado).
- 16/10 (aprovado pelo Montinho): H1 "Treino Upper/Lower: A Divisão que Maximiza Hipertrofia em 4 Dias" → "Treino Upper/Lower: Como Montar em 2, 3, 4 ou 5 Dias". metaTitle e description sem mudança.

## 2026-10-16 — Links rastreados do Simulador de Emagrecimento (stories IG + status WhatsApp)

Par `ig-emagrecimento` / `wa-emagrecimento` em `lib/crm/links.ts`, destino `/ferramentas/simulador-emagrecimento`, para o vídeo da calculadora de emagrecimento. Um código por rede, como `ig-fds`/`wa-fds`; `utm_content=simulador_emagrecimento`. Sem mudança de conteúdo na página.

## 2026-10-17 — Link rastreado da Calculadora de Déficit no YouTube

`yt-deficit` em `lib/crm/links.ts`, destino `/ferramentas/calculadora-deficit-calorico`, para a descrição do Short "Quanto comer pra emagrecer?". Completa o trio com `ig-deficit` e `wa-deficit`. Sem mudança de conteúdo na página.

## 2026-10-19 — Link rastreado do Simulador de Emagrecimento no YouTube

`yt-emagrecimento` em `lib/crm/links.ts`, destino `/ferramentas/simulador-emagrecimento`, para a descrição do vídeo do simulador no YouTube. Completa o trio com `ig-emagrecimento` e `wa-emagrecimento`. Sem mudança de conteúdo na página.

## 2026-10-19 — Vídeo do Montinho na Calculadora de Déficit Calórico

Short KtmKJkZqkyw incorporado em `/ferramentas/calculadora-deficit-calorico`, seção "Como usar, em vídeo" no fim da página (mesmo padrão do Substituidor, com VideoMedido). Ele tinha entrado por engano no Simulador de Emagrecimento (#935) e foi retirado de lá. Sem mudança de título, descrição ou texto da ferramenta; sem updatedAt.

## 2026-10-19 — Vídeos das duas ferramentas de emagrecimento

- Short 2NkNKAhku9A incorporado em `/ferramentas/simulador-emagrecimento` ("Como usar, em vídeo", com VideoMedido).
- Páginas novas em `/videos`: `quanto-comer-para-emagrecer` (KtmKJkZqkyw, Calculadora de Déficit) e `quanto-tempo-para-emagrecer-simulador` (2NkNKAhku9A, Simulador). Temas diferentes, cada uma com a sua ferramenta. `publicadoEm` vazio até a data ser conferida no YouTube Studio.
- As seções de vídeo das duas ferramentas linkam para a página do vídeo.
- 19/10: `publicadoEm` conferido no YouTube Studio (prints do Montinho): KtmKJkZqkyw em 17/10, 2NkNKAhku9A em 19/10. Exemplos do vídeo acrescentados ao texto das duas páginas.

## 2026-10-19 — Resultado do HYROX São Paulo 2026 lançado

`resultado-hyrox-sao-paulo-2026` saiu de "aguardando a prova": vencedores do Pro, Bruno Henrique Carvalho (58:41) e Manuela Garcia (1:07:37), mais a melhor brasileira, Bruna Berbel (1:10:23). Confirmados em duas fontes independentes: HYRESULT (classificação por categoria) e Hora do Burpee (19/10). Posições do 2º ao 5º e número de inscritos ficaram de fora porque só o HYRESULT traz esses dados. Uma FAQ nova (menos de 1 hora) e a FAQ do vencedor atualizada. Excerpt atualizado. updatedAt 2026-10-19. A metaDescription ainda fala em "Elite", mas a categoria de topo em SP foi a Pro; a troca depende de aprovação (ATUAL/PROPOSTA/MOTIVO).
Mr. Olympia Brasil: segue sem publicar. Terra e Tribuna do Sertão republicam o texto do Esporte News Mundo (o Terra diz "Licenciado de Esporte News Mundo"), então é uma fonte só, e o site oficial devolve 406.
- 19/10 (aprovado pelo Montinho): metaDescription de `resultado-hyrox-sao-paulo-2026` ATUAL "…quem ganhou na Elite e nas principais categorias…" → "Resultado do HYROX São Paulo 2026: Bruno Henrique Carvalho (58:41) e Manuela Garcia (1:07:37) venceram o Pro. Veja os tempos e onde ver o seu resultado oficial." Motivo: a categoria de topo em SP foi a Pro, e o vencedor aparece no snippet. Sem updatedAt (só descrição).

## 2026-10-19 — UFC Vegas 123: Moicano x Nolan (rotina do UFC)

Páginas novas: `ufc-vegas-123-moicano-nolan` (evento, com a calculadora de jiu-jitsu, porque o registro de artes marciais está no teto de 8) e `brasileiros-ufc-vegas-123` (hub, em ARTIGOS_SEM_FERRAMENTA). Capa gerada por `scripts/sao-silvestre-capas.mjs`.
Intenções (prints do Montinho, aba anônima, 19/10): autocompletar "moicano x nolan", "moicano x tom nolan", "moicano palpite", "moicano nocaute". A visão geral por IA cobre data, local, onde assistir, motivo da troca (Ortega) e perfil dos lutadores. Quem ranqueia: ufc.com.br, ESPN, Sofascore, Wikipédia, YouTube. Os H2 e a FAQ saíram dessas intenções: horário, onde assistir, por que não é contra Ortega, brasileiros.
Ficaram de fora: cartel e idade (a IA mostra, mas sem duas fontes conferidas), "palpite" (aposta, fora do tema; pode virar uma enquete com `<!--PALPITE-->` se o Montinho quiser) e o peso da luta de Tainara Lisboa (as fontes divergem).
Fontes: ufc.com.br (página do evento e notícia), MMA Mania, Yahoo, Cageside Press, Sherdog, Tapology, Heavy, FightMag. O resultado de `resultado-ufc-vegas-122` agora também aponta para Moicano como próximo brasileiro em luta principal (só link, sem updatedAt).
- 19/10 (pedido do Montinho): enquete "Quem vence a luta principal?" (Moicano x Nolan) em `lib/palpites.ts`, embutida com `<!--PALPITE:ufcvegas123-moicano-nolan-->` no artigo do evento e no hub. Responde à busca "moicano palpite" sem odd nem cartel. Fecha às 21h de 31/10, quando começa o card principal. O grupo "ufc332" passou a filtrar pelo prefixo para não puxar a enquete nova. Componente, sem updatedAt.

## 2026-10-19 — Resultado do Mr. Olympia Brasil 2026 lançado

`resultado-mr-olympia-brasil-2026` saiu de "aguardando o campeonato". Entraram:
- pódio top 5 da 212 e da Bikini, confirmado em GE e Esporte News Mundo;
- Classic Physique pro (Livinho 1º, Manuel Ângelo 2º), confirmada em GE e Fitness Volt; as posições do 3º ao 6º estão só no GE e ficaram de fora;
- 24 Pro Cards, os overall amadores do sábado (Tarzan, Jean Negro Belém, Monique Rossi, Isadora Leão, Lucineia Rodrigues) e o guest posing do Ramon Dino.

A lista completa dos Pro Cards e os overall de Wellness, Bikini e Men's Physique estão só no GE: ficam no link, não no texto. Terra e Tribuna do Sertão republicam o Esporte News Mundo e não contam como fonte separada. O print do Montinho (visão geral por IA e GE) serviu de pista, não de fonte. updatedAt 2026-10-19.
`mr-olympia-brasil-2026`: corrigido o "campeonato só amador" (teve divisão profissional em 212, Bikini e Classic) e incluídos os vencedores na seção de resultado. updatedAt 2026-10-19.
metaDescription do resultado ainda diz "atualizada assim que saírem". A troca depende de aprovação (ATUAL/PROPOSTA/MOTIVO).
- 19/10 (aprovado pelo Montinho): metaDescription de `resultado-mr-olympia-brasil-2026` ATUAL "…Página atualizada com os campeões assim que saírem." → "Resultado do Mr. Olympia Brasil 2026: Vitor Porto (212), Nívea Campos (Bikini) e Livinho (Classic Physique) campeões. Pódios e os 24 Pro Cards." Motivo: o resultado saiu, e o snippet já responde quem ganhou. Sem updatedAt (só descrição).

## 2026-10-20 — Artigo novo: quantos exercícios por músculo

`quantos-exercicios-por-musculo`. Canibalização conferida com hífen e acento normalizados: os temas próximos são `quantas-series-para-hipertrofia` e `volume-de-treino-ideal`, que falam de séries; este parte delas e chega ao número de exercícios.
- Prints do Montinho (20/10). Autocompletar: por dia, por semana, é o ideal, para hipertrofia, devo fazer, no full body, na academia, diferentes. PAA: 3 ou 4 séries, 1 kg de músculo em 1 mês, quantidade para cada músculo, 4x10 ou 3x12. A visão geral por IA cita Growth Blog (3–4 exercícios para músculos grandes, 2–3 para pequenos). Na SERP aparece vídeo do Laércio Refundini.
- H2 e FAQ saíram dessas intenções. Os números vêm de Schoenfeld 2017 (dose-resposta), Kassiano 2022 (variação planejada), Fonseca 2014 (só agachamento), Maeo 2023 (tríceps acima da cabeça) e Baz-Valle 2019 (troca a cada sessão), todos conferidos no PubMed. A faixa "1 a 3 por treino" é a aritmética do artigo, não número de estudo.
- Ferramenta: o leitor sai com uma conta na cabeça. O embed da Calculadora de Volume está no teto de 8, então entra a variante de link (`ARTIGOS_COM_LINK_VOLUME`).
- Fora, como pauta: "é possível ganhar 1 kg de músculo em 1 mês" (cabe no simulador de ganho de massa). O PDF ou imagem de "exercícios por músculo" já estava anotado como pauta de isca.

## 2026-10-20 — Artigo novo: treino de abdômen rápido

`treino-de-abdomen-rapido`, aprovado pelo Montinho como artigo próprio, e não como seção do `treino-de-abdomen-em-casa`. A maior parte das buscas é de academia (na academia, na polia, com halteres), e o artigo de casa não responde a isso.
- Prints (20/10). Autocompletar: feminino, na academia, com halteres, para iniciantes, na polia, em casa. PAA: 4 melhores treinos, 3 exercícios, como pegar abdômen rapidamente, o que 1 minuto de prancha faz. A visão geral por IA cita Tua Saúde (5 a 10 min, circuito 40/20). Na SERP: TotalPass, GE e Hipertrofia.org.
- O artigo linka em-casa, prancha, quantos abdominais, gordura abdominal, diástase e a calculadora de déficit. Gordura localizada: Vispute 2011, conferido no PubMed.
- Ferramenta: ARTIGOS_SEM_FERRAMENTA, porque o leitor sai com o treino e não com uma conta. Recebe o cartão do mapa muscular (/exercicios/abdomen).

## 2026-10-20 — Artigo novo: treinar perna 2 ou 3 vezes por semana

`treinar-perna-2-ou-3-vezes-por-semana`. Canibalização: `treino-de-perna-completo`, `como-ganhar-perna-mais-rapido`, `frequencia-de-treino` e `treinar-o-mesmo-musculo-duas-vezes-por-semana` respondem "quantas vezes treinar perna" só numa FAQ. No Search Console (90 dias), as buscas de frequência de perna ficaram espalhadas em 4 páginas, com 1 impressão cada e posição de 15 a 55: nenhuma é dona da intenção. A página nova assume esse papel.
- Prints (20/10). Autocompletar: feminino, é normal, é bom, dá resultado, hipertrofia, homem, é suficiente. PAA: quantas vezes treinar perna, 2 vezes dá resultado, o que acontece com 3 vezes, quem treina 3x tem resultado. A visão geral por IA diz que 2x é "a opção mais eficiente" e fala em 48–72 h; esse número não entrou, porque não tem fonte. Na SERP: vídeo do Felipe Cwol e Reddit r/Gimnasio.
- Fontes, conferidas no PubMed: Schoenfeld 2016 (2x é melhor que 1x; 3x contra 2x ficou em aberto) e Schoenfeld, Grgic e Krieger 2019 (com o mesmo volume, sem diferença, inclusive em membros inferiores).
- Ferramenta: link para a Calculadora de Volume (`ARTIGOS_COM_LINK_VOLUME`).

## 2026-10-20 — ramon-dino-peso-altura (prints)

GSC 28 dias: 9.285 impressões, 6 cliques, posição 14. "ramon dino altura" e variações somam cerca de 3 mil impressões; "peso", cerca de 1 mil.
- Prints (20/10). Autocompletar: altura e peso, cm, idade, real, antes e depois, fisiculturista altura. PAA: altura e peso, altura de Cbum e Ramon Dino, salário, quem é o fisiculturista de 1,73 m. Outras pessoas pesquisaram: Cbum altura, idade, natural, antes e depois, 16 anos, off season, Cbum, fortuna, começou a treinar com quantos anos. A visão geral por IA usa Wikipédia e GE (1,81 m, 102–103 kg, 9/2/1995). Na SERP: GE "Ramon Dino: altura, idade, peso e história".
- Entraram: H2 de altura (181 cm), idade e início aos 14 anos (CNN Brasil e Terra), tabela de altura Ramon x Cbum (1,85 m, CNN Brasil e Hipertrofia.org) e 5 FAQs. updatedAt 2026-10-20.
- Fora: peso fora de temporada em número (Wikipédia 118 kg x CNN 122 kg, sem número oficial), salário e fortuna (sem fonte), "natural" (afirmação que não dá para verificar), "antes e depois" (as fotos são de terceiros) e "1,73 m" (outro atleta).
- Título e descrição: proposta ATUAL/PROPOSTA/MOTIVO enviada; o Montinho decidiu manter como está (20/10). Não repropor.

## 2026-10-21 — Monte seu Cardápio: excluir não mexe no resto do dia, e a página para de pular

Pedido do Montinho, a partir de um print do celular.
- Excluir agora só tira o item. Antes reequilibrava o dia inteiro: no teste, tirar o arroz do almoço aumentou o pão do café e deixou o jantar com meio filé e 400 g de arroz. Vale a mesma regra do +/−, das gramas e do adicionar: nada muda numa refeição que a pessoa não tocou, e o quadro de mudança mostra o efeito. Teste atualizado em `scripts/cardapio-test.ts`.
- Rolagem: o quadro de mudança sai de uma refeição e aparece em outra, e o aviso de meta aparece ou some no topo. No celular isso subia a página uns 350 px e o botão tocado saía de baixo do dedo. Agora a refeição mexida fica parada na tela (`seguraTela` + `useLayoutEffect`). Conferido no Chromium em 390 px: +, −, gramas, trocar, adicionar e excluir, com o título da refeição na mesma posição antes e depois.
- Auditoria refeita: 1.152 cardápios com soma das partes = total (0 divergências). Na tela, depois de +, gramas digitadas, excluir e adicionar, em 3 casos (onívoro 2.000/4, onívoro 2.800/5, vegetariano 1.800/3), cada refeição e os 4 totais do dia batem com a conta grama × tabela (diferença ≤ 1). O print do Montinho (150 g de frango, 50 g de arroz e 100 g de legumes) dá 337,5 kcal e 50,4 g de proteína, e a tela mostra 338 e 50.

## 2026-10-21 — Três artigos locais, antes dos prints (pedido do Montinho)

Escritos a partir do Search Console (90 dias), sem o export do Answer the Public nem os prints. O Montinho pediu para criar agora e ajustar título, H2 e FAQ quando mandar a pesquisa.
- `bluefit-tambore`: ~101 impressões ("bluefit tambore" e variações), posição ~11, caindo em `bluefit-barueri`. É outra unidade (Av. Tucunaré, 1498), no mesmo padrão de `bluefit-alphaville` e `bluefit-barueri`. Fontes: site oficial da Bluefit (endereço e estrutura) e Wellhub (horário, plano Silver e estrutura), consultados em 21/10. Recebe link de `bluefit-barueri` e de `academias-em-tambore`.
- `academia-de-condominio-quais-aparelhos-comprar`: ~44 impressões ("academia para condomínio", "máquinas/aparelhos/equipamentos para academia de condomínio"), posições 34 a 71, caindo em `academia-em-condominio-como-aproveitar`, que fala com o morador. A nova fala com o síndico. Sem número ou preço de aparelho sem fonte. Recebe link de `academia-em-condominio-como-aproveitar`.
- `hyrox-alphaville-onde-treinar`: ~20 impressões ("hyrox alphaville", "hyrox perto de mim"), caindo em `hyrox-sao-paulo-2026` e `obox-training-club-santana-de-parnaiba`. OBOX citado com duas fontes: Wellhub (Hyrox nas aulas, endereço e plano Gold) e Instagram da academia. O texto manda conferir o credenciamento no buscador oficial de Training Clubs. Recebe link de `hyrox-o-que-e`.
- Os três ficam em `ARTIGOS_SEM_FERRAMENTA`, cada um com o motivo. O índice de região (`lib/regiao.ts`) é uma lista fechada de 77 órfãos e não recebeu os novos.

## 2026-10-21 — Prints de Bluefit Tamboré e academia para condomínio

- `bluefit-tambore` (prints: autocompletar, visão geral por IA, outras pesquisas). Autocompletar: alphaville, horário, telefone, fotos, horário de funcionamento, barueri sp, academia fotos. Outras pesquisas: telefone, Alphaville, Barueri, fotos, Bethaville, Osasco. A visão geral por IA já cita este artigo.
  - Entraram: H2 de horário, telefone e WhatsApp, "fica em Alphaville?" (o site oficial diz Tamboré; o Wellhub diz Alphaville, Barueri), fotos e feriado. Também as 4 unidades de Osasco (site oficial) e 5 FAQs. updatedAt 2026-10-21.
  - Telefone: o site oficial não publica número fixo, só o botão de WhatsApp. O artigo diz isso e não inventa número.
  - Atenção: no site oficial, a página da unidade mostrou "Avise-me na inauguração" no carregamento sem JavaScript. O Wellhub lista a unidade com horário. Pedir ao Montinho, que mora na região, para confirmar se está aberta.
- `academia-de-condominio-quais-aparelhos-comprar` (prints: autocompletar, PAA, outras pesquisas, visão geral por IA e SERP). Autocompletar: container, completa, kit, mini, alugada/aluguel, aparelhos (barueri, olx, preço). PAA: quanto custa, regras de uso, que empresa monta, tamanho ideal, como montar. Outras pesquisas: precisa de professor, kit completa, franquia, aluguel/locação, container, projeto pdf, equipamentos.
  - Entraram: H2 de passo a passo, tamanho ideal, quanto custa (os fatores, sem número), comprar, alugar ou contêiner, assembleia, regras de uso, precisa de professor e academia ao ar livre. Mais 9 FAQs. updatedAt 2026-10-21.
  - Fora: "R$ 44.000" e "30 a 40 m²" (visão geral por IA e um site de fornecedor, uma fonte só), legislação RJ (fora da região), franquia (é intenção de negócio), "projeto pdf".

## 2026-10-21 — Prints de Hyrox Alphaville

`hyrox-alphaville-onde-treinar`. Autocompletar: valor, abc, são paulo, perto de mim, academia, academy. Outras pesquisas: crossfit barueri, hyrox são paulo. Na SERP: Crosslift Blacksheep (cross training, com unidade em Alphaville) e um pacote local com CTs de Barueri. A visão geral por IA diz que não há centro oficial Hyrox em Alphaville e cita boxes de CrossFit.
- Entraram: H2 "Hyrox perto de mim: outras opções" (Crosslift Blacksheep, pelo site da rede e pelo Wellhub, sem afirmar que tem aula de Hyrox), "quanto custa" (o treino e a prova separados) e "Hyrox Academy, Training Club e Performance Coach" (Academy pelo site oficial hyrox365.com/academy). Mais 3 FAQs. updatedAt 2026-10-21.
- Fora: "Alpha Fitness" e "CrossFit Alphaville" (só aparecem na visão geral por IA), os CTs do pacote local (sem fonte de que treinam Hyrox) e o ABC (outra região).

## 2026-10-21 — academia-gavioes-alphaville (prints)

GSC 90 dias: ~477 impressões nas variações de "gaviões alphaville", posição ~12, 0 cliques. ~41 delas são de "gaviões barueri" e caem nesta página.
- Prints (21/10). Autocompletar: mensalidade, aceita gympass, preço, aceita totalpass, wellhub, gympass, totalpass. PAA: quanto custa a mensalidade, qual plano aceita, qual a diária, qual a academia mais cara de Alphaville. Outras pesquisas: aceita gympass, aceita totalpass, preço, valor mensalidade, 24h alphaville, unidades. Na SERP: Instagram da unidade (19,4 mil seguidores) e a página da TotalPass.
- Entraram: H2 de endereço e horário 24h (Wellhub e TotalPass, 00:00–23:59), Wellhub e TotalPass (Silver+ no Wellhub; TP3 citado no blog da TotalPass, sem data), mensalidade e diária (a academia não publica, e os valores de terceiros divergem: o texto diz isso e não dá número), modalidades (listagens dos dois apps) e "Gaviões em Barueri e outras unidades". FAQs de diária, plano do Wellhub e academia mais cara; FAQs de convênio e mensalidade atualizadas. updatedAt 2026-10-21.
- O site oficial (academiagavioes.com.br) não abriu deste ambiente (bloqueio do proxy). Não foi contornado. "Desde 1974" e "primeira academia 24h do Brasil" estão atribuídos ao Instagram da unidade.
- Fora: diária de R$ 50 e mensalidade de R$ 159/169 (TikTok e sites de terceiros, que divergem entre si).
- Título e descrição: proposta ATUAL/PROPOSTA/MOTIVO enviada ao Montinho; não mudou ainda.

## Índice: páginas locais que já têm pesquisa de busca (conferido em 21/10/2026)

Antes de pedir print ao Montinho, confira aqui **e** no histórico do git. Parte da rodada de 30/09 só ficou registrada nos PRs, não neste arquivo.
- Answer the Public (08–09/10, seções acima): personal trainer Alphaville, Barueri, Tamboré, Santana de Parnaíba, Aldeia da Serra e Granja Viana; personal a domicílio (5 páginas); personal em condomínio (3); quanto custa personal (5 páginas locais); academia-gavioes-alphaville; bluefit-barueri; fabrica-premium-alphaville; academias-perto-de-alphaville; 10-melhores-academias-de-alphaville.
- Prints de 30/09 (só nos PRs): smart-fit-alphaville (#561, Google Maps), ironberg-alphaville (#562), academia-com-piscina-alphaville-barueri (#563), bodytech-alphaville (#564), academias-perto-de-santana-de-parnaiba (#565), personal-trainer-granja-viana (#566), bluefit-alphaville (#567), skyfit-alphaville (#568), academia-perto-do-centro-comercial-alphaville e bluefit-barueri (#569), academia-com-natacao-alphaville (#570), academias-de-jiu-jitsu-em-barueri (#560), melhores-academias-de-barueri (#554), 10-melhores (#555), academias-em-santana-de-parnaiba (#556); academias-em-alphaville e academias-em-barueri (PAA, 30/09).
- Prints de 21/10: bluefit-tambore, academia-de-condominio-quais-aparelhos-comprar, hyrox-alphaville-onde-treinar, academia-gavioes-alphaville.
- Só título mudou, SEM pesquisa (29/09): academia-24-horas-barueri, smart-fit-barueri, quanto-custa-academia-em-barueri (bluefit-alphaville e skyfit-alphaville ganharam prints depois).
- Sem pesquisa, por impressões no GSC (90 dias até 21/10): academia-24-horas-barueri 232; crossfit-barueri 221; academia-24-horas-santana-de-parnaiba 205; smart-fit-barueri 116; academias-perto-de-barueri 104; quanto-custa-academia-em-barueri 103; melhores-academias-de-santana-de-parnaiba 102; voi-fit-alphaville 96; melhores-academias-aldeia-da-serra 89.

## 2026-10-21 — Gaviões Alphaville: título e descrição (aprovados pelo Montinho)

- metaTitle: "Gaviões 24h Alphaville: Endereço, Horário e Vale a Pena?" (aprovado em 08/10) → "Gaviões Alphaville: Mensalidade, Gympass, TotalPass e 24h".
- metaDescription: "Academia Gaviões em Alphaville: para quem é indicada a rede de musculação forte em SP, prós e contras honestos e como aproveitar. Confira a análise." → "Gaviões Alphaville (Av. Juruá, 253) é 24h e aceita Wellhub e TotalPass. Veja qual plano entra, como saber a mensalidade e a diária e para quem vale a pena."
- Linha de base (GSC, página, 90 dias até 21/10): 793 impressões, 0 cliques, posição 11,5. Medir em 18/11 (28 dias).
- Regra nova no AGENTS.md: "Título e descrição: confirmar e deixar uma pergunta aberta".

## 2026-10-21 — Bluefit Tamboré e academia para condomínio: título e descrição (aprovados pelo Montinho)

Seguindo a regra nova do AGENTS.md (confirmar e deixar uma pergunta aberta).
- bluefit-tambore: "Bluefit Tamboré: Endereço, Horário e Vale a Pena?" → "Bluefit Tamboré: Endereço, Horário, Telefone e Fotos". Descrição nova: "Bluefit Tamboré fica na Av. Tucunaré, 1498, abre às 5h e aceita Wellhub. Veja o horário de fim de semana, o contato da unidade e como ela se compara às outras."
- academia-de-condominio-quais-aparelhos-comprar: "Academia de Condomínio: Quais Aparelhos e Como Montar" → "Academia para Condomínio: Aparelhos, Custo e Como Montar". Descrição nova: "Academia para condomínio: o que comprar primeiro, quanto espaço precisa e o que pesa no custo. Veja comprar × alugar × contêiner, regras de uso e erros comuns."
- Linha de base: páginas publicadas em 21/10, sem histórico próprio. Referência: as buscas que caíam em outras páginas (Bluefit Tamboré ~101 impressões, posição ~11; condomínio ~44, posições 34 a 71, em 90 dias). Medir em 18/11.

## 2026-10-21 — academia-24-horas-barueri (prints)

GSC 90 dias até 21/10: 232 impressões, 6 cliques, posição 7,5. Primeira pesquisa desta página (em 29/09 só o título tinha mudado).
- Prints (21/10). Autocompletar: centro, preço, perto de mim, preço mensalidade, sp, "academia 24 barueri", "academia 24h barueri sp". Outras pesquisas: 24 Wellness, alphaville telefone, alameda grajaú, alphaville preço, health club (mensalidade, Parque das Árvores), perto de mim, Carapicuíba e bairros de SP. A visão geral por IA cita Smart Fit Barueri Centro (diz 24h de seg a sex), Smart Fit Parque Shopping Barueri, Gaviões 24h Alphaville e "Academia 24h Premium Barueri (A 24 Health Club)". Na SERP: este artigo, com o título antigo "Onde Treinar".
- Conferido na fonte: as duas Smart Fit de Barueri NÃO são 24h (site oficial: 5h–0h seg a sex, 8h–17h sáb, 8h–14h dom/feriado), e a visão geral por IA erra nisso. "24 Health Club" (Alameda Grajaú, 525) é 5h–23h na TotalPass. 24h de verdade: Gaviões (Wellhub e TotalPass), Ironberg e Arena 18 (verificação do Montinho em lib/academias/base.ts).
- Entraram: H2 "Quais academias são 24 horas" (tabela), "A Smart Fit Barueri é 24 horas?" (as duas unidades, com endereço e horário oficiais), "24 Health Club / 24 Wellness é 24 horas?", "preço e mensalidade" (preços oficiais da Smart Fit, com data) e "no Centro de Barueri". +5 FAQs; a FAQ "Tem academia 24 horas em Barueri?" foi reescrita com os nomes. updatedAt 2026-10-21.
- Correção: o H1 estava "Quais Redes Abrem de Madrugada de Madrugada" (palavras repetidas). Virou "Quais Abrem de Madrugada".
- Fora: Carapicuíba e bairros de São Paulo (outras cidades), telefone da 24 Health Club (só em diretórios), endereço da Arena 18 (sem fonte publicada no site).
- Título e descrição: o Montinho decidiu manter os atuais ("Academia 24 Horas em Barueri: Onde Treinar") em 21/10. Não repropor. Endereço da Arena 18: o Montinho vai confirmar.
- 21/10, depois: print do Montinho do perfil da Arena 18 no Google mostra R. Mario Quintana, 144, Melville Empresarial II, Barueri, e "Fecha 23:00". Isso conflita com `vinteQuatroHoras: true` e `regiao: centro-industrial-empresarial` em lib/academias/base.ts (verificação de 26/08) e com textos que dizem "Arena 18 funciona 24 horas" (academias-em-alphaville, 10-melhores e outros). A Arena 18 saiu da lista de 24h de academia-24-horas-barueri. O resto do site aguarda a confirmação do Montinho.

## 2026-10-21 — Arena 18: endereço e horário corrigidos no site inteiro

O Montinho confirmou: a Arena 18 fecha às 23h (não é 24 horas) e fica na R. Mario Quintana, 144, Melville Empresarial II, Barueri (CEP 06485-350). Fonte: print do perfil da Arena 18 no Google + confirmação dele.
- Ritmo: uma correção mecânica do mesmo fato em vários lugares; foi num PR só, para o site não ficar com duas versões.
- Saiu de "academia 24 horas" em academias-em-alphaville, academias-perto-de-alphaville, 10-melhores-academias-de-alphaville e academia-24-horas-barueri (nos dois primeiros, a Gaviões 24h entrou no lugar). Saiu das listas de "Alphaville Industrial", com a menção ao Melville Empresarial II.
- arena-18-alphaville: endereço e horário no topo e no FAQ (+ "Onde fica a Arena 18?"); updatedAt 2026-10-21. 10-melhores: endereço na seção da Arena 18. /personal-trainer-alphaville: endereço na lista de locais.
- lib/academias/base.ts: vinteQuatroHoras false, fechaDiaUtil 23 e região "Barueri (fora de Alphaville)". O teste A de scripts/academias-test.ts deixou de exigir 3 resultados, porque eles dependiam da Arena 18 ser 24h, e passou a conferir que academia sem o dado continua na lista.
- updatedAt não mudou nos guias (correção de um dado numa lista).

## 2026-10-22 — Vídeo do Montinho FitChef nas páginas dele

Pedido do Montinho: "Colocar vídeo do Montinho FitChef nas páginas referentes sobre ele". Short publicado por ele: youtube.com/shorts/FjvYaKx05x0.
- /ferramentas/monte-seu-cardapio: seção "Como usar, em vídeo" no fim da página, atalho "Ver como usar (vídeo de 53 s)" no topo, play medido (slug monte-seu-cardapio). Mesmo padrão da Whey e do Déficit.
- /videos/monte-seu-cardapio-em-3-passos: página nova do vídeo em lib/videos.ts, com resumo, exemplo do vídeo (1.800 kcal, 72 kg, 4 refeições → 1.797 kcal e 121 g de proteína) e ressalva educativa.
- Fim dos 8 artigos que embutem a ferramenta (ARTIGOS_COM_CALCULADORA_CARDAPIO): componente VideoFitChef, depois do texto, como o VideoRecomecar. No fim, e não colado na ferramenta do meio, pela regra de vídeo no último terço.
- Ritmo: mudança de componente, um PR só. updatedAt não mudou (componente renderizado em lote).
- publicadoEm ficou vazio: o proxy da sessão bloqueia o YouTube e a data não pôde ser conferida. Sem a data, a página do vídeo sai sem VideoObject no schema; preencher quando conferida.

## 2026-10-22 — Regra do vídeo do FitChef nos artigos

Regra do Montinho: "Só coloca o vídeo [do FitChef] se não tiver nenhum vídeo ainda lá. Se já tiver algum meu, não coloca. Se tiver algum vídeo que não é meu, aí pode substituir."
- Trocados no próprio texto, no mesmo lugar (último terço): como-definir-corpo-ate-o-verao, cardapio-semanal-emagrecer-com-musculo, cardapio-semanal-ganho-de-massa-muscular, cardapio-para-hipertrofia, marmita-fitness-como-montar e lista-de-compras-fitness-semanal. Todos tinham vídeo do Leandro Twin. Na marmita saiu também a frase que apresentava a aula dele.
- Mantido: quantas-refeicoes-por-dia tem Short do próprio Montinho (duração de treino), então não recebe o FitChef.
- Sem vídeo: o-que-comer-antes-do-treino recebe o FitChef no fim (VideoFitChef). O componente agora só entra quando o artigo não tem vídeo nenhum.
- publicadoEm do vídeo: 2026-10-22, conferido no print do YouTube Studio enviado pelo Montinho. Com a data, a página /videos e os 6 artigos ganham VideoObject.
- updatedAt não mudou: troca de vídeo de apoio, sem mudar o que o artigo ensina.

## 2026-10-22 — Vídeo do app nas páginas de consultoria e de atendimento

O Montinho decidiu usar a versão completa do vídeo do app (2 min 13 s), sem corte. Short: youtube.com/shorts/DPAQDPVffCg, publicado em 22/10/2026 (print do Montinho, "2 min atrás").
- Componente VideoApp, como subtítulo (h3) dentro da seção que explica o acompanhamento, com figure + figcaption "Telas reais do app, com dados de demonstração" e play medido por página (app-<página>).
- Online: /consultoria-online ("O que acontece depois que o treino chega", antes do botão, sem link para fora) e /consultoria (modalidades).
- Presencial ("Nos dias em que eu não estou com você"): /personal-trainer, Alphaville, Barueri, Santana de Parnaíba, Tamboré, Feminino Tamboré e a LP /lp/personal-alphaville (sem link para fora).
- /videos/app-do-montinho: página nova com a narração resumida e VideoObject.
- Fora por enquanto: artigos locais do blog (já têm o vídeo "recomeçar rápido") e guias de academia.
- Medir em 28 dias: plays por página e taxa de clique no WhatsApp da /consultoria-online.

## 2026-10-22 — Vídeo da Calculadora de TMB e TDEE nas páginas dela

Pedido do Montinho: "Adicionar nas páginas referentes. Segue mesmo padrão que estamos fazendo". Short: youtube.com/shorts/iGStCDRk0Zg, publicado em 22/10/2026 (print do Montinho, "20 s atrás").
- /ferramentas/calculadora-tmb-tdee: atalho "Ver como usar (vídeo de 1 min)" no topo e seção "Como usar, em vídeo" no fim, play medido (slug calculadora-tmb-tdee). A página não tinha vídeo.
- /videos/quantas-calorias-voce-gasta-por-dia: página nova em lib/videos.ts, com resumo e VideoObject.
- Artigos de ARTIGOS_COM_CALCULADORA_TDEE, pela regra do vídeo de 22/10:
  - trocados no mesmo lugar (último terço), todos com vídeo do Leandro Twin: como-ganhar-massa-muscular, como-calcular-tmb-tdee-calorias, quantas-calorias-eu-gasto-por-dia, como-acelerar-o-metabolismo e neat-gasto-calorico-diario. A frase que apresentava a aula dele saiu junto;
  - mantido: metabolismo-lento-existe tem Short do próprio Montinho;
  - sem vídeo: caminhada-japonesa recebe o bloco VideoTdee no fim.
- updatedAt não mudou: troca de vídeo de apoio, sem mudar o que o artigo ensina.
- Medir em 28 dias: plays por página e uso da calculadora vindo dos artigos.

## 2026-10-22 — Vídeo do app nos artigos "funciona?" e "vale a pena?"

Pedido do Montinho: "colocar o vídeo de lançamento do app no artigo que pergunta se app funciona. Coloca em outros artigos sobre se consultoria funciona ou algo do tipo". Short: youtube.com/shorts/DPAQDPVffCg.
- app-de-treino-funciona: tinha o Short "Raiva e sangue no olho" (do Montinho). Trocado pelo vídeo do app a pedido dele, por ser o tema do artigo; o outro continua em lib/videos.ts e nos demais artigos.
- Trocados no mesmo lugar (último terço), todos com vídeo do Leandro Twin: personal-trainer-online-como-funciona, consultoria-online-musculacao, quanto-custa-consultoria-online-de-treino, personal-trainer-vale-a-pena e vale-a-pena-contratar-personal-trainer. A frase de apresentação foi reescrita para o app.
- /videos/app-do-montinho: links para os artigos "App de treino funciona?" e "Consultoria online de musculação".
- updatedAt não mudou: troca de vídeo de apoio.

## 2026-10-22 — Vídeo do app em todo o SEO local e onde se fala de consultoria online

Pedido do Montinho: "o vídeo de lançamento do aplicativo [deve estar] na página do Tamboré e todas de SEO local. Em todas as outras que falam de consultoria online também."
- Ritmo: é o mesmo vídeo entrando em vários lugares, sem julgamento editorial por item além da frase de chamada. Uma mudança, um PR.
- Páginas em app/ (componente VideoApp, h3 no fim da seção que explica o atendimento): as 16 páginas de Tamboré que faltavam (academia-com-personal-trainer, melhor-personal-trainer, personal-em, a-domicilio, condominio, em-tambore, online, para-emagrecer, para-hipertrofia, para-idosos, para-iniciantes, para-reabilitacao, tambore-barueri, professor-de-musculacao, quanto-custa, treinador-particular). Variante "online" só na de personal online.
- Home (seção Como funciona), /faq (depois das perguntas, que incluem "A consultoria online funciona tão bem quanto o presencial?") e /onde-atendo (em "Não achou a sua região?", que explica a consultoria online): variante "online".
- Blog, vídeo de terceiro trocado no mesmo lugar pelo do app: personal-trainer em Carapicuíba, Itapevi, Jandira, Jundiaí, Osasco, Sorocaba, Vargem Grande Paulista, Pirapora do Bom Jesus, Perdizes, Pinheiros e Higienópolis; personal-trainer-ia-vs-personal-real; smart-fit-vs-bluefit, smart-fit-vs-bodytech, vale-a-pena-bluefit e vale-a-pena-smart-fit (chamada pela consultoria online, sem dizer que o Montinho atende na academia).
- Blog sem vídeo nenhum: personal-trainer-ou-aula-coletiva e quanto-custa-personal-trainer-aldeia-da-serra recebem o bloco no fim (ARTIGOS_COM_VIDEO_APP_FIM).
- Ficaram como estão, pela regra do Montinho de 22/10 ("se já tiver algum vídeo meu, não coloca"): os 140 artigos locais que já têm vídeo dele, inclusive o "recomeçar" no fim.
- Fora: páginas que só citam a consultoria num link (ferramentas, contato, diagnóstico, guia de academia ideal).
- updatedAt não mudou: vídeo de apoio e componente.

## 2026-10-22 — Vídeo do app também nos artigos locais que já têm vídeo do Montinho

Pedido do Montinho: "Nos que aparece já meu vídeo, não precisa excluir, só encaixe de maneira semântica onde fala de consultoria online. Ou de aplicativo, coisa do tipo."
- Critério: o vídeo do app entra logo depois do último parágrafo do último terço (antes de "Leia também"/"Referências", regra de scripts/videos-test.ts) que fala de consultoria online, treino à distância ou do acompanhamento do Montinho. Quando esse parágrafo fica um pouco antes dos 2/3, o vídeo desce para o fim do mesmo trecho, sem atravessar subtítulo, lista ou outro vídeo. Nunca a menos de ~600 caracteres do vídeo que já existe.
- Chamada conforme o trecho: consultoria ("Na consultoria online, o acompanhamento acontece pelo app"), guia de academia ("…funciona em qualquer academia", sem dizer que ele atende lá) ou acompanhamento ("Esse acompanhamento continua entre uma sessão e outra, pelo app").
- Entraram 30: personal-trainer-alphaville-residencial-2, personal-trainer-alphaville-residencial-3, personal-trainer-alphaville-residencial-4, personal-trainer-alphaville-residencial-6, personal-trainer-alphaville-residencial-12, personal-trainer-aldeia-da-serra, quanto-custa-personal-trainer-alphaville, academias-em-alphaville, academia-perto-do-shopping-tambore, ironberg-alphaville, bodytech-alphaville, bio-ritmo-alphaville, academia-gavioes-alphaville, smart-fit-barueri, bluefit-barueri, panobianco-barueri, academia-gavioes-barueri, academia-24-horas-alphaville, academia-com-natacao-alphaville, academias-menos-lotadas-alphaville, quanto-custa-personal-trainer-barueri, quanto-custa-personal-trainer-santana-de-parnaiba, personal-trainer-a-domicilio-barueri, personal-trainer-feminino-alphaville, academias-em-aldeia-da-serra, melhores-academias-aldeia-da-serra, personal-trainer-a-domicilio-aldeia-da-serra, academia-24-horas-santana-de-parnaiba, personal-trainer-feminino-santana-de-parnaiba, personal-trainer-a-domicilio-santana-de-parnaiba.
- Ficaram sem: 105 artigos em que o último terço não fala de consultoria online, app ou acompanhamento. Parágrafo que só lista condomínios atendidos não conta.
- O vídeo do Montinho que já estava em cada artigo continua.
- updatedAt não mudou.

## Títulos e descrições — muay thai e CrossFit (27/10/2026)

Aprovado pelo Montinho em 27/10, depois dos prints e do export do Answer the Public.
Páginas publicadas em 24/10, sem histórico no Search Console: a linha de base é zero
e a medição de 28 dias (24/11) olha impressões, cliques e as consultas que entraram.

- `blog/beneficios-do-muay-thai` — metaTitle: "Benefícios do Muay Thai: Fôlego, Força, Agilidade e Mente" →
  "Benefícios do Muay Thai para o Corpo, a Mente e a Mulher". Motivo: "para mulher", "para o corpo" e
  "para a mente" lideram o autocompletar e o export; "fôlego" e "agilidade" não aparecem.
- `blog/crossfit-da-massa-muscular` — metaTitle: "CrossFit Dá Massa Muscular? Quanto e Como Ganhar Mais" →
  "CrossFit Dá Massa Muscular? Quanto Ganha e Depois dos 50". Motivo: "depois dos 50" e "depois dos 50
  anos" são as duas primeiras sugestões do autocompletar.
- Descrições reescritas nos dois (confirmam a resposta e deixam a dúvida aberta).

**Medição de 28 dias (27/10 a 23/11, Search Console pela Supermetrics, conferida em 24/11):**
- `beneficios-do-muay-thai`: 170 impressões, 0 clique, posição média 27,0. "Corpo feminino" entrou: "muay thai define o corpo feminino" 39 impr., pos. 9,0 (a maior consulta da página); "benefícios do muay thai feminino" 5 impr., pos. 65; "no corpo feminino" 1 impr., pos. 6. As buscas genéricas ("benefícios do muay thai") seguem na posição 57 a 69.
- `crossfit-da-massa-muscular`: 554 impressões, 3 cliques, CTR 0,54%, posição 6,9. "Depois dos 50" não apareceu em nenhuma consulta. As principais: "crossfit ganha massa muscular" 37 impr., pos. 7,3; "crossfit cria massa muscular" 7; "quanto tempo de crossfit para definir o corpo" 7, pos. 10.
- Auditoria: soma das páginas = consulta agregada por página (170 e 554); as consultas listadas somam menos que as impressões por causa dos termos ocultos do Search Console; linha de base zero (páginas de 24/10), então não há "antes" para comparar o clique, só o volume que entrou.
- Conclusão: voltar ao título antigo não faz sentido nos dois (os termos antigos, "fôlego/agilidade" e "como ganhar mais", não aparecem nas buscas). Proposta de ajuste enviada ao Montinho, aguardando aprovação.

## 2026-10-27 — Artigo novo: Six Alphaville

- Pesquisa: prints do autocompletar ("six alphaville academia", "fotos", "mensalidade", "six barueri"), PAA (mensalidade, onde fica, academia mais cara de Alphaville, dono), "Outras pessoas pesquisaram" (endereço, fotos, valor da mensalidade, Six Itaim, Six Vila Nova) e export do Answer the Public (Google, Bing, PAA e modelos de IA).
- Os prompts dos modelos de IA tratam de imóveis ("condomínio Six Alphaville"): fora. "six alphaville ltda", "fotos" (sem fotos próprias) e "Six Vila Nova" (sem fonte): fora.
- Fontes: Instagram oficial (endereço), VERO 06/08/2026 e Business (estrutura, 23º andar, outubro), fundador à VERO (mensalidade R$ 2.500–3.000, 1.800 m², R$ 20 mi, all inclusive — atribuídos), InfoMoney e Forbes 2025 (Itaim R$ 3,5 mil). Sem afirmar atendimento do Montinho na Six.
- Ferramenta: entra no registro do quiz "Treino para minha rotina" (`lib/rotina/local.ts`), como a Fábrica Premium; vídeo "recomeçar" (`lib/video/recomecar.ts`).
- Links: academias-em-alphaville, 10-melhores, academias-premium-alphaville (seção, linha na tabela, FAQ), academias-perto-de-alphaville, academias-mais-completas-alphaville, fabrica-premium-alphaville. A FAQ "academia mais cara de Alphaville" foi atualizada em três artigos (agora há um preço divulgado). `updatedAt` 27/10 nos artigos com FAQ ou seção nova.
- 28/10: capa aprovada pelo Montinho (`six-alphaville-capa.webp`). A Six entrou na base da Academia Ideal (`lib/academias/base.ts`: estacionamento, faixa premium e estilos com fonte; horário, Wellhub, TotalPass e personal externo como não confirmados) e no guia /academias-alphaville, no grupo premium.

## 2026-10-29 — Artigo novo: o que acontece se ficar 7 dias sem carboidrato

- `ficar-7-dias-sem-carboidrato`, pauta do PAA da pesquisa do ciclo de carboidratos (15/10). Escrito sem export nem print, a pedido do Montinho: H2 e FAQ são ajustados quando a pesquisa chegar.
- Canibalização (normalizando hífen e acento): nenhum artigo responde a semana sem carboidrato. `dieta-cetogenica-musculacao` (estratégia de longo prazo) e `treino-low-carb-musculacao` (treinar com pouco carboidrato) são vizinhos e recebem link.
- Fontes: Kreitzman 1992 (3 a 4 partes de água por parte de glicogênio), Paoli 2013 (3 a 4 dias, abaixo de ~50 g/dia), Bostock 2020 (gripe low carb, relatos de fórum, pico na 1ª semana), Wroble 2019 (4 dias abaixo de 50 g reduzem Wingate e yo-yo, 16 pessoas), DRI 2005 (RDA de 130 g, AMDR 45–65%). A tabela da balança é aritmética em cima de Kreitzman.
- Ferramenta: Calculadora de Macros (`ARTIGOS_COM_CALCULADORA_MACROS`, 8º do registro).
- A outra pauta aprovada no mesmo dia, "tempo médio na São Silvestre", foi descartada antes de escrever: o Previsor da São Silvestre já tem "Tempo Médio" no título e responde tempo médio, pace e tempo limite. A varredura anterior tinha olhado só os artigos, não as ferramentas.

## 2026-10-29 — Artigo novo: doces de Halloween fáceis e rápidos (ATP + prints)

- Export do Answer the Public de "doces de halloween" (2 arquivos de modelos de IA idênticos, contados uma vez; o único prompt é "doces populares para comprar no Brasil") + prints do autocompletar, da visão geral por IA e de "Outras pessoas pesquisaram".
- Volume: termo principal 2,4 mil/mês; "fáceis e rápidos" 1,3 mil; "comprar" e "saquinho" 260; "desenho", "festa" e "para festa" 210; "para fazer" 170; "simples" e "balde" 70; "ideias", "receitas", "importados" 40; "o que dar de doces" 20. "Calorias" e "sem açúcar" com zero: o Montinho decidiu um artigo só, com as calorias como seção, em vez de dois.
- Usado: título e H2 (fáceis e rápidos, para festa, para fazer, mais leves), receitas que a visão geral por IA lista (abóbora de brigadeiro, olhos de monstro, dedos de bruxa), "o que dar de doces", calorias dos comprados.
- Fora: compra, marcas (Fini, Rizzo, Docile, Pati Piva), desenho/colorir/png, jogos (Blox Fruits, Hay Day, Brookhaven), cidades, importados, frases.
- Números: Beliscômetro (TACO/USDA, porções estimadas) e lib/caminhada (3,8 METs, 70 kg). Receitas sem caloria por unidade.
- Ferramenta: Calculadora de Calorias na Caminhada como link (`ARTIGOS_COM_LINK_CAMINHADA`); Beliscômetro, Mata a Vontade e Simulador de Fim de Semana no texto.
- Prints de "doces fit" (autocompletar, PAA, "Outras pessoas pesquisaram", visão geral por IA), chegados no meio da escrita: banana, iogurte natural, sem açúcar, 3 ingredientes e whey entraram na seção leve (receita 8, lama de bruxa, a partir do brigadeiro de banana e cacau do Mata a Vontade). Pauta própria, sem relação com o Halloween: artigo "doces fit" (receitas, com banana, com whey, sem açúcar, "quais doces posso comer na dieta"); "para vender", iFood e Brasília ficam fora.

## 2026-10-29 — Artigos novos: doces fit e o que comer antes da São Silvestre

- `doces-fit`: prints do Google de "doces fit" (autocompletar, PAA, "Outras pessoas pesquisaram", visão geral por IA), sem export do ATP, a pedido do Montinho. Título com banana, whey e sem açúcar (autocompletar); FAQ com as três perguntas do PAA que cabem (o que comer de doce fit, quais doces posso comer na dieta, onde encontrar prontos) e as relacionadas (3 ingredientes, leite em pó, whey, sem açúcar). Fora: para vender, iFood, Brasília, "mais vendidos". Não canibaliza `vontade-de-doce` nem o Mata a Vontade. Rotulagem: Poder360 e Idec (RDC 429/2020). Ferramenta: `ARTIGOS_SEM_FERRAMENTA` (receitas), com Mata a Vontade, Beliscômetro e Calculadora de Whey no texto.
- `o-que-comer-antes-da-sao-silvestre`: pauta da varredura da São Silvestre. Prints do Google chegaram durante a escrita (autocompletar, visão geral por IA, PAA, Terra e UniCuritiba): entraram a janela de 2 a 4 h, a lista de alimentos do café, as perguntas "melhor alimento antes da corrida" e "como me preparar" e a dúvida dos 3 dias de carboidrato. Fora do autocompletar: santo, história, como chegar. Mesmas diretrizes do artigo de Hyrox (Thomas 2016, Kerksick 2017, Guest 2021) e horário de largada de 2026 já citado nos artigos da prova. Ferramenta: link do Previsor (`ARTIGOS_COM_LINK_PREVISOR_SS`). `primeira-sao-silvestre-dicas` ganhou o link na seção da véspera (sem mudar a data).
- Pesquisa pendente: export de "doces fit"; export de "o que comer antes da corrida".

## 2026-10-29 — Prints: 7 dias sem carboidrato e brasileiros no UFC Vegas 124

- `ficar-7-dias-sem-carboidrato`: a visão geral por IA de "o que acontece se ficar 7 dias sem carboidrato" já cita o artigo (montinhopersonal.com.br). Entraram: PAA "quantos dias o corpo aguenta sem carboidratos" e "é bom cortar por uma semana"; relacionadas "o que comer" (seção nova), "cortar carboidratos emagrece mais rápido / quantos quilos" (seção nova), "10/12/30 dias", "falta de carboidrato sintomas / causa sono". Fora: "causa depressão", "doenças causadas pela falta de carboidrato" (sem fonte aqui), "antes de dormir", "e açúcar". Publicado hoje, sem `updatedAt`.
- `brasileiros-ufc-vegas-124`: a visão geral por IA lista as mesmas lutas do hub (Bonfim x Brady, Virna x Suarez, Karine x Gabriella). +1 FAQ ("Quem é o Marretinha", das relacionadas); `updatedAt` 29/10. "Brasileiros vencedores / campeões" (autocompletar) fica para o artigo de resultado de 08/11. Fora: Vegas 123, UFC 336, UFC no Brasil 2026, "UFC hoje" (outras páginas).

## 2026-10-30 — Prints: treino de hyrox

- Prints do autocompletar, da visão geral por IA, do PAA e de "Outras pessoas pesquisaram" para "treino de hyrox". O artigo já cobria: o que é, 8 exercícios, WOD, iniciante, exemplo completo, na academia, em casa, perto de mim. +2 FAQs: "como montar um treino de Hyrox" e "qual o melhor treino para Hyrox"; `updatedAt` 30/10.
- Fora: "em São Paulo" e "em Campinas" (fora da área; os guias locais cobrem Alphaville, Barueri, Santana e Aldeia). A visão geral por IA descreve o formato como no artigo de estações (8 × 1 km + 8 estações).

## 2026-10-30 — Prints: estações do hyrox

- O artigo aparece na 1ª página, logo abaixo da HyCoach. Autocompletar: 8 estações, quais, ordem, oficial, como são, exercícios. PAA: quais são as estações, qual a sequência, categorias, 8 exercícios. Já cobria ordem, pesos por categoria e categorias. +2 FAQs: "qual é a sequência do Hyrox" e "as estações são sempre as mesmas"; `updatedAt` 30/10.
- A visão geral por IA diz "wall balls: 75 a 100 repetições, dependendo da categoria". O artigo mantém 100, como na página oficial do formato; o número menor não tem fonte oficial aqui. Fora: "prova completa" (vídeo), "Hyrox em SP" (artigo próprio), "wod oficial".

## 2026-10-30 — Export: doces fit

- Export do Answer the Public de "doces fit" (Google e Bing; Bing repete o Google). Termo principal 9,9 mil/mês; "receitas doces fit" 1,3 mil; "com leite em pó" 880 + 720 (as duas grafias); "para vender" 480; "panquecas doces fit" 390; "receitas" e "receita" 390; "sem açúcar" 320 + 90; "caseiro" e "para comprar" 170; "como fazer" 90; com morango e com whey 70; "rápido e fácil" 50; pasta de amendoim e cacau 40; com banana, no pote, simples, para fazer em casa 30.
- Entraram: seção "Doces fit com leite em pó" (brigadeiro sem fogo e beijinho), panqueca doce fit de banana, micro-ondas, air fryer e doce de pote; +3 FAQs. `updatedAt` 30/10.
- Fora: "para vender" e "receitas para vender" (intenção de negócio), cidades (Curitiba, BH, Brasília, SP, Porto Alegre…), marcas (Goodies, Oner, La Fit), iFood, delivery. Pauta: "doces fit para o Natal" (20/mês, sazonal de dezembro).
- Título aprovado pelo Montinho em 30/10:

| Página | ATUAL | NOVO | Motivo |
|---|---|---|---|
| /blog/doces-fit | Doces Fit: Receitas Fáceis com Banana, Whey e Sem Açúcar | Doces Fit: Receitas Fáceis com Leite em Pó e Sem Açúcar | "com leite em pó" ~1.600/mês e "sem açúcar" ~410 no export; banana (30) e whey (70) seguem no texto. Medir no GSC em 28 dias (página nova, sem linha de base). |


## 2026-11-01 — Prints: panetone engorda e o que comer à noite para não engordar

- `panetone-engorda` (novo): prints do autocompletar (muito, ou emagrece, sim ou não, Bauducco, de frutas, de chocolate), visão geral por IA e PAA. Calorias em faixa, de rótulos e bases que os reproduzem (a TACO oficial não tem panetone); os números da visão geral por IA não entraram. Pauta que saiu do PAA: "o que comer à noite".
- `o-que-comer-a-noite-para-nao-engordar` (novo): prints do autocompletar, visão geral por IA, PAA e duas listas de "Outras pessoas pesquisaram". Entraram: comer à noite engorda, janta, depois da janta (tabela de lanches com TACO), o que sacia, o que não comer para perder barriga, desinchar, cuscuz à noite, cardápio, comer e dormir engorda ou emagrece. Fora: "para engordar", "ceia para ganhar massa" (artigo próprio já existe) e "nutricionista".
- Canibalização: `jantar-leve-para-emagrecer` tinha "O Que Comer à Noite" no título e `carboidrato-a-noite-engorda` tinha as duas perguntas no FAQ, mas nenhum recebia impressão de "o que comer à noite" em 90 dias. O artigo novo fica com essa busca, e o do jantar troca de título (aprovado pelo Montinho em 01/11):

| Página | ATUAL | NOVO | Motivo |
|---|---|---|---|
| /blog/jantar-leve-para-emagrecer | Jantar Leve Para Emagrecer: O Que Comer à Noite | Jantar Leve Para Emagrecer: 10 Ideias Que Saciam | Deixa "o que comer à noite" para o artigo novo e fica com "jantar leve", que é o que o texto entrega (10 ideias) |

- Linha de base no dia da troca (GSC, 28 dias até 01/11): `/blog/jantar-leve-para-emagrecer` 63 impressões, 1 clique, CTR 1,6%, posição 13,9. Comparar em 28 dias (≈29/11); se o clique não subir, voltar.
- **Medição de 28 dias (feita em 03/12/2026, GSC pelo Supermetrics, 02/11 a 29/11):** `/blog/jantar-leve-para-emagrecer` 84 impressões, 0 clique, posição 15,5 (antes: 63, 1, 13,9; a releitura de 05/10 a 01/11 hoje dá 62, 0, 14,1, então o "1 clique" da linha de base era de uma janela um dia diferente). `/blog/o-que-comer-a-noite-para-nao-engordar`: 779 impressões, 4 cliques, posição 20,9, e é a página que recebe "o que comer à noite para não engordar" (56 impressões, posição 11,4) e as variações. Não há sobreposição: o jantar leve só aparece em buscas de "jantar/janta para emagrecer". Leitura: o clique não subiu (1 → 0, ruído com esse volume), mas a troca cumpriu o objetivo de separar as buscas, e voltar o título antigo recolocaria "o que comer à noite" nas duas páginas. Proposta ao Montinho: manter o título e medir de novo em 28 dias; a regra manda voltar se o clique não subir, então a decisão é dele.

## 2026-11-01 — Sem prints: rabanada engorda e calorias da ceia de Natal

- Publicados a pedido do Montinho antes da pesquisa ("pode criar os dois próximos artigos, depois eu te mando os prints"). Título, H2 e FAQ seguem o formato do `panetone-engorda`; revisar quando os prints chegarem.
- `rabanada-engorda` (novo): a TACO não tem rabanada, então a caloria vem da receita, ingrediente por ingrediente (TACO); o óleo da fritura é suposição declarada no texto (4 g por fatia). Link para a Calculadora de Caminhada.
- `calorias-da-ceia-de-natal` (novo): tabela por prato com a TACO e porções em gramas. Não canibaliza `como-aproveitar-ceia-sem-exagerar` (estratégia, sem número por prato): a mesma divisão da festa junina. Os dois se linkam. Link para a Calculadora de Caminhada.
- Prints recebidos no mesmo dia (autocompletar, visão geral por IA e PAA dos dois termos):
  - `rabanada-engorda`: entraram engorda muito, engorda ou emagrece, salgada, sem ovo, receita (assada mais leve), qual o doce de Natal que mais engorda, o que mata a fome sem engordar. Os números da visão geral por IA não entraram (print não é fonte).
  - `calorias-da-ceia-de-natal`: entraram ceia engorda, com baixa caloria, estou de dieta o que comer, cetogênica/low carb (carboidrato da TACO), tender e chester (sem número próprio: não estão na TACO), 400 calorias no jantar, 2.000 calorias por dia, quantos kg perder até o Natal (link para o artigo e a calculadora de déficit). "Calor" e "nutrição" ficaram de fora.
  - Títulos mantidos: "frita ou assada" e "pernil, peru, farofa" já estão no autocompletar e nos resultados.

## 2026-11-04 — Sem prints: creatina engorda e uva passa engorda

- Escolhidos pelo Planejador de Palavras-chave do Google Ads (Brasil): "creatina engorda" 22.200/mês, "uva passa engorda" 4.400/mês. Nenhum dos dois tinha página própria, e o site não recebia impressão para nenhum dos dois termos.
- Publicados a pedido do Montinho antes da pesquisa ("pode criar os dois, depois eu mando os prints"). Revisar título, H2 e FAQ quando os prints chegarem.
- `creatina-engorda` (novo): fatos de Antonio et al. 2021 (JISSN, PMID 33557850) e do posicionamento da ISSN de 2017 (PMID 28615996). Quanto o peso sobe na saturação não entra em número (sem cifra confirmada na fonte primária). Não canibaliza `creatina-retencao-de-liquido-mito`: esse fica com o inchaço e a água em profundidade, e os dois se linkam. Calculadora de Creatina embutida.
- `uva-passa-engorda` (novo): 299 kcal por 100 g, o mesmo valor em duas bases (tabela do IBGE na Tabela TACO Online e FatSecret Brasil); a TACO não tem uva-passa. Fibra e açúcar ficaram de fora, sem valor confirmado. Link para a Calculadora de Caminhada.
- Temas avaliados e não criados: farofa, maionese e chester ou peru (já têm seção em `calorias-da-ceia-de-natal`), cerveja zero (já respondida em `cerveja-engorda`), lentilha e romã no Ano-Novo (intenção de simpatia, fora do tema).

## 2026-11-04 — Sem prints: grupo "dor no treino" (das perguntas do app)

- Origem: as 27 perguntas de execução e dor do app (Montinho Desbloqueia, d116 a d142) e 7 de outras categorias que tocam em dor. Cruzando com o acervo (slug e título normalizados), quase tudo já tinha artigo. Três lacunas viraram artigo, a pedido do Montinho, antes dos prints:
  - `ombro-estalando-e-normal`: "ombro estalando" 1.600/mês + "estalo no ombro" 320 (Planejador do Google Ads). Não há estudo que meça ombro estalando sem dor; o texto diz isso e usa a pista do joelho (Silva 2018) e a revisão de 2025 sobre exames do manguito em ombros sem dor. Teste de Mobilidade com convite próprio (teste de ombro na parede).
  - `anti-inflamatorio-atrapalha-hipertrofia`: 260/mês + 30 ("tomar anti-inflamatório antes do treino"). Lundberg e Howatson 2018 e Lilja 2018 (dose alta, adultos jovens). Não indica remédio. Sem ferramenta (registrado em ARTIGOS_SEM_FERRAMENTA).
  - `treinar-com-dor`: volume baixo (50 + 20), mas é a página central do grupo e linka todos os artigos de dor do site. Smith 2017 (BJSM). Substituidor de Exercícios por link; registrado em ARTIGOS_SEM_FERRAMENTA.
- Ficam para reforço em artigos existentes (pergunta frequente com a fonte do app, 2 PRs de 4): posição dos pés e olhar para cima no agachamento, extensora, afundo, desenvolvimento por trás, pegada no supino, cinto, curvar a coluna no terra.

## 2026-11-04 — Prints: treinar com dor, anti-inflamatório e hipertrofia, ombro estalando (+ reforços, lote 1)

- `treinar-com-dor`: autocompletar dominado por "dor de cabeça" (faz mal, AVC, perigoso) e "dor de garganta": fora do tema (doença, não treino) e viram pauta. Entraram: pode malhar com os músculos doendo, pode treinar o mesmo músculo dolorido, comecei a malhar e estou com muita dor, malhei perna e não consigo andar (e "posso tomar remédio"), posso treinar com dor no joelho, dor pós-treino é sinal de resultado (Schoenfeld e Contreras 2013), com o alerta de rabdomiólise (Stony Brook Medicine). "Como aliviar dor pós-treino" e "dor na primeira semana" ficam com `dor-muscular-tardia-doms`, linkado.
- `anti-inflamatorio-atrapalha-hipertrofia`: entraram qual anti-inflamatório não atrapalha (sem indicar remédio), pode tomar quem treina, diclofenaco/nimesulida/ibuprofeno, paracetamol e dipirona, Dorflex e Torsilax (composição pela bula). Os números e afirmações da visão geral por IA não entraram.
- `ombro-estalando-e-normal`: entraram como resolver, ao levantar o braço / ao girar / na elevação lateral, com dor no braço ou na escápula, como saber se está lesionado, remédio. Fora: "sintomas de desgaste" e "desinflamar o nervo do ombro" (diagnóstico, fora do treino).
- Títulos mantidos nos três (as palavras do autocompletar já estão lá).
- Reforços, lote 1 (perguntas com a fonte que o app conferiu; `updatedAt` 04/11): `como-fazer-agachamento-livre-corretamente` (posição dos pés, pé aberto, olhar para cima), `dor-no-joelho-no-agachamento` (agachar fundo com dor, não parar de treinar perna), `como-fazer-cadeira-extensora` (faz mal ao joelho?), `como-fazer-afundo-passadas` (faz mal ao joelho?). Lote 2 em PR separado.
- Reforços, lote 2 (`updatedAt` 04/11): `como-fazer-desenvolvimento-ombros` (a resposta antiga "atrás da cabeça não é recomendado" foi corrigida para "depende", como no app, com Kolber 2010), `dor-no-ombro-ao-treinar` (pegada do supino, Green 2007), `acessorios-de-academia-strap-cinturao-luva` (o cinto protege de tudo?, Lander 1990), `como-fazer-levantamento-terra-corretamente` (curvar a coluna, Saraceni 2020; dor lombar no terra).

## 2026-11-04 — Export do Answer the Public: ombro estalando e treinar com dor

- Arquivos: palavras-chave do Google e do Bing (o Bing repete o Google) e "As pessoas também perguntam" dos dois termos. O export veio sem volume.
- `ombro-estalando-e-normal`: entraram estalo por exercício (supino reto e inclinado, desenvolvimento, elevação lateral e frontal, flexão, barra fixa, puxada, pulley, remada, crucifixo, voador) numa tabela de ajustes, "exercícios para ombro estalando" (sem promessa de acabar com o estalo) e "depois de luxação, queda ou cirurgia". Fora: CID, aposentadoria, remédio caseiro, pomada, "desinflamar o nervo" (diagnóstico e remédio, fora do treino).
- `treinar-com-dor`: entraram "treinar com dor ou descansar", "dor no músculo ou no nervo", "como saber se machuquei o músculo", "quando a dor muscular é preocupante", treinar outro músculo com um dolorido, e a lista por região (costas e lombar, ombro, joelho, cotovelo, punho, quadril e virilha, pescoço, ciático), cada uma com o artigo do site. Dor de cabeça, garganta, gripe, febre, dente, barriga, ouvido e rins são o maior grupo do export, mas não são dor de treino: entram só numa seção curta de "descanse e procure médico" e viram pauta própria ("pode treinar doente?"), que precisa de fonte oficial antes de escrever.

## 2026-11-04 — Prints: UFC 334

- `ufc-334-amanda-nunes-kayla-harrison`: autocompletar e "outras pessoas pesquisaram" pedem card, card completo, data, quando vai ser, lutas, quem vai lutar, horário e luta principal. Entraram H2 "Quando vai ser o UFC 334?", "Qual é a luta principal do UFC 334?" (Gane x Hokit, com Amanda na co-principal), "card completo: quem vai lutar" (12 lutas) e "Charles do Bronx e Poatan lutam no UFC 334?" (não estão no card oficial), com as perguntas no FAQ. O hub `brasileiros-ufc-334` ganhou a pergunta de Charles e Poatan.
- Fora: "wiki" e "tapology" (navegação para outro site), "ufc 332/333/335" (outros eventos). A visão geral por IA cita ESPN como transmissão e pré-show às 18h; sem fonte oficial, não entrou. O vídeo sobre Poatan criticando o UFC 334 também não (print não é fonte).
- Prints de "amanda nunes" (mesmo artigo): entraram "vai voltar a lutar", "quando vai lutar", "por que a luta foi cancelada" (foi adiada do UFC 324), idade (30/05/1988, Pojuca; Wikipédia e Sportskeeda), derrotas (as três nomeadas no perfil oficial e as duas do começo da carreira) e "aposentou". Fora: "sexualidade" (vida pessoal, fora do tema) e "next fight"/"record" (mesma intenção em inglês, já coberta).
- Título e descrição trocados em 04/11, com aprovação do Montinho. ATUAL: "UFC 334: Amanda Nunes x Kayla Harrison — Horário e Card" / "Amanda Nunes volta ao UFC contra Kayla Harrison pelo cinturão peso-galo no UFC 334, sábado 14/11, em Nova York. Horário de Brasília, onde assistir e os brasileiros." PROPOSTA (aplicada): "UFC 334: Card Completo, Data e Horário das Lutas" / "UFC 334 é sábado, 14/11, no Madison Square Garden, com Gane x Hokit e a volta de Amanda Nunes. Veja o horário de cada card e quem luta." MOTIVO: as buscas são "ufc 334" + card, data, lutas, horário; o H1 continua com Amanda Nunes x Kayla Harrison. Linha de base no GSC no dia da troca: 0 impressões, 0 cliques (página publicada no mesmo dia). Comparar em 28 dias (02/12/2026), lembrando que o evento é em 14/11 e o pico de busca acontece na semana da luta.

## 2026-11-04 — Export do Answer the Public + prints: condomínios da Aldeia da Serra

- Export magro (Google e Bing): "condominios em aldeia da serra" 880/mês e "condominios aldeia da serra" 720; o resto sem volume. Prints: autocompletar e "outras pessoas pesquisaram" pedem Barueri, Santana de Parnaíba e Morada dos Pássaros; PAA: onde fica, é bom morar, celebridades, Aldeia do Vale.
- Novo `condominios-aldeia-da-serra` (guia, um só, em vez de uma página de personal por residencial: "personal trainer + residencial" não tem volume e seria doorway). Entraram: quais são, Barueri ou Santana de Parnaíba, onde fica (km 32 da Castello), uma seção por residencial, Lago Orion, é bom morar, treinar morando na Aldeia. Fora: aluguel e fotos (imobiliária), celebridades, Aldeia do Vale, e as Aldeias da Serra de outros estados (só uma frase).
- `personal-trainer-morada-dos-lagos` corrigido: dizia "condomínio em Carapicuíba" e "academia parceira"; agora Barueri, Aldeia da Serra, em casa ou na academia do condomínio. Saiu a frase sem fonte sobre a proporção de moradores acima de 60 anos. Descrição trocada por estar errada (ATUAL: "...Resultado real para moradores do condomínio em Carapicuíba."; PROPOSTA aplicada: "Personal trainer no Residencial Morada dos Lagos, na Aldeia da Serra (Barueri): treino em casa ou na academia do condomínio. Veja como funciona e fale no WhatsApp."). Título trocado com aprovação do Montinho no mesmo dia. ATUAL: "Personal Trainer Morada dos Lagos Alphaville". PROPOSTA (aplicada): "Personal Trainer no Morada dos Lagos, Aldeia da Serra". MOTIVO: o residencial não fica em Alphaville, e "morada dos lagos aldeia da serra" tem 170 buscas por mês. Linha de base no GSC (07/10 a 03/11): 0 impressões e 0 cliques para a página. Comparar em 02/12/2026.
- `personal-trainer-aldeia-da-serra`: tirada a frase "acompanho alunos na Smart Fit, Ironberg e Bodytech, eu me desloco até lá", que contrariava a regra dos locais confirmados.

## 2026-11-05 — Sem prints: crucifixo inverso, tabata, pão com ovo

- Pedido do Montinho: "criar os próximos 3 artigos", sem fila definida. Escolhidos pelo Planejador de Palavras-chave do Google Ads (Brasil), entre as pautas anotadas e lacunas do acervo, depois de conferir canibalização com slug e título normalizados:
  - `crucifixo-inverso`: 90.500 buscas/mês. O exercício só aparecia de passagem no mapa de ombros. Comparador embutido (crucifixo inverso com halteres x face pull); os três ids do exercício no mapa de treino passam a apontar para o artigo. Sem número de estudo.
  - `treino-tabata`: "tabata" 8.100, "treino tabata" 880, "protocolo tabata" 260. Não canibaliza `hiit-funciona` (HIIT em geral) nem `treino-hiit-em-casa`; os três se linkam. Números do estudo de Tabata 1996 (PMID 8897392) pelo resumo do PubMed. Calorias do tabata sem número (sem fonte confiável). Sem ferramenta (ARTIGOS_SEM_FERRAMENTA).
  - `pao-com-ovo-engorda`: "pão com ovo engorda" 5.400 + "pão com ovo calorias" 1.600. Números da TACO e porções da POF/IBGE pela base do site. Calculadora de TDEE embutida (oitava do registro) e ficha de alimento (pão francês e ovo cozido).
- Fontes que não abriram daqui: ACE Fitness e ExRx (host não resolve); o PubMed abriu só a tela de cookies. Pela regra, parei de tentar sites novos.
- Avaliados e não criados: "treino metabólico" (3.600, fica como próxima pauta), "pode treinar com dor de cabeça" (590, saúde, precisa de fonte oficial), "kickboxing emagrece" (140).
- Pendente: pedir ao Montinho o export do Answer the Public e o print da primeira página dos três termos para revisar título, H2 e FAQ.

## 2026-11-06 — Sem prints: face pull, tríceps corda, remada alta; título da cadeira abdutora

- Pedido do Montinho: criar face pull, tríceps corda e remada alta, e trocar o título da abdução de quadril. Volumes do Planejador de Palavras-chave do Google Ads (Brasil); canibalização conferida com slug e título normalizados (`treino-de-triceps` é treino do grupo, não o exercício; os dois se linkam).
  - `face-pull`: "face pull" 135.000/mês. Comparador embutido (face pull x crucifixo inverso no cabo).
  - `triceps-corda`: "triceps corda" 135.000, "triceps pulley corda" 9.900, "tríceps na corda" 6.600. Comparador (tríceps pulley x tríceps testa).
  - `remada-alta`: "remada alta" 90.500, "remada alta polia" 27.100, "com barra" 18.100, "com halteres" 6.600. Comparador (remada alta x elevação lateral).
  - Os três num arquivo só (`lib/exercicios-polia-ombro.ts`). Sem número de estudo. Os ids `face-pull`, `triceps-pulley` e `remada-alta` do mapa de treino passam a apontar para eles.
- `como-fazer-abducao-quadril-maquina`, título e descrição trocados com aprovação do Montinho (sem `updatedAt`: o conteúdo não mudou).
  - ATUAL: "Como Fazer Abdução de Quadril na Máquina — Técnica Correta" / "Aprenda a técnica correta da abdução de quadril na máquina: posição, amplitude, erros comuns e as melhores variações para o glúteo médio."
  - PROPOSTA (aplicada): "Cadeira Abdutora: Como Fazer e Qual Músculo Trabalha" / "Cadeira abdutora trabalha o glúteo médio. Veja a posição certa no banco, quanto abrir as pernas, os erros comuns e se vale inclinar o tronco para frente." H1: "Cadeira Abdutora: Como Fazer a Abdução de Quadril na Máquina".
  - MOTIVO: quem busca digita "cadeira abdutora" (246.000/mês) e "abdutora" (90.500), bem mais que "abdução de quadril" (40.500) e "abdução de quadril na máquina" (5.400); "cadeira abdutora trabalha qual músculo" tem 2.400. "Técnica correta" não aparece na pesquisa.
  - Linha de base no GSC (09/10 a 05/11): 779 impressões, 0 cliques, CTR 0%, posição média 9,0. Comparar em 28 dias (04/12/2026). Se o clique não subir, voltar.
- Pendente: export do Answer the Public e print da primeira página dos três termos novos.

## 2026-11-06 — Export do Answer the Public + prints: face pull, tríceps corda, remada alta

- Três exports (Google e Bing; o Bing repete o Google, sem "As pessoas também perguntam") e prints de autocompletar, "outras pessoas pesquisaram" e visão geral por IA.
- `face-pull`: entraram "para que serve" (590), "trabalha qual músculo" (720) e "é para ombro ou costas" (com romboides e manguito: infraespinhal e redondo menor), "ajuda na postura" e "alarga as costas" (sem promessa), "no cabo/cross", "sentado/ajoelhado", "com elástico" (880 + 720), "com halteres" (590), "com barra" e "sem corda", "substituto" (390 + 210) com crucifixo inverso / voador invertido, "remada alta com corda", "3x15", "feminino" e "outro nome". Fora: GIF e vídeo (formato que não temos), termos em inglês e espanhol.
- `triceps-corda`: entraram "para que serve", "qual cabeça", "qual altura da polia" e "polia baixa", "francês" (720) e "testa" (880) como variações com link para os artigos de cada um, "unilateral" (260), "no cross" (480 + 170), "pegada invertida", "corda ou barra" (reta, V, W), "substituir" (170), "corda ou banco" (140) e "feminino". A visão geral por IA cita tronco levemente inclinado e volta até cerca de 90 graus; entrou como execução, não como dado. Fora: "puxador tríceps corda" (compra do acessório) e GIF.
- `remada-alta`: entraram "para que serve" (390), "trabalha qual músculo" (720), "ombro ou costas", "pegada aberta ou fechada" (720 + 590), "polia com corda" (880), "no cross com barra reta" e "triângulo", "barra W", "smith" (480), "anilha" (880), "kettlebell" e "elástico" (320 cada), "unilateral", "remada alta articulada" (590, que é a máquina de costas, outro exercício), "substituto", "encolhimento ou remada alta" e "face pull ou remada alta com corda". Fora: combinações com agachamento e terra sumo, "HBC" e "hammer" (marca de máquina). "Também conhecida como puxada vertical", da visão geral por IA, não entrou (sem fonte).
- Títulos e descrições mantidos: já trazem os termos principais ("como fazer", "polia", "músculos trabalhados", "com barra, halteres e polia"). Sem `updatedAt`: os três foram publicados hoje.

## 2026-11-06 — Sem prints: cuscuz, banana e amendoim engorda

- Pedido do Montinho: "criar os próximos artigos". Grupo "engorda?" sugerido antes, com volumes do Planejador de Palavras-chave do Google Ads (Brasil): "cuscuz engorda" 22.200/mês (+ "cuscuz calorias" 2.900, "cuscuz emagrece" 1.300), "banana engorda" 14.800 (+ "banana calorias" 5.400), "amendoim engorda" 12.100 (+ "amendoim calorias" 3.600).
- Canibalização: `melhores-frutas-para-emagrecer` tem "Banana engorda?" como uma pergunta do FAQ, num artigo de frutas em geral; `pasta-de-amendoim-como-escolher` é guia de compra da pasta. Os artigos se linkam.
- Números da TACO e porções da POF/IBGE pela base do site. O cuscuz não tem medida caseira na base: o prato de 200 g é exemplo, e o texto diz isso.
- Ferramenta: nenhuma embutida (TDEE, déficit, macros e cardápio no teto de 8); ficha de alimento e link para a calculadora de déficit.
- "Treino metabólico" (3.600) fica como próxima pauta.
- Pendente: export do Answer the Public e print da primeira página dos três termos.

## 2026-11-06 — Prints: cuscuz engorda

- Prints de autocompletar, "outras pessoas pesquisaram", PAA e visão geral por IA (sem export do Answer the Public).
- `cuscuz-engorda`: entraram "mais que arroz" e "mais que pão" (H2 e duas perguntas do PAA), "quem está de dieta pode comer", "de flocão" (o flocão é a farinha; comparar o cuscuz pronto), tabela de acompanhamentos (ovo cozido e frito, feijão, frango, linguiça de porco frita no lugar da calabresa, manteiga; queijo e leite sem número porque a TACO não tem queijo coalho e o leite integral está sem valor na base), "todo dia" e "dieta do cuscuz", "incha a barriga" (sem afirmar causa; encaminha a médico ou nutricionista se for frequente).
- Fora: "livre de glúten" e "carboidrato complexo", da visão geral por IA (sem fonte verificada aqui), e "cachorro" (outro tema).
- Título e descrição mantidos. Sem `updatedAt`: publicado hoje.

## 2026-11-06 — Prints: banana engorda

- `banana-engorda`: entraram "2, 3, 4 bananas" e "comer muita banana" (tabela), "o que engorda mais, banana ou pão" (PAA), "com aveia" e "com leite", "a barriga" e "incha a barriga" (sem afirmar causa), "quantas por dia na dieta" (H2) e a coluna de 75 g para maçã, ouro e da terra (comparação). "À noite", "ou emagrece" e "qual engorda mais" já estavam.
- Título e descrição mantidos. Sem `updatedAt`: publicado hoje.

## 2026-11-06 — Prints: amendoim engorda

- `amendoim-engorda`: entraram "é bom para quê" e "benefícios" (só nutrientes da TACO), "quem está de dieta pode comer", "todos os dias", "japonês" e "cozido" (sem número: a TACO não tem os dois), "sem casca", "a barriga", "pasta de amendoim engorda" (com link para o guia da pasta), "doce de amendoim" (paçoca e pé-de-moleque) e "como usar para emagrecer".
- Fora: "gorduras boas (mono e poli-insaturadas)", da visão geral por IA: a base do site não tem a divisão de ácidos graxos.
- Título e descrição mantidos. Sem `updatedAt`: publicado hoje.

## 2026-11-08 — Título do resultado do UFC Vegas 124

- `resultado-ufc-vegas-124-bonfim-brady`, título e descrição trocados com aprovação do Montinho (sem `updatedAt` extra: o conteúdo já foi atualizado no mesmo dia com os resultados).
  - ATUAL: "Resultado UFC Vegas 124: Quem Ganhou Bonfim x Brady" / "Resultado do UFC Vegas 124 (7/11): quem ganhou Gabriel Bonfim x Sean Brady e o resultado de Virna Jandiroba e dos brasileiros do card. Atualizado na noite da luta."
  - PROPOSTA (aplicada): "Resultado UFC Vegas 124: Johnny Walker Vence Cortes Acosta" / "Johnny Walker nocauteou Waldo Cortes Acosta no 3º round do UFC Vegas 124 (7/11). Veja como foram Virna Jandiroba e os outros brasileiros do card."
  - MOTIVO: Bonfim x Brady foi cancelada em 29/10; a luta principal virou Walker x Cortes Acosta, e é ela que as pessoas buscam. O slug não muda.
  - Linha de base no GSC (últimos 28 dias até 08/11): 126 impressões, 1 clique, CTR 0,8%, posição média 11,0. Comparar em 06/12/2026.

## 2026-11-09 — Sem prints: rosca Scott e abacate engorda

- Pedido do Montinho: "criar próximos 2 artigos". Volumes do Planejador de Palavras-chave do Google Ads (Brasil): "rosca scott" 74.000/mês (o site tinha rosca direta, martelo e concentrada, não a Scott); "abacate engorda" 12.100 (sem página própria). Avaliados e deixados para depois: "arroz engorda" 9.900, "aveia engorda" 9.900, "granola engorda" 8.100, "macarrão engorda" 5.400, "treino metabólico" 3.600.
- `rosca-scott`: Comparador (rosca Scott x rosca direta); o id do mapa de treino passa a apontar para o artigo. Sem número de estudo.
- `abacate-engorda`: TACO e porções da POF/IBGE pela base do site; sem número para avocado e leite (não estão na base). Ficha de alimento e link para a calculadora de déficit (ARTIGOS_SEM_FERRAMENTA).
- Pendente: export do Answer the Public e prints dos dois termos.

## 2026-11-09 — Export do Answer the Public + prints: rosca Scott e abacate engorda

- `rosca-scott`: entraram "para que serve" e "qual músculo" (bíceps, braquial e braquiorradial), "qual cabeça" (sem afirmar isolamento de uma cabeça), "como ajustar o banco", variações (halteres, unilateral, alternada, martelo/pegada neutra, polia/cross, máquina articulada, barra W x reta, pegada aberta x fechada, 21), diferença para rosca direta e rosca inclinada, "o que substitui" e "sem banco/em casa", "engrossa o braço", "dor no cotovelo" e a origem do nome. Fora: "gif" (formato), marca de máquina ("Cimerian"), "banco supino com rosca scott" (compra de equipamento).
- `abacate-engorda`: entraram meio abacate e 500 g, "banana ou abacate" (PAA), tabela do que vai junto (açúcar, mascavo, mel, leite condensado, leite em pó, aveia), "vitamina engorda quantos quilos", "com açúcar ou sem", "com whey/aveia/banana", "gravidez e o bebê na barriga" (encaminha ao obstetra e ao nutricionista, sem afirmação), "incha a barriga" e "quem não pode comer" (diabetes e potássio, sem recomendação médica). Fora: caroço e farinha do caroço, "remédios que engordam" e cardápio para engordar (outro tema), criança. A visão geral por IA cita 160 kcal/100 g e "gorduras boas": a TACO dá 96 kcal para o abacate brasileiro (o valor maior é do avocado), e a base não tem a divisão de ácidos graxos.
- Títulos e descrições mantidos. Sem `updatedAt`: publicados hoje.

## 2026-11-10 — Consolidação: academias em Alphaville

- Origem: `academias-em-alphaville` apareceu em "Rastreada, mas não indexada" no Search Console. A busca por consulta mostrou umas 20 páginas do site disputando "academias (em) alphaville" e "musculação em alphaville"; o Google prefere a `10-melhores-academias-de-alphaville`.
- Linha de base (GSC, 28 dias até 09/11, por página): `10-melhores-academias-de-alphaville` 384 impressões, 13 cliques, posição 9,3; `academias-em-alphaville` 71 impr., 0 cliques, posição 9,0; `melhor-academia-de-alphaville` 36 impr., 0 cliques, posição 32,2.
- Passo 1 (aprovado pelo Montinho): as duas saem com 301 para a de 10 melhores. Vieram para ela as perguntas próprias (mais cara, mais econômica, tem Smart Fit, preço da Scelta, Wellhub ou TotalPass), as faixas premium e econômica nos filtros rápidos e o checklist antes de assinar. A frase "com o que eu conferi nas unidades onde atendo alunos" não veio (regra de locais de atendimento). `updatedAt` 2026-11-10. Título e descrição mantidos.
- 93 links internos passaram a apontar direto para a de 10 melhores; os 23 duplicados no mesmo "Leia também" saíram.
- Medir em 28 dias (≈08/12): impressões, cliques e posição da de 10 melhores contra a linha de base. Passos 2 e 3 (`academias-perto-de-alphaville`, `academias-mais-completas-alphaville`, links da `/academias-alphaville`) só depois dessa medição.

## 2026-11-11 — Prints: arroz, aveia e granola engorda

- Pedido do Montinho: "pode criar os 3 sem os prints"; os prints do Google (autocompletar, visão geral por IA, PAA e buscas relacionadas) chegaram durante a escrita e decidiram H2 e FAQ. Volumes do Planejador (Brasil): "arroz engorda" 9.900, "aveia engorda" 9.900, "granola engorda" 8.100. Sem export do Answer the Public.
- `arroz-engorda`: calorias por colher, escumadeira e concha (branco e integral), "3 colheres", "100 gramas", "barriga", "incha", "à noite", "branco ou integral", "feijão, batata ou macarrão" (macarrão só cru: a TACO não tem o cozido), "quem está de dieta". Fora: "engorda o cachorro".
- `aveia-engorda`: por colher, "engorda ou emagrece", com leite, banana, mel e ovo, mingau à noite, "aveia ou arroz", "por que incha", "todos os dias", "o bebê" (encaminha ao pediatra), quanto por dia. Fora: cavalo e gado; farelo e bolo de aveia sem número (não estão na base).
- `granola-engorda`: a TACO não tem granola; o número vem de uma receita de exemplo nossa calculada com a TACO, dita como exemplo, e o texto manda ao rótulo. Entraram com iogurte, leite, banana e açaí, "aveia ou granola", "light" (Anvisa, RDC 54/2012), como escolher no mercado, "incha", "todo dia".
- Ferramenta: cartão de link da Calculadora de Déficit nos três; ficha de alimento no arroz e na aveia (granola não está na base).

## 2026-11-11 — Sem prints: pipoca, manga e melancia engorda

- Pedido do Montinho: "pode fazer, depois me lembra de enviar os prints". Volumes do Planejador (Brasil): "pipoca engorda" 22.200/mês, "manga engorda" e "melancia engorda" 12.100 cada. Avaliados e deixados para depois: "feijão engorda" e "pão de queijo engorda" 8.100, "macarrão", "milho" e "maçã engorda" 5.400, "treino metabólico" 3.600. "Batata doce engorda" (12.100) fica para uma atualização de `batata-doce-emagrece`, não para artigo novo.
- `pipoca-engorda`: TACO tem só a pipoca com óleo; sem número para pipoca sem óleo, de micro-ondas e de cinema (rótulo). Pesos de porção são exemplos nossos (o IBGE não traz medida de pipoca).
- `manga-engorda`: Palmer, Tommy Atkins, Haden e polpa congelada pela TACO; porções de 150 e 200 g são exemplos nossos.
- `melancia-engorda`: pedaço, fatia e porção pelo IBGE.
- Ferramenta: cartão de link da Calculadora de Déficit e ficha de alimento nos três.
- Pendente: prints do Google (e o export do Answer the Public, se houver) dos três termos para revisar H2 e FAQ.

## 2026-11-15 — Sem prints: feijão, pão de queijo e maçã engorda

- Pedido do Montinho: "pode criar próximos artigos" (fila de 11/11). Volumes do Planejador (Brasil): "feijão engorda" e "pão de queijo engorda" 8.100/mês, "maçã engorda" 5.400.
- `feijao-engorda`: TACO (carioca, preto e outros tipos cozidos, tropeiro) e porções do IBGE; prato arroz + feijão com o mesmo número do artigo do arroz.
- `pao-de-queijo-engorda`: TACO tem só o assado; sem medida caseira no IBGE, pesos de 20, 40 e 50 g são exemplos nossos. Congelado e glúten: rótulo.
- `maca-engorda`: fuji e argentina com casca pela TACO, unidade/fatia/porção pelo IBGE. Maçã verde e suco: sem valor na base.
- Ferramenta: cartão de link da Calculadora de Déficit e ficha de alimento nos três.
- Pendente: prints do Google (ou export do Answer the Public) dos três termos.

## 2026-11-15 — Sem prints: rosca alternada, remada cavalinho e desenvolvimento Arnold

- Pedido do Montinho: "pode criar os 3 sem os prints" (musculação). Volumes do Planejador (Brasil): "rosca alternada" 74.000/mês, "remada cavalinho" 49.500, "desenvolvimento arnold" 40.500.
- Canibalização: a primeira proposta (cadeira abdutora 201.000 e tríceps francês 135.000) já tinha artigo, `como-fazer-abducao-quadril-maquina` e `como-fazer-french-press`, com slug sem a palavra buscada. A checagem passa a cruzar o mapa de treino (`lib/treino/mapa.ts`), que liga cada exercício ao seu artigo. Descartados também: elevação pélvica (hip thrust), peck deck (voador), remada serrote (unilateral), agachamento hack, abdominal infra (abdômen inferior) e terra romeno (perto demais dos dois de stiff).
- Os três num arquivo só (`lib/rosca-cavalinho-arnold.ts`). Sem número de estudo. Os ids `rosca-alternada`, `remada-cavalinho` e `desenvolvimento-arnold` do mapa de treino passam a apontar para eles.
- Ferramenta: comparador embutido (rosca alternada x rosca direta; remada cavalinho x remada curvada; Arnold x desenvolvimento com halteres).
- Capas tipográficas feitas no próprio repositório (Kairogen sem créditos), no padrão creme/vermelho/mostarda.
- Pendente: prints do Google (ou export do Answer the Public) dos três termos. Próximo da fila: graviton (14.800/mês).

## 2026-11-15 — Sem prints: 8 artigos da lista de pautas (consultoria online e dúvidas de treino)

- Pedido do Montinho: lista de 40 perguntas; "pode criar, depois mando os prints". Checagem de canibalização (sem acento e sem hífen, slug, título e páginas de `app/`): 22 já tinham artigo, 9 viram seção de artigo existente (online para emagrecer, hipertrofia, iniciante, vídeos, correção, tempo de resultado e app → `personal-trainer-online-como-funciona`; online barato → `quanto-custa-consultoria-online-de-treino`; como escolher consultoria → `como-escolher-um-bom-personal-trainer`), ainda não feitas.
- Novos: `consultoria-online-ou-personal-presencial`, `avaliacao-fisica-consultoria-online`, `personal-online-smart-fit` (`lib/consultoria-online-duvidas.ts`); `treinar-sozinho-na-academia-da-resultado`, `como-saber-se-a-ficha-de-treino-e-boa`, `treino-abc-ou-upper-lower`, `musculacao-para-emagrecer-quantas-vezes-por-semana` (junta "emagrecer treinando 3 vezes por semana"), `como-saber-se-o-treino-esta-funcionando` (`lib/treino-duvidas.ts`).
- O que a consultoria inclui sai de `/consultoria-online`; sem preço. Smart Fit só como lugar onde o aluno da consultoria treina; presencial segue a regra de locais. Volume e frequência com os números que o site já usa, com link.
- Ferramenta: link de Volume (ficha, ABC x upper/lower), link de Déficit (quantas vezes para emagrecer), link de 1RM (treino funcionando); os outros quatro em `ARTIGOS_SEM_FERRAMENTA` com o motivo.
- Capas tipográficas feitas no repositório (Kairogen sem créditos).
- Pendente: prints do Google (ou export do Answer the Public) dos oito temas.

## 2026-11-16 — Sem prints: academias de jiu-jitsu em Osasco, Carapicuíba, Cotia/Granja Viana e Santana de Parnaíba

- Pedido do Montinho ("pode criar", e Santana como artigo próprio, não seção do de Barueri). Volumes do Planejador (Brasil): "jiu jitsu osasco" 480/mês, "carapicuiba" 210, "cotia" 210, "granja viana" 50, "santana de parnaiba" 50. Alphaville (110) segue dentro do artigo de Barueri.
- `lib/lutas-regiao.ts`, no modelo de `lutas-barueri.ts`. Academias só com fonte apontável (site/perfil oficial ou página de parceira no Wellhub), dita no texto; diretório sozinho ficou de fora. Sem preço, horário ou telefone; nunca dizendo que o Montinho atende nelas.
- Ferramenta: calculadora de jiu-jitsu embutida (`ARTIGOS_COM_CALCULADORA_JIU`), como em Barueri.
- Pendente: prints do Google (ou export do Answer the Public) dos quatro termos.

## 2026-11-16 — SerpApi: revisão do crucifixo inverso

- Primeira revisão com o SerpApi no lugar dos prints. Três buscas, como celular, em São Paulo (assunto geral): "crucifixo inverso", "crucifixo inverso com halteres", "crucifixo inverso maquina". Evidência: `docs/seo/serp/crucifixo-inverso-2026-11-16.json`.
- O que mudou no texto: H2 novos "Para que serve", "Halteres, máquina ou polia: qual escolher?" e "O que substitui o crucifixo inverso?" (PAA nas três buscas); nomes do exercício (invertido, voador, fly, peck deck, dorsal); variações com halteres (em pé, sentado, banco inclinado, unilateral), pegada neutra x pronada, ajuste da máquina, polia alta e unilateral; erro de amplitude exagerada (visão de IA). FAQ +5 (parte das costas, trapézio, o que significa invertido, o que substitui, como ajustar a máquina). `updatedAt` 2026-11-16.
- Fora: "smart fit" (nome de academia), "gif" (formato), "como definir a parte interna das costas" (promessa estética). Postura entra sem promessa de correção (visão de IA não é fonte).
- Sem "Outras pessoas pesquisaram" no celular nas três buscas. Título e descrição mantidos; proposta mandada ao Montinho com ATUAL / PROPOSTA / MOTIVO.
- Título e descrição trocados em 16/11 com aprovação do Montinho. ATUAL: "Crucifixo Inverso: Como Fazer, Músculos e Erros". PROPOSTA: "Crucifixo Inverso: Para Que Serve e Como Fazer" ("para que serve" no autocompletar e no PAA das três buscas). Linha de base GSC (Supermetrics, 28 e 90 dias): 0 impressões, 0 cliques, sem posição. Comparar em 14/12/2026.

## 2026-11-16 — SerpApi: revisão do treino tabata

- Três buscas, celular, São Paulo: "tabata", "treino tabata", "protocolo tabata". Evidência: `docs/seo/serp/treino-tabata-2026-11-16.json`. "tabata" sozinho é dominado pela deputada Tabata Amaral (autocompletar e orgânicos); a intenção de treino aparece só na visão de IA.
- O que mudou: H2 "Para que serve", "Treino tabata de 20 ou 30 minutos" (autocompletar e outras pesquisas: 20, 30, 40 min, 4 minutos) e "Tabata para iniciantes"; H3 de exercícios (corpo todo, pernas, abdominal, com equipamento); música e cronômetro; corrida e esteira; todos os dias. FAQ +4 (calorias em 20 minutos, todos os dias, massa muscular, música). `updatedAt` 2026-11-16. Título mantido (já cobre "o que é", "como fazer" e "emagrece").
- Fora: Tabata Amaral (pessoa), "antes e depois" (promessa), "pdf", "crossfit" (marca), "4 exercícios para perder barriga" (promessa de gordura localizada), "método 12-3-3-30" (já tem `caminhada-na-esteira-inclinada`), efeito afterburn/EPOC da visão de IA (sem fonte checada).
- Fora do crucifixo e do tabata, conferidos no acervo (regra nova de pauta): vale artigo só "efeito afterburn / EPOC" (em `docs/seo/pauta.md`). Viram seção de artigo existente: "4 exercícios para perder barriga" → `exercicio-para-perder-barriga`; "12-3-3-30" → `caminhada-na-esteira-inclinada`; "crossfit" → `crossfit-emagrece`. Não cabem: Tabata Amaral, "smart fit", "gif", "pdf", "antes e depois", "parte interna das costas" (promessa estética).

## 2026-11-16 — Artigo novo da pauta: efeito afterburn (EPOC)

- Primeiro artigo saído de `docs/seo/pauta.md`. SerpApi, celular, São Paulo: "efeito afterburn", "epoc exercicio", "continua queimando calorias depois do treino" (visão de IA da terceira em duas etapas). Evidência: `docs/seo/serp/efeito-afterburn-epoc-2026-11-16.json`.
- Canibalização: nenhum slug ou título com afterburn/EPOC; EPOC só aparecia de passagem em artigos de HIIT e emagrecimento.
- Fontes pelo PubMed (E-utilities): LaForgia 2006 (6 a 15%), Børsheim & Bahr 2003, Panissa 2021 (USP, kJ convertidos para kcal), Schuenke 2002 (38 h, 7 homens). A visão de IA cita Unicamp e IL-6: não entrou (não verificado).
- Ferramenta: link para a Calculadora de Déficit (`ARTIGOS_COM_LINK_DEFICIT`).
- Fora, conferido no acervo: vale artigo "treino metabólico", "fome depois do treino" e "zona fat burn" (pauta 2 a 4). Viram seção de artigo existente: "7 exercícios para perder barriga" → `exercicio-para-perder-barriga`; "quantas calorias queimar por treino" → `exercicio-que-mais-queima-calorias`; "quantas vezes por semana academia" → artigo de frequência de treino. Não cabem: "o que é burn" (vago), "o que tomar depois do treino para dar energia" (alimentação/suplemento), "efeitos do exercício físico" (genérico), "30 min afterburn workout" (vídeo em inglês).

## 2026-11-16 — Artigos novos da pauta: graviton e air bike

- Itens 1 e 2 de `docs/seo/pauta.md`. SerpApi, celular, São Paulo: "graviton", "graviton academia", "air bike" (visão de IA em duas etapas), "air bike emagrece". Evidência: `docs/seo/serp/graviton-air-bike-2026-11-16.json`.
- Graviton: H2 do PAA e do autocompletar (para que serve, o que é, como usar, qual músculo, pegadas aberta/fechada/neutra/pronada/supinada, "quanto mais peso mais leve", substituição, perna/glúteo, tríceps). Comparador graviton x puxada; `barra-fixa-assistida` passa a apontar para `graviton` no mapa de treino.
- Air bike: H2 do PAA e do autocompletar (o que é, diferença para a ergométrica, calorias, emagrece, músculos, como usar, treino, esteira, elíptico). Calorias pela escada de watts da ergométrica do site (Compêndio de 2011, a mesma da Calculadora de Bicicleta, embutida). A visão de IA fala em "até 750 calorias em 30 minutos": não entrou como fato; o texto mostra que exigiria cerca de 20 MET.
- Fora, conferido no acervo: vale artigo "nomes dos aparelhos de academia" (pauta 10). Viram seção: barra fixa para que serve → `como-fazer-barra-fixa`; pedalar 30 min e minutos de bike para barriga → `bicicleta-emagrece`; air bike no CrossFit → `crossfit-emagrece`. Não cabem: gráviton da física e da Marvel ("O Graviton foi provado?"), marcas de air bike (Assault, Gallant, Kikos, Movement, Schwinn, Oneal, Fokus, Brave, WCT), valor, usada, profissional (compra), graviton valor.
- Capas: uma ilustração do Kairogen (1 crédito) com as duas cenas, recortada para cada capa; título, ícones e logo montados no padrão.

## 2026-11-16 — Rotina diária (dia 1): pão com ovo e pipoca

- Primeiro dia da rotina de 2 revisões por dia (AGENTS.md). Uma busca principal por artigo, celular, São Paulo: "pão com ovo engorda" e "pipoca engorda". Evidência em `docs/seo/serp/`.
- `pao-com-ovo-engorda`: o artigo já cobria quase tudo (à noite, manhã, janta, frito, integral, calorias, na dieta). +2 FAQ: dois pães com ovo (432 kcal) e 2 ovos por dia (com link para `quantos-ovos-por-dia`). Fora: "dieta do ovo, quantos quilos em 3 dias" (promessa); "o que comer à noite para matar a fome" já tem `o-que-comer-a-noite-para-nao-engordar`, linkado.
- `pipoca-engorda`: H2 "Pipoca engorda mais que arroz ou pão?" (PAA, TACO por porção) e "Como fazer pipoca para não engordar" (PAA e autocompletar: azeite, sem óleo, sal, sazon, de saco); +4 FAQ (arroz, pão, como fazer, 100 g). A visão de IA diz "30 a 32 kcal por xícara" e "balde de cinema passa de 500 kcal": não entraram (sem fonte checada).
- Nada novo para a pauta: o que ficou de fora era promessa, navegação ("google") ou já tem artigo.

## 2026-11-16 — Artigo novo da pauta: macarrão engorda

- SerpApi, celular, São Paulo: "macarrão engorda" (busca principal só). Evidência: `docs/seo/serp/macarrao-engorda-2026-11-16.json`.
- H2 e FAQ do autocompletar, PAA e outras pesquisas: calorias, mais que arroz (cru com cru: 371 x 358), acompanhamentos (sardinha, ovo, carne moída, alho e óleo, feijão), à noite, quantos quilos, 2 pratos, integral e de arroz, miojo. A TACO não tem macarrão comum cozido nem integral; conta pelo peso cru.
- A visão de IA diz "prato cozido com água e sal ≈ 200 kcal" e "molho branco leva a 400": não entraram (sem fonte); a tabela de acompanhamentos dá os números pela TACO.
- Fora, conferido no acervo e no Planejador: vale artigo "miojo engorda" (8.100) e "pão / pão francês engorda" (4.400 + 1.900), na pauta. Vira seção: "sopa de macarrão engorda" (390). Não cabe: "o que comer à noite para matar a fome" (já tem artigo, linkado).
- Sem capa: Kairogen sem crédito; anotado em "Capas pendentes".

## 2026-11-16 — Artigos novos da pauta (musculação primeiro): treino metabólico e nomes dos aparelhos

- Pedido do Montinho: "quero que crie primeiro os que falam de musculação". SerpApi, celular, São Paulo: "treino metabólico" e "aparelhos de academia nomes". Evidência: `docs/seo/serp/metabolico-aparelhos-2026-11-16.json`. Planejador: "treino metabolico" 3.600, "aparelhos de academia nomes" 3.600, "treino tensional" 90.
- `treino-metabolico`: o que é, metabólico x tensional (autocompletar e outras pesquisas), para que serve, emagrece, como montar na academia e em casa, exemplo pronto, x HIIT e funcional. Fonte: Schoenfeld 2010 (PubMed) e as do descanso. Calculadora de Descanso embutida (registro incluído no teste de cobertura). A visão de IA fala de "afterburn por horas": entrou corrigido, com link para `efeito-afterburn-epoc`.
- `aparelhos-de-academia-nomes`: tabelas por grupo (perna e glúteo, peito, costas, ombro e braço, cardio), pesos livres, mais usados, como usar, cada aparelho com link para o artigo de execução. Sem ferramenta.
- Fora: "afinar o braço" e "perder barriga" (promessa de gordura localizada, respondida no texto com link); "dieta metabólica, cardápio" (dieta, não cabe); "nomes e fotos/pdf" (material para baixar); "academia ao ar livre" (12.100, vira seção de `treino-ao-ar-livre-estruturado`); "aparelhos completos" e "profissional" (compra, seção de `academia-de-condominio-quais-aparelhos-comprar`); "gym" (navegação).
- Sem capa: Kairogen sem crédito; os dois em "Capas pendentes".

## 2026-11-17 — Artigos novos da pauta (musculação): supino na máquina e abdominal supra

- Itens M1 e M2 (exercícios do cadastro sem artigo; Planejador: "supino maquina" 90.500, "abdominal supra" 74.000). SerpApi, celular, São Paulo; a página de "abdominal supra" deu 503 na primeira tentativa e foi repetida uma vez. Evidência: `docs/seo/serp/supino-maquina-abdominal-supra-2026-11-17.json`.
- `supino-na-maquina`: para que serve, como fazer e ajustar o banco, pegada neutra x pronada, tipos (sentado, articulado, convergente, deitado, inclinado), x Smith, máquina x barra x halteres, erros, séries. Comparador supino na máquina x supino reto; `supino-maquina` e `supino-inclinado-maquina` passam a apontar para o artigo no mapa.
- `abdominal-supra`: o que trabalha (mesma linha de `abdomen-inferior-exercicios`: um músculo só, ênfase regional), como fazer, supra x infra, variações (solo, peso, polia, máquina, declinado, bola), erros, substitutos, perde barriga, diástase (com link e cautela), séries. Comparador supra x infra.
- Fora: "abdominal oblíquo" (27.100, vale artigo, M3a); "abdominal supra TAF" (70, pauta de baixo volume, só com edital); "supino em casa / sem máquina" (vira seção de `treino-de-peito-em-casa`); "supino halter" e "supino inclinado" já têm artigo.
- Sem capa: Kairogen sem crédito; os dois em "Capas pendentes".

## 2026-11-17 — Artigos novos da pauta (musculação): rosca inversa e abdominal oblíquo

- Itens M3 e M3a (Planejador: "rosca inversa" 27.100, "abdominal obliquo" 27.100). SerpApi, celular, São Paulo: "rosca inversa" e "abdominal oblíquo". Evidência: `docs/seo/serp/rosca-inversa-obliquo-2026-11-17.json`. Nenhuma das duas trouxe "Outras pessoas pesquisaram".
- Formato: os orgânicos são quase todos vídeo (YouTube, shorts) e páginas de exercício com animação; a visão de IA cita Tua Saúde, TotalPass e vídeos (rosca) e só Instagram, YouTube e Facebook (oblíquo). Texto sozinho tende a entrar atrás dos vídeos; o lead e a primeira seção respondem direto (o que é, qual músculo, como fazer).
- `rosca-inversa`: H2 e FAQ do autocompletar e do PAA (para que serve, qual músculo, barra reta, barra W, halteres, polia/cross/cabo, unilateral, diferença para direta e martelo, como substituir, em pé ou sentado). Comparador rosca inversa x martelo; `rosca-inversa` e `rosca-inversa-polia` passam a apontar para o artigo no mapa. "Prevenção de lesões" (visão de IA) não entrou como fato.
- `abdominal-obliquo`: função (PAA), como fazer no solo, variações do autocompletar (alternado, unilateral, cruzado, toque nos pés, bicicleta, halter/peso, polia e polia alta, máquina, banco romano, lateral), prancha lateral, engrossa a cintura (mesma linha de `treino-para-cintura-fina`), gordura localizada, "3 melhores abdominais" e "qual substitui" (FAQ). Comparador abdominal bicicleta x rotação de tronco.
- Fora: "21 tipos de exercícios abdominais" (vira seção de `abdomen` ou `treino-de-abdomen-em-casa`); "rosca inversa com rotação", "com corda deitado" e "em inclinação com um braço" (variações raras de orgânico, não cabem); "abdominal bicicleta" já é M7 e "rosca de punho" já é M14 na pauta.
- Sem capa: Kairogen sem crédito; os dois em "Capas pendentes".

## 2026-11-17 — Rotina diária (dia 2): manga e melancia

- Próximos da fila de "Revisões pendentes". SerpApi, celular, São Paulo: "manga engorda" (visão de IA em duas etapas) e "melancia engorda". Evidência: `docs/seo/serp/manga-melancia-2026-11-17.json`.
- Concorrência fraca: em "manga engorda" os orgânicos são quase todos posts de Instagram de nutricionistas, mais Catraca Livre e Mossoró Notícias; em "melancia engorda", Facebook, Pinterest, Instagram, YouTube e portais de notícia. A visão de IA de manga cita só Instagram e Mossoró Notícias; a de melancia, Minha Vida, Tua Saúde, MundoBoaForma e vídeos. As duas respondem "não" na primeira frase e dão kcal por 100 g; os leads já fazem isso, com TACO.
- `manga-engorda`: H2 "Manga incha a barriga?" (PAA) e "Estou de dieta: posso comer uma manga inteira?" (PAA, com o sal do autocompletar); +4 FAQ (inteira, com sal, inchaço, 5 frutas menos calóricas do PAA, pela TACO). A visão de IA diz "50 a 60 kcal"; o texto mantém os valores por tipo da TACO. "Combine com iogurte ou proteína" não entrou (orientação alimentar é do nutricionista).
- `melancia-engorda`: H2 "Tabela nutricional da melancia" (PAA), "Suco de melancia engorda? Pode tomar todo dia?" (PAA) e "Melancia engorda a barriga?" (autocompletar); frutas mais calóricas (PAA) na seção de comparação; "se comer muito" com 1 kg; +5 FAQ (barriga, tabela, suco, fruta mais calórica, gravidez). "Índice glicêmico alto, carga baixa" (visão de IA) não entrou sem fonte checada.
- Fora: "laranja ajuda a emagrecer" vale artigo (pauta 4b, série engorda); "banana ajuda a emagrecer" já tem `banana-engorda`; "quantas calorias tem uma manga" já está coberta. Não cabem: "manga ajuda a soltar o intestino" (saúde intestinal, fora do serviço), "perder 5 kg em 1 semana" (promessa), "3 frutas que devemos comer todos os dias" (sem fonte que nomeie três), "manga engorda cavalo" (animal), "manga engorda mais que pizza" (a TACO não tem pizza).
- Título e descrição: mantidos; nenhuma proposta (os termos do autocompletar, "à noite" e "na dieta", já estão nos títulos).

## 2026-11-18 — Página de Alphaville: diagnóstico (sem mudança no texto ainda)

- SerpApi, celular, Barueri: "personal trainer alphaville". Evidência: `docs/seo/serp/personal-trainer-alphaville-2026-11-18.json`. Sem visão de IA e sem outras pesquisas; mapa com Manuela Mergian, Ramires Ironberg e Sergio Filho; orgânicos fracos (Facebook, Instagram, diretórios).
- Search Console (30 dias, buscas "personal … alphaville"): a home recebe 115 impressões (posição ~9); `/personal-trainer-alphaville`, 2. Home e página disputam o termo; o Google escolheu a home.
- Propostas enviadas ao Montinho (esperando aprovação): página dedicada vira "planos e valores" (título novo) e descrição sem "na sua academia"; home reforçada com Alphaville; conferir o link do Perfil da Empresa.
- Autocompletar e PAA fora do tema: "mulher", "ironberg", "bruna trindade", "personal gym", Bruna Marquezine, salário nos EUA, quantos personais no Brasil. Nada para a pauta.

## 2026-11-18 — "Viram seção ou FAQ" (primeiros 2 itens da regra nova)

- Regra de 18/11 (AGENTS.md): 2 itens da seção 2 da pauta por dia, sem busca nova no SerpApi.
- Prancha lateral (27.100, o maior): não aplicada como seção; movida para "Artigos novos" (M3b). É exercício com id no cadastro e volume de artigo próprio, como o abdominal oblíquo.
- `batata-doce-emagrece` ("batata doce engorda?", 12.100): H2 "Batata-doce engorda?" com tabela por porção (TACO: cozida 76,8 kcal e 18,4 g de carboidrato em 100 g; inglesa cozida 51,6; arroz cozido 128) e FAQ. O "em excesso" virou subseção, com 384 kcal em 500 g pela TACO no lugar de "~400".
- `treino-ao-ar-livre-estruturado` ("academia ao ar livre", 12.100): H2 "Academia ao ar livre: como usar os aparelhos da praça" (aparelhos mais comuns, como usar, o que trabalham, progressão e cuidados) e FAQ. Sem número sem fonte.

## 2026-11-18 — "Viram seção ou FAQ" (itens 3 e 4)

- Volumes do Planejador (Brasil) consultados para ordenar a seção 2: "tipos de abdominais" 6.600, "aparelhos de academia completa" 2.900, "fat burn" 1.000, "air bike crossfit" 720, "supino em casa" 210, "para que serve a barra fixa" 40, "hernia de disco jiu jitsu" 10; sem volume para os demais.
- `treino-de-abdomen-em-casa` ("tipos de abdominais", do PAA de "abdominal oblíquo"): H2 com os 4 grupos (enrolar, elevar as pernas, girar, resistir), exemplos e links para supra, infra, oblíquo e prancha; FAQ. Entrou aqui porque `abdomen` é página do mapa de treino, não artigo.
- `academia-de-condominio-quais-aparelhos-comprar` ("aparelhos de academia completa", do PAA de "aparelhos de academia nomes"): H2 com as 5 áreas de uma academia completa e o que o condomínio precisa de cada uma, link para `aparelhos-de-academia-nomes`; FAQ.

## 2026-11-18 — "Viram seção ou FAQ" (itens 5 e 6)

- `zonas-de-frequencia-cardiaca` ("fat burn", 1.000, do PAA de "efeito afterburn"): FAQ "O que é fat burn?" e o termo na seção "Zona para queimar gordura" (é a zona 2 do painel; proporção não é total).
- `crossfit-emagrece` ("air bike crossfit", 720, do autocompletar de "air bike"): H2 "Air bike no CrossFit" (como aparece no WOD, o número do monitor é estimativa, ritmo) e FAQ; link para `air-bike`. Sem número de calorias novo (o artigo `air-bike` já traz as contas pelo Compêndio).

## 2026-11-18 — "Viram seção ou FAQ" (itens 7 e 8)

- `treino-de-peito-em-casa` ("supino em casa", 210, das outras pesquisas de "supino na máquina"): H2 "Supino em casa: como fazer sem banco e sem barra" (supino no chão, press no elástico, flexão com carga) e FAQ; link para `supino-na-maquina`.
- `como-fazer-barra-fixa` ("para que serve a barra fixa", 40, do PAA de "graviton academia"): H2 "Para que serve a barra fixa?" e FAQ; links para `forca-de-pegada-e-antebraco` e `graviton`.

## 2026-11-18 — "Viram seção ou FAQ" (itens 9 e 10)

- `beneficios-do-muay-thai` (pauta de lutas): as desvantagens já tinham seção e FAQ; entrou "Em quanto tempo o muay thai define o corpo?" (subseção e FAQ), sem prazo inventado, com o estudo de 5 semanas que o artigo já cita (Ouergui 2014).
- `exercicio-para-perder-barriga` (PAA do tabata e do EPOC: "4 ou 7 exercícios"): H2 com a lista explicada (força primeiro, cardio e core como complemento) e FAQ. Corrigido de passagem o CTA "plano de treino e alimentação" (regra "não passa dieta").
- Pulado na ordem: "ganhar 1 kg de músculo em 1 mês" (precisa de fonte para taxa de ganho; fica para um dia com pesquisa no PubMed).


## 2026-11-18 — Medição de 28 dias das trocas de 21/10 (Gaviões, Bluefit Tamboré, condomínio)

GSC pelo Supermetrics, 21/10 a 17/11 (28 dias), contra 90 dias até 20/10.

| Página | Antes (90 dias) | Depois (28 dias) | Leitura |
|---|---|---|---|
| `academia-gavioes-alphaville` | 843 impr. (9,4/dia), 0 cliques, pos. 11,6 | 1.248 impr. (44,6/dia), 0 cliques, pos. 12,3 | Impressões ×4,7; clique continua zero; posição no começo da 2ª página |
| `bluefit-tambore` (nova) | "bluefit tambore" caía em `bluefit-barueri` (~101 impr./90 dias, pos. ~11) | 565 impr., 1 clique, pos. 8,9; "bluefit tambore/tamboré/tambores" = 169 impr. aqui, pos. ~9,5, e só 9 em `bluefit-barueri` | A busca migrou para a página nova, na 1ª página |
| `academia-de-condominio-quais-aparelhos-comprar` (nova) | ~44 impr./90 dias, pos. 34 a 71 (página antiga) | 169 impr., 0 cliques, pos. 26,5; buscas de condomínio divididas com `academia-em-condominio-como-aproveitar` | Subiu, mas as duas páginas disputam as mesmas buscas |

Recomendação enviada ao Montinho: manter as três. Gaviões: o clique não subiu, mas o título antigo também tinha zero e a página está na posição 12; voltar não resolve. Condomínio: separar as duas páginas por intenção.


## 2026-11-18 — Ferramenta nova: calculadora de preço de personal trainer (Alphaville e região)

Página: `/ferramentas/calculadora-preco-personal-trainer-alphaville`. Motor: `lib/preco-personal.ts`. Teste: `scripts/preco-personal-test.ts`.
Evidência: `docs/seo/serp/calculadora-preco-personal-alphaville-2026-11-18.json` (SerpApi, celular, Barueri). 3 buscas + 3 autocompletar curtos + 2 visões de IA em duas etapas (uma devolveu erro) = 11 da cota.

**Formato (decidido pela pesquisa).** "calculadora preço personal trainer" não tem nenhuma calculadora de preço para o aluno na primeira página: só ferramenta para o profissional (calcularapido, Gymkee, PersonalGO), PDF do Scribd e Pinterest. Em "quanto custa personal trainer alphaville", a visão de IA faz ela mesma um "cálculo rápido de custo mensal" e termina perguntando frequência, local e objetivo, que são as entradas de uma calculadora. Logo: ferramenta, com tabela por frequência no texto.

**Visão de IA.** Aparece nas buscas de preço em Alphaville. Abre com um parágrafo de faixa (aula avulsa R$ 100 a 250; pacote de 2 a 3 vezes R$ 500 a 1.500), depois lista por modalidade e a conta mensal. Cita `montinhopersonal.com.br` (o artigo `quanto-custa-personal-trainer-alphaville` e outra página), `personalporperto.com.br`, um site de personal da região e um diretório. O lead e o primeiro H2 da ferramenta respondem do mesmo jeito: faixa em negrito na primeira frase, com a origem declarada.

**Concorrentes (fracos).** PedeGás (3 resultados de orçamento por cidade), Guis, Scribd, Pinterest e duas páginas que abrem como "Página Indisponível". O site aparece nessas buscas com páginas que não respondem preço (24 Wellness, NitroGym, Gênesis 1, Iguatemi, "Treinador Particular Alphaville"), e não com o artigo de preço. Há mapa com 3 perfis de personal: a busca também é local.

**O que cada intenção mudou.**

| Tipo | Busca | Entrou? | Onde / por quê |
|---|---|---|---|
| Autocompletar | quanto custa personal trainer por mês / mensal | ✅ | H2 da tabela por frequência e FAQ |
| Autocompletar | quanto custa personal trainer particular | ✅ | "Aula avulsa ou pacote mensal?" |
| Autocompletar | quanto custa um personal trainer em média | ✅ | FAQ "Existe um preço médio…?" (não existe pesquisa; a página não usa "média") |
| Autocompletar | quanto custa personal trainer online | ✅ | H2 do online e formato "Online" na ferramenta |
| Autocompletar | quanto custa personal trainer na smart fit | ❌ | outra academia, sem fonte oficial da regra; vira FAQ de `personal-online-smart-fit` se houver fonte |
| Autocompletar | personal trainer alphaville sp / personal alphaville | ✅ | recorte Alphaville da ferramenta e título |
| Autocompletar | personal trainer mulher alphaville | ❌ | já existe `personal-trainer-feminino-alphaville` |
| Autocompletar | personal trainer ironberg alphaville | ❌ | guia `ironberg-alphaville`; atendimento lá não é confirmado |
| Autocompletar | bruna trindade personal trainer alphaville; personal gym alphaville | ❌ | pessoa e marca |
| PAA | Quanto custa treinar com personal? | ✅ | lead, primeiro H2 e FAQ |
| PAA | Quanto custa um personal trainer 3 vezes por semana? | ✅ | tabela por frequência e FAQ |
| PAA | Quanto tempo dura uma aula com personal trainer? | ✅ | FAQ e lista "o que perguntar" (sem número: a referência não distingue duração) |
| PAA | Vale a pena pagar um personal trainer? | ❌ | pergunta de decisão, não de conta; vai para a pauta como artigo |
| PAA | Qual é o melhor personal trainer online? | ❌ | ranking de pessoas |
| PAA | Quanto ganha um personal trainer com consultoria online? | ❌ | intenção de quem quer ser personal |
| Visão de IA | faixa por aula e por mês; conta de 3 vezes por semana; mensalidade da academia à parte | ✅ | lead, tabela, "o que muda no preço" |
| Visão de IA | faixa por experiência do profissional | ❌ | a referência não distingue experiência; dito nos limites |
| Outras pesquisas | (não vieram em nenhuma das 3 buscas) | — | — |

**De onde vem cada faixa.** Todas são referência editorial do Personal por Perto (estimativa por perfil de cidade, sem amostra), consultada em 18/11/2026: Alphaville avulsa R$ 100 a 250, pacote de 2 a 3 vezes R$ 500 a 1.500, online R$ 220 a 550; Barueri R$ 90 a 220, R$ 450 a 1.300, R$ 200 a 500; Santana de Parnaíba R$ 90 a 220, R$ 450 a 1.300, R$ 190 a 500. Tamboré e centro de Barueri usam Barueri; Aldeia da Serra usa Santana de Parnaíba; a tela avisa. 1, 4 e 5 vezes por semana são extrapolação (pacote ÷ 11 × aulas do mês). O site não tem preços coletados em campo; taxa de condomínio ou de academia ficou fora por falta de fonte oficial.

**Pendência aberta.** O artigo `quanto-custa-personal-trainer-alphaville` traz faixas diferentes (R$ 120 a mais de R$ 600 por sessão), sem fonte. Entrou só o link para a ferramenta; alinhar os números é revisão do artigo (fila de revisões).

**Decisões.** URL sem barra final, como o resto do site. Sem `FECHAMENTO_COMPARACAO` (o texto fala de previsão do corpo, não de preço); a ponte para o WhatsApp vem depois do resultado. Título e descrição são de página nova: a linha de base do GSC é zero em 18/11.

**Ajuste no mesmo dia (18/11), a pedido do Montinho.** A aula dentro do pacote presencial deixou de ser derivada da referência do Personal por Perto e passou a ser a faixa informada por ele: R$ 50 a 300 em Alphaville, Tamboré e Aldeia da Serra; R$ 40 a 250 em Barueri e Santana de Parnaíba. A faixa mensal agora é aula no pacote × aulas do mês para qualquer frequência (acabou a extrapolação por ÷ 11). Aula avulsa e online continuam na referência editorial do Personal por Perto, com o aviso de fallback só para essas duas. A tela rotula cada origem. Ponto em aberto: em Alphaville o teto da aula no pacote (R$ 300) fica acima do teto da avulsa (R$ 250), porque as duas faixas vêm de origens diferentes; o texto diz que elas se sobrepõem.

**Segundo ajuste (18/11), a pedido do Montinho.** Online: piso de R$ 110 por mês em todos os locais (informado por ele); o teto continua o da referência editorial (R$ 550 em Alphaville, R$ 500 em Barueri e Santana de Parnaíba). No formato online a ferramenta não mostra mais a escolha de vezes por semana.

**Terceiro ajuste (18/11), a pedido do Montinho.** Aula avulsa em Alphaville: R$ 100 a 350, informada por ele (antes R$ 100 a 250, da referência editorial). Resolve a sobreposição com o teto da aula no pacote (R$ 300). Tamboré, Aldeia da Serra, Barueri e Santana de Parnaíba seguem com a avulsa da referência (R$ 90 a 220).

**Quarto ajuste (18/11), a pedido do Montinho.** Aula avulsa de R$ 100 a 350 também em Tamboré e Aldeia da Serra (informada por ele). Barueri e Santana de Parnaíba seguem com a avulsa da referência (R$ 90 a 220).


## 2026-11-18 — Ferramenta nova: academias com diária e aula experimental em Alphaville

Página: `/ferramentas/academias-com-diaria-e-aula-experimental-alphaville`. Dados: `lib/diaria-experimental.ts`. Teste: `scripts/diaria-experimental-test.ts`.
Evidência: `docs/seo/serp/academias-diaria-aula-experimental-alphaville-2026-11-18.json` (SerpApi, celular, Barueri). 3 buscas + 3 autocompletar = 6 da cota. A visão de IA de "aula experimental academia alphaville" veio só com o token e não foi buscada.

**Decisão do Montinho (18/11).** O Guia Fitness Alphaville, outro site dele, já tem uma ferramenta sobre o mesmo assunto. Ele quer as duas: "a ideia é ter vários sites disputando a 1ª página". Texto e estrutura daqui são próprios; a página cita o Guia como quem fez a conferência.

**Formato.** As três buscas trazem mapa (busca local) e nenhuma ferramenta nem página que responda "quem tem diária". A lista filtrável com fonte e data é o que falta.

**Concorrentes (muito fracos).** Webnode de uma academia, páginas de Facebook e Instagram, subdomínios de automação (n8n) que abrem em branco, portal de agendamento (hubfit), Wellhub de outro bairro, diretórios (fitfit, fitclick, academiasbr, dailysweat). O site já aparece em "day use academia barueri" com o guia de academias perto da estação.

**Visão de IA.** Não apareceu nas buscas de diária e de day use. Em "aula experimental academia alphaville" existe, mas veio só o token. Sem resposta pronta do Google, o lead e o primeiro H2 respondem direto: quem tem, quanto custa e como pagar.

**O que cada intenção mudou.**

| Tipo | Busca | Entrou? | Onde / por quê |
|---|---|---|---|
| Autocompletar | academia diária perto de mim / barata | ✅ | lista por bairro, com preço quando publicado, e filtro "só com preço confirmado" |
| Autocompletar | aula experimental academia como funciona | ✅ | H2 "Aula experimental: como funciona e quem oferece" e FAQ |
| Autocompletar | aula experimental academia paga | ✅ | FAQ "Aula experimental em academia é paga?" |
| Autocompletar | aula experimental / day use academia smart fit | ✅ (parcial) | FAQ e "O que ficou fora da lista": não confirmada em fonte oficial |
| Autocompletar | day use academia six | ✅ | a SIX entra como visita guiada (não é treino) |
| Autocompletar | diária / day use academia gaviões, bluefit | ❌ | sem fonte oficial conferida; não entra sem fonte |
| Autocompletar | aula experimental academia lei | ❌ | pergunta jurídica; precisa de fonte legal |
| Autocompletar | day use academia significado | ✅ | "Como funciona a diária" explica os nomes (diária, day use, aula avulsa, drop in) |
| Autocompletar | cidades (Curitiba, Recife…), marcas de fora (Ultra, Pratique, Panobianco, Evolve, Sesc, "da Virgínia") | ❌ | fora da região ou marca sem unidade conferida |
| PAA | Como funciona a diária na academia? | ✅ | H2 e FAQ |
| PAA | Quanto custa uma aula avulsa na academia? | ✅ | FAQ, com os três casos conferidos |
| PAA | É obrigatório ter aula experimental na academia? | ❌ | pergunta jurídica; precisa de fonte legal |
| PAA | Qual é a academia mais cara de Alphaville? | ❌ | cabe em `quanto-custa-academia-em-alphaville` |
| PAA | Qual é mais barato, Gympass ou TotalPass? | ❌ | comparação de convênios; outro tema |
| PAA | Existe academia 24 horas…? / Qual a academia mais famosa de São Paulo? / calistenia, Ibirapuera, teste ergométrico, lugares para ir | ❌ | fora do tema |
| Outras pesquisas | 24 wellness alphaville; academia 24 wellness | ❌ | sem oferta de diária conferida; o site já tem o guia da 24 Wellness |

**De onde vêm os dados.** Fonte oficial de cada academia, conferida pelo Guia Fitness Alphaville: NitroGym Tamboré (day use R$ 90, 18/11), Ironberg (aula avulsa na recepção, valor só na unidade, 18/11), BlackSheep (drop in R$ 75 na tabela da rede e aula experimental por WhatsApp, 13/11), CrossFit Barueri (aula experimental grátis, 18/11), G13 (aula experimental grátis, 17/11), Tecfit (treino experimental, 18/11), SIX e Fábrica Premium (visita agendada, 18/11). Arena 18: aula experimental gratuita com o Montinho (informação dele, já publicada no site). **Limite:** os sites das academias não abrem no ambiente desta sessão; não houve segunda checagem aqui. Smart Fit (passe diário) e Scelta ficaram fora por estarem "a confirmar".

**Links internos.** Guias `nitrogym-alphaville`, `ironberg-alphaville` e `smart-fit-alphaville` (uma frase antes de "Leia também", sem `updatedAt`), `/academias-alphaville` e `/academia-ideal-alphaville`.

**Título e descrição (página nova; linha de base do GSC zero em 18/11).** "Academia com Diária e Aula Experimental em Alphaville" / "Quer treinar hoje ou testar antes de assinar? Veja as academias de Alphaville e região com diária, aula avulsa e aula experimental, com preço, regra e fonte."

**Ajuste no mesmo dia (18/11), a pedido do Montinho.** Só a Arena 18 mostra preço (aula experimental grátis com ele). Todas as outras ofertas aparecem como "Valor a consultar", inclusive as que a fonte publicava (day use da NitroGym, drop in da BlackSheep, aula experimental grátis do CrossFit Barueri e da G13). Saíram o filtro "só com preço confirmado" e a conta de idas no mês, que dependiam do preço; texto e FAQ deixaram de citar valores.


## 2026-11-18 — Revisão diária: `feijao-engorda` e `pao-de-queijo-engorda`

Evidência: `docs/seo/serp/feijao-pao-de-queijo-2026-11-18.json` (SerpApi, celular, São Paulo). 2 buscas + 2 autocompletar + 2 visões de IA em duas etapas = 6 da cota. Sem busca secundária: as duas principais vieram com PAA e visão de IA.

**Formato.** Primeira página sem ferramenta e sem mapa: texto. Concorrentes fracos nas duas: Instagram, Facebook, Dailymotion e portais genéricos em "feijão engorda"; Receitas Globo, dieta.ai, Jornal da Franca e Liv Up em "pão de queijo engorda".

**Visão de IA.** Feijão: abre com "Mito. O feijão não engorda", lista (calorias por 100 g, saciedade, um estudo da UFMG, nutrientes) e "o que pode fazer engordar" (preparo e porção); cita Metrópoles, Vitat, Terra, Growth, Coperaguas. Pão de queijo: "não engorda sozinho, mas é calórico", calorias por unidade de 50 g, problema da porção (4 ou 5 unidades), como incluir; cita Dieta.AI, Globo, Jornal da Franca, Liv Up. Os dois artigos já abrem do mesmo jeito (resposta + número da TACO); não citam o site.

**feijao-engorda — o que mudou** (`updatedAt` 18/11): H2 "Quantas colheres de arroz e feijão?" com tabela de medidas do IBGE (colher de sopa, escumadeira, concha, 4 colheres) e calorias da TACO; FAQ "Quantas colheres de arroz e feijão posso comer para emagrecer?" (sem número prescrito: a quantidade é com o nutricionista) e "Feijão engorda mais que arroz?".

| Tipo | Busca | Entrou? | Onde / por quê |
|---|---|---|---|
| Autocompletar | feijão engorda muito / ou não / ou emagrece / na dieta / a pessoa | ✅ | já respondidos no lead e no FAQ "Feijão emagrece?" |
| Autocompletar | feijão engorda mais que arroz | ✅ | FAQ nova (antes só "Engorda mais arroz ou feijão?") |
| Autocompletar | feijão engorda à noite | ✅ | já tinha H2 |
| Autocompletar | feijão engorda mulher | ❌ | não há diferença por sexo com fonte |
| PAA | Quantas colheres de arroz e feijão devo comer para emagrecer? | ✅ | H2 e FAQ novas, sem prescrever quantidade |
| PAA | O arroz branco engorda? | ✅ | já linkado para `arroz-engorda` |
| PAA | O que comer à noite para matar a fome e não engordar? | ✅ | já linkado para `o-que-comer-a-noite-para-nao-engordar` |
| PAA | Como fazer feijão para quem tem gastrite? | ❌ | receita e condição de saúde: com médico ou nutricionista |
| Visão de IA | estudo da UFMG sobre feijão e obesidade | ❌ | não localizado em fonte primária nesta sessão |
| Outras pesquisas | (não vieram) | — | — |

**pao-de-queijo-engorda — o que mudou** (`updatedAt` 18/11): H2 "2 ou 3 pães de queijo engordam?" com tabela de 1, 2, 3 e 5 unidades médias (TACO; 40 g é exemplo nosso) e H2 "Comer pão de queijo todo dia ou à noite engorda?"; FAQ "2 ou 3 pães de queijo engordam?", "Comer pão de queijo todo dia engorda?" e "Pão de queijo à noite engorda?".

| Tipo | Busca | Entrou? | Onde / por quê |
|---|---|---|---|
| Autocompletar | engorda muito / ou não / ou emagrece / na dieta / ou é saudável | ✅ | lead e FAQ existentes |
| Autocompletar | engorda mais que pão francês | ✅ | já tinha H2 e tabela |
| Autocompletar | quantas calorias | ✅ | já tinha tabela por tamanho |
| Autocompletar | se comer todo dia; à noite | ✅ | H2 e FAQ novas |
| Autocompletar | 3 pão de queijo engorda | ✅ | H2 e FAQ novas (tabela por quantidade) |
| Autocompletar | no café da manhã | ✅ | já tinha H2 |
| Autocompletar | engorda a barriga | ✅ (parcial) | coberto pela lógica do total do dia; sem seção própria |
| PAA | Quem está de dieta pode comer pão de queijo? / Quantos pães de queijo posso comer por dia? / O que engorda mais, pão francês ou pão de queijo? | ✅ | já tinham FAQ |
| PAA | O que comer à noite para matar a fome e não engordar? | ✅ | link existente |
| Outras pesquisas | Pão de queijo engorda mais que pão francês; 2 e 3 pão de queijo engorda; calorias 1 unidade | ✅ | H2 novo por quantidade; os outros já cobertos |
| Visão de IA | versão caseira com ricota ou queijo minas | ❌ | receita; fora do que o site prescreve |

**Propostas de título (esperam aprovação; nada trocado).**
- feijão — ATUAL: "Feijão Engorda? Calorias por Concha, com Arroz e à Noite" / PROPOSTA: "Feijão Engorda ou Emagrece? Calorias por Concha e com Arroz" / MOTIVO: "ou emagrece" e "ou não" estão no topo do autocompletar; "à noite" segue no texto e no FAQ.
- pão de queijo — ATUAL: "Pão de Queijo Engorda? Calorias por Unidade e no Café" / PROPOSTA: "Pão de Queijo Engorda? Calorias de 1, 2 e 3 Unidades" / MOTIVO: "2 pão de queijo" e "3 pão de queijo engorda" aparecem nas outras pesquisas e no autocompletar.

## 2026-11-18 — "Viram seção ou FAQ" (itens 11 e 12)

- `exercicio-que-mais-queima-calorias` ("quantas calorias queimar por treino", PAA do EPOC, 16/11): H2 "Quantas calorias queimar por treino?" com a recomendação da OMS (150 a 300 min/semana de atividade moderada e musculação 2 vezes, fonte nova na lista) e tabela de 45 minutos para 70 kg calculada pela lib (musculação tradicional e circuito, caminhada, bicicleta, corrida); FAQ. Sem meta de calorias inventada.
- `bicicleta-emagrece` ("emagrecer pedalando 30 minutos por dia" e "minutos de bike para perder barriga", PAA de "air bike", 16/11): H2 "Pedalar 30 minutos por dia emagrece?" com tabela leve/moderado/forte para 70 kg (Compêndio, pela `lib/bicicleta.ts`: 180, 250 e 320 kcal) e o teto de perto de 0,8 kg/mês no moderado todos os dias (conta líquida, 7.700 kcal/kg); H3 sobre barriga; 2 FAQs; seção "Fontes" nova (Compêndio e Hall 2011).
- Pulados na ordem: sopa de macarrão (sem dado na base), 1 kg de músculo (precisa de PubMed), peso das estações do HYROX (precisa de fonte oficial), hérnia e jiu-jítsu (precisa de fonte médica). Os 3 itens novos de 18/11 (academia mais cara, diária da Gaviões/Bluefit, personal na Smart Fit) dependem de fonte oficial que não abre nesta sessão.


## 2026-11-19 — Revisão diária: `maca-engorda` e `rosca-alternada`

Evidência: `docs/seo/serp/maca-rosca-alternada-2026-11-19.json` (SerpApi, celular, São Paulo). 2 buscas + 2 autocompletar + 2 visões de IA em duas etapas = 6 da cota.

**Formato.** Maçã: texto; concorrentes fracos (YouTube, Facebook, Quora, Webnode, WordPress, blog de loja). Rosca alternada: a página traz vídeos e apps de exercício (Aurora Fit, Gymaholic, Fitwill); o texto sozinho tem mais dificuldade, e o artigo já tem um vídeo do canal.

**Visão de IA.** Maçã: "Não, a maçã não engorda", lista curta (calorias de uma unidade, pectina e saciedade, contexto da dieta); cita Tua Saúde e ge. Rosca alternada: definição, músculos, execução em 4 passos, benefícios e erros; cita Treino Mestre, TotalPass, Terra, Abril. Os dois artigos já abrem do mesmo jeito; nenhum cita o site.

**maca-engorda — o que mudou** (`updatedAt` 19/11): H2 "Maçã tem carboidrato ou proteína?" (tabela TACO fuji e argentina) e H2 "Qual a melhor fruta para quem quer emagrecer?" (link para `melhores-frutas-para-emagrecer`); 2 FAQs.

| Tipo | Busca | Entrou? | Onde / por quê |
|---|---|---|---|
| Autocompletar | engorda ou emagrece / sim ou não / mito ou verdade / muito / se comer muito / na dieta | ✅ | lead e FAQ existentes |
| Autocompletar | maçã engorda à noite | ✅ | já tinha H2 |
| Autocompletar | maçã engorda cachorro; trinca-ferro; na geladeira | ❌ | animais e conservação, fora do tema |
| PAA | Por que a maçã emagrece? / É bom comer maçã à noite? | ✅ | já cobertos |
| PAA | Qual a melhor fruta para quem quer emagrecer? | ✅ | H2 e FAQ novos, com link |
| PAA | A maçã tem carboidratos ou proteínas? | ✅ | H2 e FAQ novos (TACO) |
| Visão de IA | pectina | ❌ | sem fonte primária nesta sessão; o artigo fala de fibra pela TACO |

**rosca-alternada — o que mudou** (`updatedAt` 19/11): H2 "Na polia ou na máquina" e FAQ "Dá para fazer rosca alternada na polia ou na máquina?", com link para o substituidor de exercícios.

| Tipo | Busca | Entrou? | Onde / por quê |
|---|---|---|---|
| Autocompletar | com halteres / para que serve / sentado / banco inclinado / banco 45 / no banco | ✅ | já tinha H2 |
| Autocompletar | com rotação / com giro / com supinação | ✅ | já tinha H2 |
| Autocompletar | martelo / ou direta | ✅ | já tinha FAQ e H2 |
| Autocompletar | na polia / máquina | ✅ | H2 e FAQ novos |
| PAA / outras pesquisas | (não vieram) | — | — |
| Visão de IA | execução, músculos, erros | ✅ | já cobertos |

**Propostas de título (esperam aprovação; nada trocado).**
- maçã — ATUAL: "Maçã Engorda? Calorias por Unidade, à Noite e na Dieta" / PROPOSTA: "Maçã Engorda ou Emagrece? Calorias, à Noite e na Dieta" / MOTIVO: "ou emagrece" é a primeira sugestão do autocompletar.
- rosca alternada — ATUAL: "Rosca Alternada: Como Fazer com Halteres e Erros Comuns" / sem proposta: o título já tem os termos principais do autocompletar.

**"Viram seção ou FAQ" (19/11): nenhum item aplicado.** Os itens restantes dependem de fonte que esta sessão não alcança: sopa de macarrão (sem dado na base), 1 kg de músculo por mês (estudo), peso das estações do HYROX (fonte oficial), hérnia e jiu-jítsu (fonte médica), academia mais cara, diária da Gaviões/Bluefit e personal na Smart Fit (sites das academias, bloqueados aqui).

**Título de `maca-engorda` trocado em 20/11, com aprovação do Montinho.** De "Maçã Engorda? Calorias por Unidade, à Noite e na Dieta" para "Maçã Engorda ou Emagrece? Calorias, à Noite e na Dieta" (H1 e title). Linha de base do GSC (Supermetrics, últimos 28 dias até 19/11; página publicada em 15/11): 487 impressões, 1 clique, CTR 0,2%, posição 9,3. Comparar em 18/12; se o clique não subir, voltar.


## 2026-11-20 — Artigo novo: `jogar-videogame-gasta-calorias` (gancho GTA 6)

Pedido do Montinho (20/11), um dia depois do lançamento do GTA 6. Evidência: `docs/seo/serp/jogar-videogame-gasta-calorias-2026-11-20.json` (SerpApi, celular, São Paulo): 1 busca + 7 autocompletar + visão de IA em duas etapas = 9 da cota.

**Formato e concorrência.** A primeira página só tem resultados estrangeiros (italiano, francês, turco, russo, espanhol, indonésio) e Reddit/Quora: não existe página em português respondendo. Texto com tabela.

**Visão de IA.** "Sim, queima, mas varia entre jogo no sofá e exergame"; cita um levantamento da Stakester (plataforma de apostas, 50 jogadores, ~210 kcal/h) e Exame, iG, Reddit. O artigo abre com a resposta direta e o número do Compêndio. ❌ O número da Stakester não entrou: não é estudo publicado.

| Tipo | Busca | Entrou? | Onde / por quê |
|---|---|---|---|
| Autocompletar | jogar videogame calorias / gasta calorias / perde calorias | ✅ | lead, H2 e tabela por peso |
| Autocompletar | jogar videogame emagrece / video game para emagrecer | ✅ | H2 e FAQ |
| Autocompletar | jogar videogame engorda | ✅ | H2 e FAQ |
| Autocompletar | quantas calorias gasta jogando videogame | ✅ | H2 "1 hora de videogame" |
| Autocompletar | quantas calorias gasta jogando futebol / vôlei / tênis / beach tennis / padel / basquete / futevôlei / boliche / xadrez | ❌ | outros esportes; futebol já tem calculadora; os outros viram candidatos (ver pauta) |
| Autocompletar | videogame emburrece; videogame em excesso faz mal | ❌ | cognição e saúde mental, fora do que o site faz |
| Autocompletar | gta 6 vai ter academia; lucia gta 6 academia | ❌ aqui | pauta G2 |
| Visão de IA | exergames (Just Dance, Ring Fit) | ✅ | linhas de jogo de movimento do Compêndio, sem citar marca |

**Números.** Compêndio 2024 (categorias Video Games e Inactivity, consultado em pacompendium.com em 20/11): 07020 sentado vendo TV 1,0; 22040 videogame sentado 1,3; 22120 1,5; 22200 3,0; 22240 4,0; 22320 7,5. Gasto pela equação da ACSM, calculado no código (`lib/videogame-calorias.ts`); caminhada e musculação vêm das libs das calculadoras.

**Ferramenta:** cartão de link da Calculadora de Déficit. **Capa:** pendente (entrou em "Capas pendentes"). **Título e descrição:** de página nova; linha de base do GSC zero em 20/11.


## 2026-11-20 — Artigos novos: `gta-6-tem-academia` e `jogar-videogame-muito-tempo-faz-mal` (G2 e G3)

Pedido do Montinho (20/11): "criar também os outros artigos de GTA 6". Evidência: `docs/seo/serp/gta-6-academia-e-videogame-2026-11-20.json`.

**G2, "gta 6 vai ter academia"** (busca do dia feita pela sessão do Personal por Perto na mesma conta do SerpApi; não repetida, 0 da cota).
- PAA: ✅ "Tem academia no GTA?" (FAQ, com a volta do sistema do San Andreas); ❌ "Vai ter jogo físico do GTA 6?", "Quando vai ser o GTA 6?", "O GTA 6 se passa em Vice City?" (sobre o jogo, não sobre treino).
- Outras pesquisas: ❌ "Anitta gta 6", "Bistecone gta 6" (pessoas).
- Autocompletar (sondagem de 19 e 20/11): ✅ "gta 6 vai ter academia", "lucia gta 6 academia" (FAQ); ❌ achievements, trailer, músicas.
- Visão de IA: diz que tem academia e que treino, comida e corrida mudam o corpo, com leve RPG; cita Instagram, YouTube, Flow Games e Terra. ✅ treino, comida e sono mudando o corpo (com dois veículos: LADbible e IBTimes UK); ❌ "atributos de RPG", vestiário e calistenia (sem dois veículos verificáveis).
- Quem ranqueia: post de academia no Instagram, YouTube, Estadão/TecMundo, um mapa de fã, G1 e DCM. Nenhuma página que compare com treino de verdade: é o ângulo da página.
- Fontes do jogo: os sites dos veículos não abriram neste ambiente; a conferência foi pelos títulos e resumos indexados. Nome de quem falou pela Rockstar ficou de fora por ter um veículo só.

**G3, "jogar videogame muito tempo faz mal"** (busca nova: página + autocompletar + visão de IA em 2 etapas = 3 da cota).
- Autocompletar: ✅ "jogar videogame muito tempo faz mal", "jogar muito videogame faz mal" (título e lead).
- PAA: ✅ "Quais são 3 pontos negativos dos jogos eletrônicos?" (FAQ); ❌ "É verdade que jogar videogame faz bem para a saúde?" (benefício cognitivo sem fonte que eu pudesse abrir; fora de treino), "Quem tem TDAH consegue jogar videogame?" (saúde mental, outro profissional), "Quais jogos distraem a mente?" (nada a ver).
- Outras pesquisas: nenhuma.
- Visão de IA: diz que faz mal quando substitui sono, atividade física e obrigações; lista postura, dor nas costas e punho, sedentarismo, sono e saúde mental. Cita Notibras, Prefeitura de São Paulo, SPSP, Terra, NiT, Canaltech. ✅ corpo parado, postura, punho, sono e quando vira problema (com OMS, Dunstan 2012, Henson 2020, Ekelund 2016); ❌ audição e saúde mental em detalhe (fora do tema de treino).
- Quem ranqueia: Personare, Notibras, NiT (Portugal), SPSP, Facebook, podcast. Concorrência fraca e sem a parte prática (pausa entre partidas), que virou seção.
- Canibalização: `quem-trabalha-sentado` e `postura-trabalho-sentado-exercicios` são do trabalho; esta é a busca de quem joga, e linka as duas.

**Ferramenta:** G2 no link da Calculadora de Déficit; G3 no Teste de Mobilidade.
**Capas:** padrão vetorial do site, sem crédito do Kairogen.
**Ficou de fora e vira pauta:** nada que valha artigo. "treino para gamer" (autocompletar da outra sessão) é intenção de treino de mira, não de academia: não cabe.


## 2026-11-20 — Rotina diária: revisões de `remada-cavalinho` e `desenvolvimento-arnold` + 2 itens de "viram seção"

Evidência: `docs/seo/serp/remada-cavalinho-desenvolvimento-arnold-2026-11-20.json` (SerpApi, celular, São Paulo; 2 buscas × página + autocompletar = 4 da cota; visão de IA veio inteira).

**Remada cavalinho**
- Autocompletar: ✅ máquina, barra, pronada, pegada neutra, com halteres, na polia, com suporte, substituir, aberta, trabalha qual músculo, livre, articulada, t bar (já cobertos ou incluídos: pegada pronada x neutra, substituições).
- PAA: ✅ "Para que serve", "Como se faz", "Diferença para a remada curvada" (já existiam); ✅ "O que substitui a remada cavalinho?" (H2 e FAQ novos).
- Outras pesquisas: ✅ com halteres, em casa, polia, no cross, substituir (H2 "O que substitui", 2 FAQs); ✅ aberta, fechada, articulada, com suporte (já cobertos; pronada e neutra acrescentadas).
- Visão de IA: define, lista músculos, passo a passo, pegadas e substitutos; cita Instagram, YouTube, TotalPass, Treino Mestre, Abril, Evox, RepCount. ✅ substitutos e pegadas.
- Quem ranqueia: vídeo do Facebook de academia, TotalPass, Evox, inShape. Tem vídeo na página: o texto sozinho disputa com vídeo.

**Desenvolvimento Arnold**
- Autocompletar: ✅ com halteres, sentado, trabalha qual músculo, para que serve, em pé, press (já cobertos); ✅ máquina, barra, unilateral, alternado (H2 e 2 FAQs novos).
- PAA: ✅ "Qual parte do corpo trabalha" (já); ✅ "Quais são os 3 melhores exercícios para o ombro?" (FAQ nova e parágrafo); ❌ "Quantas horas por dia Arnold treinava?" e "Quanto de braço o Arnold tinha?" (pessoa, sem fonte oficial).
- Outras pesquisas: ✅ e desenvolvimento normal, quem criou, substituto (já); ❌ "gif" (formato).
- Visão de IA: define, músculos, execução, cuidados; cita Instagram, YouTube, Cia Athletica, Abril, TotalPass. Nada novo além das variações.
- Quem ranqueia: Instagram, YouTube, Hercules, Calistree, GymTrack. Concorrência de vídeo e de app.

**Itens de "viram seção" aplicados** (sem busca nova; pesquisa do Personal por Perto de 17 e 20/11):
- Por que o peso varia de um dia para o outro: H2 e FAQ em `balanca-nao-muda-mas-o-corpo-muda` (Kreitzman 1992: água do glicogênio; Orsama 2014: peso sobe no fim de semana). A linha da pauta apontava para `a-balanca-mente`, que é vídeo; destino corrigido.
- Primeiros sinais de que está emagrecendo: H2 e FAQ no mesmo artigo.

**Ficou de fora:** nada que valha artigo. Não cabe: horas de treino e medida de braço do Arnold (pessoa, sem fonte), "gif".


## 2026-11-20 — Títulos aprovados pelo Montinho ("pode seguir"): `remada-cavalinho` e `desenvolvimento-arnold`

- `remada-cavalinho`: metaTitle "Remada Cavalinho: Como Fazer na Barra T e Erros Comuns" → "Remada Cavalinho: Como Fazer, Músculos e o Que Substitui".
- `desenvolvimento-arnold`: metaTitle "Desenvolvimento Arnold: Como Fazer o Arnold Press" → "Desenvolvimento Arnold com Halteres: Como Fazer e Para Que Serve".
- Linha de base do Search Console (Supermetrics, últimos 28 dias até 20/11): remada-cavalinho 25 impr., 0 clique, pos. 7,4; desenvolvimento-arnold 40 impr., 0 clique, pos. 8,7. Comparar em 18/12; se o clique não subir, voltar.
- updatedAt não mudou (troca de título não é mudança de conteúdo).


## 2026-11-21 — Rotina diária: revisões de `consultoria-online-ou-personal-presencial` e `avaliacao-fisica-consultoria-online` + 2 itens de "viram seção"

Evidência: `docs/seo/serp/consultoria-online-avaliacao-fisica-2026-11-21.json` (SerpApi, celular, São Paulo; 2 buscas × página + autocompletar + visão de IA em 2 etapas = 6 da cota).

**Consultoria online ou personal presencial**
- Autocompletar: vazio. Outras pesquisas: nenhuma. A busca tem PAA, então não houve busca secundária.
- PAA: ✅ "Qual o valor de uma consultoria com personal?" (FAQ nova, com a referência da calculadora de preço do site: online a partir de R$ 110/mês, e link para a calculadora); ✅ "O que é consultoria online personal trainer?" (FAQ nova); ✅ "Vale a pena contratar um personal trainer online?" (já respondida); ❌ "Pode dar consultoria sem cref?" (regra do site: não citar CREF).
- Visão de IA: compara custo, flexibilidade, correção na hora e modelo híbrido; cita TrainerStudio, Epaminondas Sá, Biotreino, MFIT, Instagram, YouTube. Tudo já estava no artigo (tabela e "Dá para misturar").
- Quem ranqueia: Instagram, páginas para personal (vender consultoria), YouTube. Intenção misturada com quem quer ser personal; o artigo segue do lado do aluno.

**Avaliação física online**
- Autocompletar: ✅ "grátis/gratuita" (H2 nova com as ferramentas gratuitas do site e FAQ); ✅ "como fazer", "fotos" (já cobertos); ✅ "7 dobras online" (FAQ nova: não dá a distância); ❌ "curso de avaliação física online" e "programa de avaliação física" (quem quer ser profissional).
- PAA: ✅ "Como fazer avaliação física passo a passo?" (já); ❌ "Quais são os melhores aplicativos para avaliação física?" (ferramenta de profissional); ❌ "Qual o valor de uma avaliação física?" (sem fonte de preço); ✅ "O que seria a avaliação física?" (já).
- Visão de IA: anamnese, medidas em casa, testes a distância, limitação da medida caseira; cita YouTube, Sanny, Next Fit, arvo.guru, Diabetes Journals. ✅ testes a distância (Cooper, mobilidade) e limite das dobras.
- Quem ranqueia: softwares para profissional (Terrazul, NossoPersonal, Next Fit), arvo.guru e páginas de app. Quase nada do lado do aluno.

**Itens de "viram seção" aplicados** (sem busca nova):
- "É possível ganhar 1 kg de músculo em 1 mês?": FAQ em `hipertrofia-para-iniciantes` (Benito et al., 2020, IJERPH: média de 1,53 kg em 111 estudos).
- Hérnia de disco e jiu-jitsu: FAQ em `hernia-de-disco-pode-treinar` (NICE NG59 como referência geral de exercício na dor lombar; volta condicionada à liberação médica).
- "Peso oficial das estações": já estava atendido em `estacoes-do-hyrox` (tabela com fonte oficial); riscado sem mudança.

**Ficou de fora:** nada que valha artigo. Não cabe: CREF (regra do site), cursos e apps para profissional, preço de avaliação sem fonte.


## 2026-11-21 — Títulos aprovados pelo Montinho ("pode seguir"): `consultoria-online-ou-personal-presencial` e `avaliacao-fisica-consultoria-online`

- `consultoria-online-ou-personal-presencial`: metaTitle "Consultoria Online ou Personal Presencial: Qual Escolher?" → "Consultoria Online ou Personal Presencial: Qual Escolher e Qual o Valor".
- `avaliacao-fisica-consultoria-online`: metaTitle "Avaliação Física Online: Como Funciona na Consultoria" → "Avaliação Física Online: Como Fazer, Fotos e o Que Dá Grátis".
- Linha de base do Search Console (Supermetrics, últimos 28 dias até 21/11): consultoria 11 impr., 0 clique, pos. 4,9; avaliação 5 impr., 0 clique, pos. 19,6. Comparar em 19/12; se o clique não subir, voltar.
- updatedAt não mudou.


## 2026-11-22 — Rotina diária: revisões de `personal-online-smart-fit` e `treinar-sozinho-na-academia-da-resultado` + 1 item de "viram seção"

Evidência: `docs/seo/serp/smart-fit-treinar-sozinho-2026-11-22.json` (SerpApi, celular, São Paulo; 2 buscas × página + autocompletar + visão de IA em 2 etapas = 6 da cota).

**Personal online Smart Fit**
- Autocompletar: ✅ "personal trainer smart fit valor" e "preço" (FAQ e parágrafo: a rede não publica preço; link para a calculadora); ❌ "reclame aqui" (reputação de terceiros), "rj" (outra cidade).
- PAA: ✅ "Quanto custa um personal 2 vezes por semana?" (calculadora por frequência); ❌ "Quanto ganha um personal na Smart Fit?" (quem quer ser personal); ❌ "Qual a forma mais barata de treinar na Smart Fit?" e "Pode ir 2x no dia?" (planos e regras da rede, sem fonte conferida).
- Outras pesquisas: nenhuma.
- Visão de IA: diz que o serviço oficial é o Smart Fit Coach (consultoria online), que há professor de salão incluso e que dá para buscar personal no app; cita a página oficial da Smart Fit. ✅ H2 nova com os três formatos e FAQ do Smart Fit Coach, com a página oficial como fonte (conferida em 22/11).
- Quem ranqueia: Smart Fit (Instagram, site, Facebook, central de ajuda) e Reddit. A busca é dominada pela marca.

**Treinar sozinho na academia dá resultado**
- Autocompletar: vazio. Outras pesquisas: nenhuma.
- PAA: ✅ "Quanto tempo de academia para ter um resultado?" (já respondida); ✅ "O que acontece com o corpo se malhar todos os dias?" (FAQ e link para `treinar-todos-os-dias-faz-mal`); ❌ "ganhar massa em casa" e "perder barriga com musculação" (outros temas, com artigo próprio no acervo).
- Visão de IA: diz que dá resultado com planejamento, execução, progressão e descanso; alerta para carga pesada sem segurança. Cita UOL, Body Nutry, Abril, A Crítica. ✅ H2 nova "Segurança: carga pesada sem ninguém por perto" e FAQ.
- Quem ranqueia: Instagram, Body Nutry, UOL, Personal por Perto (5º) e workoutwithme.

**Item de "viram seção" aplicado:** "Quanto custa personal trainer na Smart Fit" (entrou na própria revisão de `personal-online-smart-fit`, com a regra oficial da rede).
**Itens que ficam, com o motivo:** diária da Gaviões e da Bluefit (site da Bluefit sem menção; Gaviões não abre neste ambiente); academia mais cara de Alphaville (sem mensalidades de fonte oficial acessível); sopa de macarrão (sem dado de sopa na base). Por isso, hoje só 1 item de seção.

**Ficou de fora:** nada que valha artigo.


## 2026-11-23 — Títulos aprovados pelo Montinho ("pode seguir com os títulos"): `personal-online-smart-fit` e `treinar-sozinho-na-academia-da-resultado`

- `personal-online-smart-fit`: metaTitle "Personal Online na Smart Fit: Como Funciona e Vale a Pena?" → "Personal Trainer na Smart Fit: Preço, Regras e Opção Online".
- `treinar-sozinho-na-academia-da-resultado`: metaTitle "Treinar Sozinho na Academia Dá Resultado? O Que Avaliar" → "Treinar Sozinho na Academia Dá Resultado? Como Fazer com Segurança".
- Linha de base do Search Console (Supermetrics, últimos 28 dias até 23/11): Smart Fit 25 impr., 0 clique, pos. 19,7; treinar sozinho 4 impr., 0 clique, pos. 7,3. Comparar em 21/12; se o clique não subir, voltar.
- updatedAt não mudou.


## 2026-11-24 — Rotina diária: revisões de `como-saber-se-a-ficha-de-treino-e-boa` e `treino-abc-ou-upper-lower` (sem item de seção)

Evidência: `docs/seo/serp/ficha-de-treino-abc-upper-lower-2026-11-24.json` (SerpApi, celular, São Paulo; 2 buscas × página + autocompletar + visão de IA em 2 etapas = 6 da cota).

**Como saber se a ficha de treino é boa**
- Autocompletar e outras pesquisas: vazios.
- PAA: ✅ "Como saber se meu treino é fofo?" (H2 "Treino fraco ou treino demais" e FAQ); ✅ "Como montar uma boa ficha de treino?" (FAQ e link para `como-montar-treino-abc`); ❌ "Estou há 1 mês na academia e não emagreço" (outro tema, com artigos de emagrecimento no acervo); ❌ "O que é hipertrofia?" (definição genérica, tem artigo próprio).
- Visão de IA: rotina, nível, progressão, volume e descanso, anotar cargas, revisar; cita Instagram, Facebook, Abril, Action 360, Reddit. ✅ o "teste na prática" virou a seção de sinais; o resto já estava no checklist.
- Quem ranqueia: Facebook, Reddit (r/Maromba, inclusive "treino excessivo"), Instagram. Só redes sociais e fórum: busca com prioridade (concorrência fraca). ✅ "treino excessivo" virou FAQ.

**Treino ABC ou upper/lower**
- Autocompletar: ✅ "abcd upper lower" (H2 nova "E com 5 dias, ABCD ou full body?"); ✅ "upper lower é bom" (já); ❌ "avançado" (coberto pelo artigo `treino-upper-lower-superior-inferior`, linkado).
- PAA: ✅ "Qual o melhor treino AB ou ABC?" (FAQ); ✅ "O treino Full Body é melhor?" (FAQ e link para `full-body-vs-divisao-abc`); ✅ "Como é a divisão upper e lower?" (já); ❌ "O que não se deve fazer depois do treino?" (outro tema).
- Outras pesquisas: ✅ "4 dias" (já), "5 dias" (H2 e FAQ), "masculino/feminino" (FAQ: a divisão não muda pelo sexo), "é bom", "completo" (já).
- Visão de IA: a escolha depende dos dias e do volume semanal; cita Netshoes, Theros App, Duxfit, Cia Athletica, Manalinda, Reddit. Nada novo além do que entrou.
- Quem ranqueia: Instagram, Duxfit, Reddit, Meu Treinador, Scribd, Hipertrofia.org.

**Itens de "viram seção":** nenhum aplicado. Os 3 que restam seguem sem fonte: academia mais cara de Alphaville (sem mensalidades oficiais), diária da Gaviões e da Bluefit (sem menção oficial), sopa de macarrão (sem dado na base).

**Ficou de fora:** nada que valha artigo.


## 2026-11-24 — Títulos aprovados pelo Montinho ("pode seguir com os títulos"): `como-saber-se-a-ficha-de-treino-e-boa` e `treino-abc-ou-upper-lower`

- `como-saber-se-a-ficha-de-treino-e-boa`: metaTitle "Como Saber se a Ficha de Treino da Academia É Boa" → "Como Saber se a Ficha de Treino É Boa (ou Se o Treino Está Fraco)".
- `treino-abc-ou-upper-lower`: metaTitle "Treino ABC ou Upper/Lower: Qual Escolher para Hipertrofia?" → "Treino ABC ou Upper Lower: Qual Escolher com 3, 4 ou 5 Dias".
- Linha de base do Search Console (Supermetrics, últimos 28 dias até 24/11): ficha 13 impr., 1 clique, pos. 4,5; ABC x upper/lower 90 impr., 1 clique, pos. 8,4. Comparar em 22/12; se o clique não subir, voltar.
- updatedAt não mudou.


## 2026-11-24 (2ª rodada) — Rotina diária: revisões de `musculacao-para-emagrecer-quantas-vezes-por-semana` e `como-saber-se-o-treino-esta-funcionando` (sem item de seção)

Evidência: `docs/seo/serp/musculacao-emagrecer-treino-funcionando-2026-11-24.json` (SerpApi, celular, São Paulo; 6 da cota).

**Musculação para emagrecer: quantas vezes por semana**
- Autocompletar: ✅ "3 vezes por semana" (já), "5 vezes por semana emagrece" (H2 e FAQ), "emagrece quantos quilos por semana" (FAQ, com CDC).
- PAA: ✅ "É possível perder barriga com musculação?" (FAQ e link); ✅ "melhor treino para emagrecer" (já: como montar a semana); ❌ "É possível perder 5 kg em 1 semana?" (promessa de prazo); ❌ "O que faz perder mais peso na academia?" (coberto por `exercicio-que-mais-queima-calorias`).
- Outras pesquisas: ✅ 2, 3, 4 e 5 vezes por semana (H2 nova "2, 3, 4 ou 5 vezes"; FAQ de 2x e de 5x); ❌ "ganhar massa", "divisão abcde", "tabela de treino" (outros artigos do acervo).
- Visão de IA: 3 a 5 vezes, por nível; déficit, massa magra, descanso; cita UOL, Terra, Smart Fit, Engenharia do Corpo, Nav Dasa. Tudo coberto.
- Quem ranqueia: Engenharia do Corpo, UOL, Smart Fit, Terra, Cia Athletica. Concorrência forte (veículos).

**Como saber se o treino está funcionando**
- Autocompletar: ✅ "treino em casa", "treino de perna", "treino de glúteo" (H2 nova e 2 FAQs).
- PAA: ✅ "Quanto tempo o corpo começa a evoluir" (já); ✅ "1 mês de academia já dá resultado" (FAQ, veio das outras pesquisas); ❌ "quantas vezes por semana", "30 minutos por dia", "1 semana de academia" (outros artigos).
- Outras pesquisas: ✅ "ganhando massa muscular ou gordura" (FAQ e item na H2), "glúteo está crescendo", "nas pernas" (H2); ✅ "de quanto em quanto tempo mudar o treino" (já, com link); ❌ "sensação pós treino frases" (nada a ver).
- Visão de IA: desempenho, fôlego, energia, sono, medidas; dor e exaustão não definem. Cita Veja Saúde, Growth, Action 360, UOL. Tudo coberto.
- Quem ranqueia: Veja Saúde, UOL, YouTube, Action 360, Reddit.

**Itens de "viram seção":** nenhum aplicado; os 3 que restam seguem sem fonte.
**Fila de revisões:** com estes, os 8 de 15/11 estão revisados. Restam os 4 de jiu-jitsu (busca na cidade de cada página) e `quanto-custa-personal-trainer-alphaville`.
**Ficou de fora:** nada que valha artigo.


## 2026-11-24 — Título aprovado pelo Montinho ("pode seguir"): `como-saber-se-o-treino-esta-funcionando`

- metaTitle "Como Saber se o Treino de Musculação Está Funcionando" → "Como Saber se o Treino Está Funcionando (Perna, Glúteo e em Casa)".
- `musculacao-para-emagrecer-quantas-vezes-por-semana`: título mantido (já usa as palavras da busca).
- Linha de base do Search Console (Supermetrics, últimos 28 dias até 24/11): 42 impr., 0 clique, pos. 7,5. Comparar em 22/12; se o clique não subir, voltar.
- updatedAt não mudou.


## 2026-11-25 — Agenda de temas do Montinho ("pode fazer tudo"): 2 artigos novos, 3 revisões e 6 itens de seção

Evidência: `docs/seo/serp/agenda-25-11-2026-11-25.json` (SerpApi, celular, São Paulo; 5 buscas, 15 da cota: página, autocompletar e visão de IA em duas etapas em cada).

**Novo: `exercicios-para-quem-dirige-muito` (Y1)**
- Autocompletar: ✅ "exercícios para quem dirige muito" (título e H1), "quem dirige muito", "exercícios para quem trabalha dirigindo" (FAQ de quem trabalha dirigindo).
- PAA: ❌ "nervosismo ao dirigir" (não cabe); ❌ "10 exercícios de mobilidade" (vira seção em `mobilidade-articular-pre-treino`); ❌ "sair do sedentarismo em casa" (vira seção em `como-sair-do-sedentarismo`); ❌ "coordenação motora" (outro assunto).
- Visão de IA: alongamentos nas paradas (pescoço, ombros, tronco, panturrilha, flexores do quadril), caminhada, agachamento assistido, fortalecimento. Lead e H2 respondem no mesmo formato, com a força da semana como diferença. Cita fisioterapia, Instagram, TikTok, YouTube (fontes fracas).
- Quem ranqueia: Boa Forma, blog de oficina, TikTok, clínica, Instagram, blog de rastreador. Concorrência fraca; tem vídeo.
- Ferramenta: Teste de Mobilidade (convite próprio).

**Novo: `treino-para-golfe` (Y2)**
- Autocompletar: só "treino golfe" (o resto é goleiro): demanda baixa.
- PAA: ❌ "o que o golfe ensina", "roupa", "quanto custa", "o que é preciso" (não cabem: não é treino).
- Visão de IA: força (agachamento, split squat, terra, remadas), core anti-rotação, prancha lateral, mobilidade, swings lentos. Coberto em H2.
- Quem ranqueia: Sunday Golf, P4S, Fit For Golf, WHOOP, pga.com, Hydrow, PureGym, todos estrangeiros traduzidos. Por isso entrou mesmo com demanda baixa, em texto curto.
- Ferramenta: Teste de Mobilidade (convite próprio).

**Revisão: `como-treinar-no-calor`** (updatedAt 25/11)
- Autocompletar: ✅ "sem passar mal" (H2 nova e FAQ), "é bom" e "ajuda" (H2 nova e FAQ), "calor intenso" (coberto pelos sinais de alerta).
- PAA: ✅ "melhor treinar no calor ou no frio" (H2 e FAQ); ❌ "500 calorias por dia" (já em `exercicio-que-mais-queima-calorias`); ❌ "o que não fazer depois do treino" (vale artigo: Y3); ❌ "o que beber antes da caminhada para emagrecer" (alimentação, não cabe).
- Visão de IA: horários antes das 10h ou depois das 16h/17h, aclimatação, hidratação, roupas, sinais de alerta. Corrigido: a janela era 11h–15h sem fonte; agora 10h–16h com o guia do Ministério da Saúde. Dado de desidratação trocado pelo do ACSM (2007); aclimatação de 10 a 14 dias com Nichols (2014). Entrou "Não se compare".

**Revisão: `corrida-e-musculacao`** (updatedAt 25/11)
- Autocompletar: ✅ "em dias alternados" e "no mesmo dia" (H2 com tabela), "emagrece", "para emagrecer", "dias alternados emagrece" (H2 e FAQ), "hipertrofia" (interferência, Schumann 2022), "como conciliar" (já); ❌ "tênis", "garmin", "planilha", "em inglês", "natação" (outras intenções).
- PAA: ✅ "melhor correr ou malhar" (H2, diretriz da OMS 2020); ❌ "método 12-3-3-30" (coberto em `caminhada-na-esteira-inclinada`); ❌ "1 kg de músculo em 1 mês" (já em `hipertrofia-para-iniciantes`); ❌ "correr 30 minutos todos os dias" (vira FAQ em `corrida-de-rua-iniciante`).
- Visão de IA: economia de corrida, menos lesões, ordem pela prioridade, separar estímulos. Coberto. Cita Bodytech, Webrun, JAMA.
- Corrigido: "6 horas de intervalo" sem fonte virou "algumas horas" com a meta-análise de Schumann (2022), em que 3 h já protegeram a força explosiva. Removido o `faqSchema` com perguntas de hipertrofia que não eram deste artigo (o campo não é usado pela página). Entrou "Não se compare".

**Revisão: `musculacao-e-ciclismo`** (updatedAt 25/11)
- Autocompletar: ✅ "no mesmo dia" (H2 e FAQ), "musculação ciclistas" (já).
- PAA: ✅ "pedalar ou musculação" (H2), "o que o ciclismo faz com o corpo" (na mesma H2), "bicicleta na academia" (FAQ), "quem quer ganhar massa pode pedalar" (H2 e FAQ, Schumann 2022).
- Visão de IA: torque, core, saúde óssea, 1 a 3 sessões por semana, ordem pela prioridade. Coberto.
- Corrigido: números sem fonte (7% de potência, 5% de economia, 0,3 kg, "meta-análise de 2020") saíram; entraram Rønnestad (5 min no máximo depois de 185 min de pedal) e Sunde (economia de pedalada), com PubMed. Atributo `title` quebrado no iframe do vídeo corrigido. Entrou "Não se compare".

**Itens de "viram seção" (agenda do Montinho, sem busca nova)**, todos com updatedAt 25/11:
- `personal-trainer-para-executivos-alphaville`: H2 "Executivas" e FAQ.
- `musculacao-para-adolescentes`: H2 do atendimento (liberação médica, técnica antes da carga, família) e FAQ.
- `personal-trainer-a-domicilio-alphaville`: H2 "Treino em casa com privacidade" e FAQ.
- `dor-no-joelho-no-agachamento`: os sinais de médico já existiam; entrou H2 do afundo por etapas e FAQ. `exercicios-para-fortalecer-joelho` não mudou.
- `treino-de-30-minutos-funciona`: H2 do treino de 45 minutos com tabela.
- `treino-para-casal`: H2 "Treino em dupla ao ar livre".

**Ficou de fora → pauta:** vale artigo: Y3 "O que não fazer depois do treino". Vira seção: sedentarismo em casa, 10 exercícios de mobilidade, correr 30 min todo dia. Não cabe: nervosismo ao dirigir, coordenação motora, perguntas de golfe que não são treino (roupa, custo, o que ensina), o que beber antes da caminhada.


## 2026-11-25 — Títulos das revisões de 25/11: mantidos

O Montinho pediu para não trocar as propostas de título de `como-treinar-no-calor`, `corrida-e-musculacao` e `musculacao-e-ciclismo`. Ficam como estão.


## 2026-11-25 — Novo: `resultado-sao-silvestre-2026` (página pronta antes da prova)

Pedido do Montinho: páginas de resultado publicadas antes do evento, para já estarem indexadas, e atualizadas só no dia. Evidência: `docs/seo/serp/resultado-sao-silvestre-2026-11-25.json` (SerpApi, celular, São Paulo; 3 da cota).

- Autocompletar: ✅ "resultado são silvestre 2026" (título e slug); ✅ "2025 elite" (seção de referência com o resultado de 2025); ✅ "chiptiming" (seção "como consultar o seu resultado", sem citar empresa de cronometragem sem fonte de 2026); ❌ anos antigos (2004 a 2024: ficam em `vencedores-sao-silvestre`, que tem a história).
- PAA: ✅ "Quanto tempo fez o ganhador" (H2 e FAQ); ✅ "Quem foram todos os campeões" (link para `vencedores-sao-silvestre`); ✅ "São Silvestre 2026 valor" (link para a inscrição pelo guia da prova); ❌ "São Silvestre já teve 42 km?" (história sem fonte à mão; não cabe aqui).
- Visão de IA: diz que a 101ª é em 31/12/2026 e lista o pódio de 2025. Cita ESPN, Instagram, ACidade ON, Correr Brasília, Diário da Guanabara, Open Results.
- Quem ranqueia: notícias do ano anterior, Instagram, Open Results, World Athletics. Ninguém tem a página de 2026 pronta.
- Canibalização: `vencedores-sao-silvestre` é a história (campeões, recordes, brasileiros); esta é a edição de 2026. Uma linka a outra.
- Ferramenta: previsor da São Silvestre embutido (oitavo e último lugar do registro `ARTIGOS_COM_PREVISOR_SS`).
- Atualização: tarefas agendadas para 31/12 e 02/01.


## 2026-11-25 — Rotina do UFC: UFC Arábia Saudita (5/12), 3 páginas novas

Evidência: `docs/seo/serp/ufc-arabia-saudita-2026-11-25.json` (SerpApi, celular, São Paulo; 4 da cota: página, 2 autocompletares, visão de IA). Card, categorias, horários e transmissão na página oficial ufc.com.br; Mairon Santos no perfil oficial.

- Autocompletar: ✅ "ufc arabia saudita 2026", "horario", "hoje" (título e H2 de horário); ✅ "resultados" (página `resultado-ufc-arabia-saudita-2026`, publicada antes, pela regra de evento com resultado); ❌ "2025", "2024" (edições passadas), "cartelera", "donde ver", "peleador" (espanhol).
- "mairon santos": ✅ "ufc", "cartel", "proxima luta", "ultima luta", "tuf" (seção "Quem é" e tabela das últimas lutas, do perfil oficial); ❌ "idade", "altura", "cicatriz" (sem fonte oficial à mão; a rotina proíbe idade sem confirmação), "tapology", "sherdog", "wikipedia", "fighting nerds" (sites).
- PAA: ✅ "Tem luta do UFC hoje?" (coberto pela data); ❌ "força militar da Arábia Saudita" (nada a ver); ❌ "canal de UFC na Sky" (só a transmissão oficial, Paramount+); ❌ "quanto custa uma entrada" (não cabe).
- Visão de IA: data, local, horários (12h e 15h), Paramount+ e card, citando ufc.com.br. Diz "outros quatro brasileiros nas preliminares"; a página oficial mostra seis (Gabriel Santos, Bruno Silva, Jafel Filho, Marco Tulio, Modestino Rodrigues e Elves Brener). Vale a oficial.
- Quem ranqueia: ufc.com.br (vídeo de 2024), Ag. Fight, YouTube, UOL (2025), Super Lutas. Ninguém com a edição de 2026 em texto.
- Ferramenta: calculadora de boxe no artigo do evento; hub e resultado em `ARTIGOS_SEM_FERRAMENTA` (registro de artes marciais no teto).
- Resultado: atualização agendada para 5/12, 19h.


## 2026-11-25 (rotina diária) — Revisões de `academias-de-jiu-jitsu-em-osasco` e `academias-de-jiu-jitsu-em-carapicuiba`, mais 2 itens de seção

Evidência: `docs/seo/serp/jiu-jitsu-osasco-carapicuiba-2026-11-25.json` (SerpApi, celular, Osasco e Carapicuíba; 4 da cota; nenhuma das duas veio com visão de IA).

**Jiu-jitsu em Osasco** (updatedAt 25/11)
- Autocompletar: ✅ "infantil", "gratuito" (já havia; gratuito ganhou aula experimental e promoções); ✅ "perto de mim", "centro", "rochdale", "novo osasco", "padroeira" (H2 nova por bairro, sem inventar academia por bairro); ✅ "g13", "soneca" (entraram na lista pelo site oficial de cada uma); ❌ "alliance", "seven", "templo" (sem fonte oficial achada; a FAQ da Alliance pede para confirmar com a equipe); ❌ "dentro de 800 m" (é do mapa).
- PAA: ✅ "valor mensal" (já: o que entra no preço, sem número sem fonte); ✅ "melhores academias" (lista ampliada); ✅ "Quem faz jiu-jitsu é lutador?" (H2 e FAQ); ❌ "diferença de jiu-jitsu para jiu-jitsu" (japonês x brasileiro: não cabe num guia de cidade).
- Outras pesquisas: ✅ "gratuito", "infantil", "perto de mim", "Gracie Barra Osasco" (unidade confirmada pelo Instagram oficial; FAQ nova), "G13", "Soneca"; ❌ "Gracie Barra mensalidade" (a equipe não publica), "Gracie Barra Jaguaribe", "fotos", "academia João de Andrade" (sem fonte).
- Quem ranqueia: Instagram da Gracie Barra, diretório de academias, sites da Soneca, G13 e Checkmat Team Gutty, Reddit. Mapa: G13BJJ Km 18 (5,0, 151 avaliações), Soneca (5,0, 83), Legacy (5,0, 19).

**Jiu-jitsu em Carapicuíba** (updatedAt 25/11)
- Autocompletar: ✅ "infantil", "academia", "aula" (já), "infinit" (Infinity já estava, pelo Wellhub); ❌ "ct smoking" (sem fonte oficial).
- PAA: ✅ "valor mensal" (já); ✅ "O que se faz no jiu-jitsu?" (H2 e FAQ); ✅ "Tem que pagar para entrar?" (H2 e FAQ); ❌ "maior academia de jiu-jitsu do Brasil" (não cabe).
- Outras pesquisas: ✅ "muay thai em Carapicuíba" (já); ✅ "Ryan Gracie Parque Jandaia" (já; site próprio da unidade citado); ✅ "academia Ariston" (GTF, na Cidade Ariston, pela página de parceira no Gurupass).
- Quem ranqueia: Instagram e site da Ryan Gracie Carapicuíba, Wellhub (Infinity), Instagram da Checkmat P. Team (entrou), Guigo, Superprof, Gurupass. Mapa: CT Maffei (4,9, 229), CT Lepeck's (5,0, 33), Team Kuma (5,0, 52), sem fonte oficial além do mapa: ficaram de fora.

**Itens de "viram seção"** (sem busca nova), updatedAt 25/11:
- `como-sair-do-sedentarismo`: H2 "Como sair do sedentarismo em casa" e FAQ (OMS: qualquer movimento conta).
- `mobilidade-articular-pre-treino`: H2 com os 10 exercícios e FAQ, com link para o teste de mobilidade.

**Ficou de fora:** nada que valha artigo. "Jiu-jitsu japonês x brasileiro" não cabe no site (história de luta, não treino).


## 2026-11-25 — Título aprovado pelo Montinho ("aprovado"): `academias-de-jiu-jitsu-em-osasco`

- metaTitle "Academias de Jiu-Jitsu em Osasco: Infantil, Preço e Equipes" → "Jiu-Jitsu em Osasco: Academias, Infantil e Gratuito".
- Linha de base do Search Console (Supermetrics, últimos 28 dias até 25/11): sem impressões para a página (consulta vazia). Comparar em 23/12; qualquer impressão já é ganho, mas se o clique não vier, voltar.
- updatedAt não mudou.


## 2026-11-26 (rotina diária) — Revisões adiadas por limite do SerpApi; 1 item de seção aplicado

- **Revisões de `academias-de-jiu-jitsu-em-cotia` e `-santana-de-parnaiba`: não feitas.** O SerpApi respondeu "Rate limit exceeded" (limite de ritmo, não de cota) em 6 tentativas espaçadas por 75 segundos, de 18h42 a 18h50 UTC. Regra do AGENTS.md: sem pesquisa não se revisa às cegas. As duas continuam na fila; a próxima rodada tenta de novo. O artigo de Cotia lista uma academia só e é o que mais ganha com a pesquisa.
- **Item aplicado:** `corrida-de-rua-iniciante`, "É bom correr 30 minutos todos os dias?" (PAA de "corrida e musculação", 25/11). H2 e FAQ novos, com a diretriz da OMS de 2020 (150 a 300 min moderados ou 75 a 150 vigorosos por semana, mais fortalecimento em 2 dias) e Lee et al. 2014, JACC (observacional: quem corria menos de 51 min por semana teve menor mortalidade que quem não corria; sem causa provada). Entrou também "Não se compare" e foi corrigido o atributo quebrado no título do vídeo. updatedAt 26/11.
- **Item não aplicado:** "Sopa de macarrão engorda?" depende de dado de sopa na base de alimentos, que não existe. Os outros dois itens livres (academia mais cara de Alphaville, diária da Gaviões e da Bluefit) dependem de valores de fonte oficial que não temos.
- **Ficou de fora:** nada novo.


## 2026-11-27 — GTA 6: academias no `gta-6-tem-academia` e artigos novos `como-treinar-no-gta-6` e `como-engordar-e-emagrecer-no-gta-6`

Pedido do Montinho (27/11): "onde fica as academias no GTA 6 ... se der faz até artigos ... tudo que envolva os treinos de musculação, cardio, alimentação e vida fitness no GTA".

**Pesquisa:** SerpApi com "Rate limit exceeded" (3º dia). As intenções vieram das buscas reais do Search Console (Supermetrics, 19 a 27/11, consultas com "gta"): 2.098 impressões no `gta-6-tem-academia`, 3 cliques, CTR 0,14%, posição 11.

| Busca (Search Console) | Impressões | Onde entrou |
|---|---|---|
| academias gta 6 / academia gta 6 / gta 6 academias / academias no gta 6 | 110 / 93 / 14 / 15 | ✅ H2 "Onde ficam as academias no GTA 6" (tabela das 9) e FAQ |
| localização academia gta 6 / academia gta 6 localização / onde fica a academia no gta 6 | 9 / 7 / 4 | ✅ mesma H2 |
| tem academia no gta 6 / vai ter academia no gta 6 | 5 / 1 | ✅ já respondido (lead agora diz "Tem, e são nove") |
| lucia personal trainer gta 6 / gta 6 personal trainer | 2 / 3 (1 clique) | ✅ H3 "Lucia tem personal trainer? A missão Making Gainz" e FAQ |
| treino gta 6 / gta 6 treino | 4 / 1 | ✅ artigo novo `como-treinar-no-gta-6` |
| gta 6 engordar | 2 | ✅ artigo novo `como-engordar-e-emagrecer-no-gta-6` |
| gta 6 tem quantas horas de jogo / gta quantos tem / jason do gta 6 | 2 / 2 / 1 | ❌ não cabe (duração do jogo e personagem, nada de treino) |

**Fontes do jogo:** só fato com dois guias grandes concordando (Game8, GameSpot, Game Rant, Dexerto, Push Square, TheGamer, GamesRadar, Kotaku), conferidos pelos títulos e resumos indexados; os sites não abrem neste ambiente (proxy recusa; a liberação no ambiente foi recusada pelo serviço). Ficaram de fora por divergência ou fonte única: limite de treinos por dia, desafio de 5 dias, efeito dos esteroides no corpo, ponto exato de cada academia, torneio de boxe, triatlo. Fonte de saúde: Resolução CFM nº 2.333/2023 (anabolizantes), OMS 2020, Mujika e Padilla 2000, Jäger 2017 (ISSN), Wishnofsky 1958, Hall 2011, Nedeltcheva 2010.

**Ficou de fora:** nada que valha artigo; "quantas horas de jogo" e "Jason do GTA 6" não são do tema do site.

**Proposta de título (espera aprovação), `gta-6-tem-academia`:**
- ATUAL: GTA 6 Tem Academia? O Treino do Jogo e o da Vida Real
- PROPOSTA: Academias no GTA 6: Onde Ficam e o Treino da Vida Real
- MOTIVO: "academias gta 6" e "localização" são as buscas com mais impressões; CTR 0,14% com o título que só responde "se tem". Linha de base: 2.098 impressões, 3 cliques, posição 11 (20 a 27/11).
- **Aprovado pelo Montinho em 03/12/2026 e trocado no metaTitle (o H1 continua).** Linha de base do dia (GSC, 05/11 a 02/12): 3.016 impressões, 4 cliques, CTR 0,13%, posição 12,3. Medir em 28 dias (≈31/12); se o clique não subir, voltar.


## 2026-11-28 (rotina diária) — Revisão de `academias-de-jiu-jitsu-em-cotia`

Evidência: `docs/seo/serp/jiu-jitsu-cotia-2026-11-28.json` (SerpApi, celular, Cotia; 2 da cota; sem visão de IA). O SerpApi voltou depois de 2 dias com limite de requisições.

**Formato:** busca local (mapa com 3 academias) e orgânicos de Instagram, prefeitura, Wellhub e Facebook: concorrentes fracos (rede social e página de 2017), prioridade boa.

- Autocompletar: ✅ "centro" (H2 e FAQ: Ryan Gracie e Gracie Barra no Centro); ✅ "infantil" (já havia; entrou Ryan Gracie kids e a academia municipal de 5 a 17 anos); ✅ "academia", "escola", "aula" (a lista); ✅ "gracie" (Gracie Barra Centro e Granja Vianna, Ryan Gracie); ✅ "ares" (perfil oficial no Instagram); ❌ "bem avaliados" (nota do mapa muda; não é fonte); ❌ "guigo", "mb", "alliance", "fratres", "js" (sem site ou página oficial aberta; MBJJ só no mapa, Fratres só no Facebook); ❌ "campeonato" (evento, não cabe no guia).
- PAA: ✅ "Quanto custa jiu-jitsu por mês?" (já; entrou o plano do Wellhub com data); ✅ "Como fica o corpo de quem faz jiu-jitsu?" (H2, link para `jiu-jitsu-emagrece`); ✅ "Quem treina jiu-jitsu é o quê?" (FAQ); ❌ "Quais são os 3 pilares do Jiu Jitsu?" (sem fonte que defina; não é treino).
- Outras pesquisas: ✅ "centro", "infantil", "Ryan Gracie Cotia", "Gracie Barra Cotia"; ✅ "Muay thai cotia", "Boxe cotia" (H2 curta: a Ryan Gracie oferece os dois, pelo Wellhub; link para `beneficios-do-muay-thai`); ❌ "Academia cotia", "Bluefit cotia" (outro tema); ❌ "perto de mim" (é do mapa).
- Visão de IA: não apareceu.
- Quem ranqueia: Instagram da Gracie Barra Cotia Centro (1), notícia da Prefeitura de 2017 (2), Instagram da Ares (3), site da Salvino BJJ (4, não abre neste ambiente), Wellhub Ryan Gracie Centro (5), Facebook da Fratres (6), Brajiu (7). Mapa: Academia MBJJ (4,9; 66), Ares BJJ Academy Cotia (5,0; 73), Gracie centro (4,9; 72).
- Fontes usadas: página de parceira da Ryan Gracie Cotia no Wellhub (endereço, modalidades, horário, plano Basic a R$ 69,99/mês em 28/11) e notícia da Prefeitura de Cotia (22/03/2017, Academia Municipal de Lutas, 5 a 17 anos), com o aviso de confirmar se continua.
- updatedAt 28/11.

**Ficou de fora:** nada que valha artigo. "Muay thai Cotia" e "boxe Cotia" cabem como seção (feito); "campeonato de jiu-jitsu Cotia" é evento sem calendário com fonte.

**Itens de "viram seção":** nenhum aplicado. Os 3 que restam seguem sem fonte (academia mais cara de Alphaville, diária da Gaviões e da Bluefit, sopa de macarrão).

**Proposta de título (espera aprovação):**
- ATUAL: Jiu-Jitsu em Cotia e Granja Viana: Academias e Infantil
- PROPOSTA: Jiu-Jitsu em Cotia: Centro, Granja Viana e Infantil
- MOTIVO: "jiu jitsu cotia centro" é a primeira sugestão do autocompletar e a primeira das outras pesquisas; o título atual não fala do Centro.
- **Aprovado pelo Montinho em 03/12/2026 e trocado no metaTitle.** Linha de base do dia (GSC, 05/11 a 02/12): 32 impressões, 0 clique, posição 15,6. Medir em 28 dias (≈31/12); com esse volume, olhar também se "cotia centro" entra nas consultas.

## 2026-12-03 (rotina diária) — Revisão de `academias-de-jiu-jitsu-em-santana-de-parnaiba`

Evidência: `docs/seo/serp/jiu-jitsu-santana-de-parnaiba-2026-12-03.json` (SerpApi, celular, Santana de Parnaíba; 2 da cota; sem visão de IA e sem "Outras pessoas pesquisaram").

**Formato:** busca local (mapa com 3 academias) e orgânicos de Facebook, Instagram e diretório (Local Treino): concorrentes fracos, prioridade boa.

- Autocompletar: ✅ "fazendinha" (já: Leão Jiu-Jitsu); ✅ "academia de jiu jitsu" (a lista); ✅ "g13bjj alphaville" (já: G13 BJJ Alphaville); ❌ "jiu jitsu santana sp" e "santana são paulo" (bairro de Santana, na Zona Norte de São Paulo: outra cidade).
- PAA: ✅ "Quanto é a mensalidade de jiu-jitsu?" (o H2 de preço passou a usar "mensalidade"; sem valor, porque nenhuma academia da cidade publica preço com fonte); ✅ "O jiu-jitsu tem socos?" (H2 e FAQ, com Toda Matéria e O Povo); ✅ "O Jiu Jitsu deixa a pessoa musculosa?" (H2 e FAQ, sem número, com link para `como-ganhar-massa-muscular` e `jiu-jitsu-emagrece`); ❌ "Como se chama o instrutor de jiu-jitsu?" (título de professor e mestre varia por federação; não achei fonte aberta e não é treino).
- Visão de IA: não apareceu.
- Quem ranqueia: Facebook do C.T Jitsu-Hara (1), Facebook do CT Chiozzi (2), Local Treino da Team Cruz (3), posts e local do Instagram (4 a 9). Mapa: Team Cruz Santana de Parnaíba (4,6; 72), CT Team Silvério (5,0; 98), Blackbox Escola de jiu-jitsu (5,0; 51).
- ❌ Academias novas na lista (Team Silvério, Blackbox, Jitsu-Hara, Chiozzi): só mapa ou Facebook, sem site ou página oficial aberta; mesmo critério da revisão de Cotia.
- A regra da IBJJF não abriu neste ambiente (host bloqueado); a resposta sobre socos usa dois veículos.
- updatedAt 03/12.

**Ficou de fora:** nada que valha artigo. "Jiu jitsu Santana SP" é de outra cidade (não cabe); "instrutor de jiu-jitsu" não tem fonte (não cabe).

**Itens de "viram seção":** nenhum aplicado; os 3 que restam seguem sem fonte.

**Título:** sem proposta. O atual ("Jiu-Jitsu em Santana de Parnaíba: Academias e Infantil") já usa os termos do autocompletar; "mensalidade" ficou no H2.

## 2026-12-04 — Pesquisa de novas pautas de GTA 6 (pedido do Montinho)

Evidência: `docs/seo/serp/gta-6-novas-pautas-2026-12-04.json` (SerpApi: 6 autocompletar exploratórios + 1 busca completa, 8 da cota) e Search Console de 19/11 a 02/12 (consultas com "gta", 117 linhas).

- Vale artigo: G6 (atividades do jogo e quanto gastam na vida real, com as calculadoras) e G7 (anabolizante, gancho do Nate na missão Making Gainz).
- Vira seção em `como-treinar-no-gta-6`: cardio e barra de stamina (a consulta de GTA com mais impressões sem seção própria) e foco.
- Já coberto: academias e localização, personal trainer e o Nate, engordar e emagrecer, sono, proteína, janela de treino.
- Não cabe: "gta 6 comer morango" / "morango mutante" (item de missão que melhora atributos; não é alimentação nem treino, e os primeiros resultados são Instagram e sites de jogo); autocompletar de "dormir", "nutri" e "personal trainer" não trouxe nada de treino.
- 04/12, aplicado: H2 e FAQ "Como fazer cardio no GTA 6" e "Como treinar o foco no GTA 6" em `como-treinar-no-gta-6` (fatos do jogo em dois ou mais guias: Game Rant, KeenGamer, Metaforge, Game8, Dot Esports; basquete, meditação e "saco de pancada na casa do Jason" ficaram de fora por terem só um guia). updatedAt 04/12.
- 04/12, G6 absorvido pela seção de cardio. G7 (anabolizante) pesquisado (`docs/seo/serp/anabolizante-2026-12-04.json`) e não recomendado: intenção de uso no autocompletar e concorrência de ABCD, SBEM e Dasa.

## 2026-12-04 — Título da Calculadora de Calorias na Natação (aprovado pelo Montinho)

| Página | ATUAL | NOVO | Motivo |
|---|---|---|---|
| /ferramentas/calculadora-calorias-natacao | Natação Gasta Quantas Calorias? Calculadora por Nado e Tempo | Natação Gasta Quantas Calorias? Calculadora por Estilo | 60 caracteres passavam do limite do teste (45 a 58); mantém a pergunta que as pessoas digitam e "estilo" é como se chamam crawl, costas, peito e borboleta |

- Linha de base no dia da troca (GSC, 06/11 a 03/12): 7.314 impressões, 30 cliques, CTR 0,41%, posição 5,2. Comparar em 28 dias (≈01/01/2027); se o clique não subir, voltar.

## 2026-12-04 (rotina diária) — Revisão de `quanto-custa-personal-trainer-alphaville`

Último item da fila de "Revisões pendentes". Pesquisa já feita em 18/11 (`docs/seo/serp/calculadora-preco-personal-alphaville-2026-11-18.json`, celular, Barueri); sem busca nova no SerpApi.

- Autocompletar: vazio nas duas buscas (18/11).
- PAA: ✅ "Quanto custa treinar com personal?" (FAQ de quanto custa, com as faixas); ✅ "Vale a pena pagar um personal trainer?" (FAQ já existia); ❌ "Quanto tempo dura uma aula com personal trainer?" (sem fonte; varia por profissional); ❌ "Qual é o melhor personal trainer online?" e "Quanto ganha um personal trainer com consultoria online?" (comparação de profissionais e salário de personal, fora do tema).
- Outras pesquisas e visão de IA: não vieram.
- Quem ranqueia: páginas indisponíveis, PedeGás e Guis (diretórios) e páginas do próprio site; mapa com três personais da região. Concorrência fraca.
- Mudanças: a tabela "R$ 120 a R$ 600+ por sessão" por tempo de mercado (sem fonte) virou as faixas informadas pelo Montinho em 18/11, as mesmas da calculadora de preço (pacote R$ 50–300 / R$ 40–250 por aula; avulsa R$ 100–350 / R$ 90–220, esta de Barueri e Santana pela referência do Personal por Perto; online a partir de R$ 110/mês); saíram números sem fonte (deslocamento R$ 30–100, grupo 25–40% mais barato, "estagna em 3–4 meses", tabela de gastos comparativos, "resultado em 4 a 8 semanas"); saiu "revisão do planejamento alimentar" e "ajustar alimentação básica" (o Montinho não passa dieta); "interior de São Paulo" (Alphaville é Grande São Paulo) saiu com o trecho; "transformaram o corpo em menos de seis meses" virou "com constância". updatedAt 04/12.
- Ficou de fora: nada que valha artigo.
- Itens de "viram seção": os 2 do dia foram as seções de cardio e foco do GTA 6 (aplicadas hoje, a pedido do Montinho). Os 3 antigos seguem sem fonte.
- Título: sem proposta; o atual já tem "quanto custa personal trainer em Alphaville".

## 2026-12-05 (rotina diária) — Revisão de `creatina-engorda` (escolhido pelo Search Console)

A fila de "Revisões pendentes" acabou em 04/12. Escolha pelo Search Console (07/11 a 04/12): 2.926 impressões, 0 clique, posição 9,2, a página com mais impressões entre as de posição 5 a 20 sem clique.

Evidência: `docs/seo/serp/creatina-engorda-2026-12-05.json` (SerpApi, celular, São Paulo; 2 da cota; visão de IA veio na primeira chamada).

- Autocompletar: ✅ "engorda ou emagrece", "engorda ou não", "mulher" (já havia H2); ✅ "se tomar sem treinar", "se não treinar", "se não fizer exercício" (H2 e FAQ novos, com a revisão Part II de Antonio et al. 2025, PMID 39720835: algum benefício muscular sem exercício, mais em quem tem estoque baixo e com saturação); ✅ "incha", "o rosto", "incha a barriga", "barriga" (H2 e FAQ novos: a água fica dentro do músculo; barriga estufada não é essa água, sem causa afirmada por falta de fonte); ✅ "como tomar" (já havia); ❌ "quantos quilos", "em quanto tempo" (sem número confirmado na fonte primária, decisão de 04/11 mantida; o texto já diz que é efeito dos primeiros dias); ❌ "na menopausa" (sem fonte específica aberta; possível pauta).
- PAA: ✅ "A creatina emagrece ou define?" (já: "engorda ou emagrece"); ✅ "O que acontece se eu tomar creatina e não malhar?" (H2 novo); ❌ "Qual é a marca de creatina mais indicada?" (marca, não cabe); ❌ "O que a creatina faz no cabelo?" (fora do tema da página; vira candidata a pauta).
- Outras pesquisas: não vieram.
- Visão de IA: "não engorda, não tem calorias relevantes"; água dentro do músculo "1 a 2 kg nas primeiras semanas" (número sem fonte primária confirmada, não entrou); ganho de massa magra; desconforto digestivo com doses altas; cita Integralmedica (rede social) e outros. O lead do artigo já responde do mesmo jeito direto.
- Quem ranqueia: Instagram (1, 7, 8), blog de farmácia (2), Facebook (3, 5), blog Wise Health (4), Correio Braziliense (6). Concorrência fraca: prioridade boa.
- updatedAt 05/12.

**Ficou de fora:** "creatina faz cair cabelo" (já coberto: seção e FAQ "Creatina causa queda de cabelo?" em `creatina-para-hipertrofia`; não vale artigo novo); "creatina na menopausa" (cabe em `creatina-para-mulheres` se houver fonte); "marca" (não cabe).

**Itens de "viram seção":** nenhum disponível com fonte (os 3 antigos seguem sem fonte).

**Título:** sem proposta. O atual ("Creatina Engorda? O Que Sobe na Balança e Por Quê") já responde à busca; com 0 clique na posição 9, a medição vem depois desta revisão.

## 2026-12-06 (rotina diária) — Revisão de `como-fazer-puxada-fechada` (escolhido pelo Search Console)

Escolha pelo Search Console (07/11 a 04/12): 12.050 impressões, 6 cliques, posição 16,4, a página de blog com mais impressões entre as de posição 5 a 20. Consultas da página (últimos 28 dias): "puxada fechada" 4.837 impressões (posição 7,7, 1 clique), "puxada aberta" 550 (30,3), "puxada fechada barra reta" 332 (7,5), "puxada fechada neutra" 241 (10,7), "puxada alta fechada" 209, "puxada frontal fechada" 164, "puxada fechada pronada" 68, "puxada fechada triangulo" 63, "puxada fechada barra reta trabalha qual musculo" 36.

Evidência: `docs/seo/serp/como-fazer-puxada-fechada-2026-12-06.json` (SerpApi, celular, São Paulo, busca "puxada fechada"; 2 da cota; visão de IA veio na primeira chamada).

- Autocompletar: ✅ "supinada", "triangulo", "barra reta", "neutra", "pronada", "pegada supinada", "pegada neutra" (H2 novo com tabela das três pegadas); ✅ "barra reta trabalha qual musculo" (H3 novo); ✅ "na polia", "maquina", "pulley", "articulada" (definição e FAQ nova); ✅ "costas" (músculos); ❌ "anatômica" e "na barra" (sem fonte para a barra anatômica; "na barra" é a barra fixa, já coberta em `barra-fixa-vs-puxada`).
- PAA: ✅ "Qual a diferença entre puxada alta aberta e fechada?" (tabela refeita com os estudos e FAQ); ✅ "Qual exercício pode substituir puxada pronada?" (FAQ em `como-fazer-pulldown-puxada-frontal`); ❌ "Quais são 6 exercícios para fortalecer as costas?" (já coberto: `treino-de-costas-hipertrofia`); ❌ "Quantas vezes é ideal fazer musculação por semana?" (já coberto: `frequencia-de-treino`).
- Outras pesquisas: não vieram.
- Visão de IA: definição em uma frase (polia alta, mãos próximas, latíssimo do dorso), lista de músculos e passo a passo em 5 itens; **já cita o site** (fonte 7 de 12), ao lado de TikTok, Instagram, YouTube, RepCount, Hipertrofia.org e Treino Mestre. O lead foi reescrito no mesmo formato direto (o que é, músculos, pegadas).
- Quem ranqueia: Instagram (1), TikTok (2), Hercules (3), YouTube Shorts (4), mais 4 vídeos e 10 vídeos curtos. Formato: busca dominada por vídeo; texto sozinho dificilmente passa dos vídeos, mas a concorrência em texto é fraca e a visão de IA já usa a página.
- O que mudou no texto: saiu a divisão "aberta dá largura, fechada dá espessura" (sem fonte) e entraram os estudos: Lusk et al. 2010 (PMID 20543740: pronada ativa mais o dorsal que a supinada, sem efeito da largura; bíceps e trapézio médio iguais), Andersen et al. 2014 (PMID 24662157: ativação parecida entre larguras; 6RM de 80,3 kg na fechada contra 77,3 kg na aberta) e Signorile et al. 2002 (PMID 12423182: aberta pela frente ativou mais o dorsal que a fechada). Resumos conferidos no Europe PMC. Corrigida a FAQ que dizia que barra reta "muda o exercício para puxada aberta". Saíram frases sem fonte ou com promessa ("perde metade do estímulo hipertrófico", "pode irritar impingement", "sinta a diferença em poucas semanas"). Entraram "Não se compare", seção de fontes e 3 FAQs (supinada e bíceps, barra reta, pulley/máquina/articulada).
- Canibalização: `como-fazer-pulldown-puxada-frontal` fica com a puxada aberta e a técnica geral; este fica com a pegada fechada e as três pegadas. Os dois se linkam.
- updatedAt 06/12.

**Ficou de fora:** nada que valha artigo novo. "6 exercícios para costas" e "quantas vezes por semana" já têm artigo; "barra anatômica" não tem fonte.

**Itens de "viram seção" aplicados (os 3 antigos seguem sem fonte; estes dois vieram da pesquisa de hoje):**
1. "Puxada aberta ou fechada: qual a diferença?" (Search Console: "puxada aberta" 550 impressões na posição 30, caindo no artigo errado): H2 novo em `como-fazer-pulldown-puxada-frontal`, com Andersen 2014 e Lusk 2010, e a FAQ "largura ou espessura" corrigida pelos mesmos estudos.
2. "Qual exercício pode substituir a puxada pronada?" (PAA): FAQ nova em `como-fazer-pulldown-puxada-frontal`. updatedAt 06/12.

**Título e descrição (proposta, não aplicada):** linha de base 12.050 impressões, 6 cliques, CTR 0,05%, posição 16,4 (07/11 a 04/12).
- ATUAL: "Como Fazer Puxada Fechada: Técnica Correta" / "Técnica da puxada fechada (pegada neutra): músculos trabalhados, diferença para puxada aberta, posição do tronco e como usar para espessura de costas."
- PROPOSTA: "Puxada Fechada: Supinada, Neutra ou Barra Reta? Como Fazer" / "Puxada fechada é a puxada na polia alta com as mãos próximas e trabalha o grande dorsal. Veja o que muda com triângulo, barra reta ou supinada e qual ativa mais."
- MOTIVO: as palavras digitadas são "supinada", "triângulo", "barra reta", "neutra" e "pronada"; "técnica correta" não aparece. A descrição atual promete "espessura", que o texto não sustenta mais.
- **Aprovado pelo Montinho e aplicado em 06/12/2026.** Medir em 28 dias (≈03/01/2027) contra a linha de base acima; se o clique não subir, voltar.

## 2026-12-07 (rotina diária) — Revisão de `proteina-em-alimentos-tabela-completa` (escolhido pelo Search Console)

Escolha pelo Search Console (07/11 a 04/12): 9.261 impressões, 50 cliques, posição 17,8, o artigo com mais impressões depois da puxada fechada (revisada ontem). Consultas da página (últimos 28 dias): "tabela proteina alimentos" 334 impressões (posição 11,5), "tabela de proteinas" 204 (16,4), "tabela de proteinas dos alimentos" 174 (7,0, 3 cliques), "tabela de proteína dos alimentos por 100g" 48 (6,0), "tabela de proteínas dos alimentos pdf" 27 (25,9).

Evidência: `docs/seo/serp/proteina-em-alimentos-tabela-completa-2026-12-07.json` (SerpApi, celular, São Paulo; 2 da cota; visão de IA veio na primeira chamada).

- Autocompletar: ✅ "por 100g" (lead e nota do ovo por 100 g); ✅ "quantidade de proteína", "gramas de proteína", "principais alimentos", "completa" (tabelas); ✅ "proteína e carboidrato", "carboidrato e gordura" (FAQ que leva à tabela de alimentos do site, com os três macros da TACO); ❌ "pdf" (o site não tem PDF; vira candidato a material para baixar na pauta).
- PAA: ✅ "30g de proteína equivalem a quantos ovos?" (FAQ: 4 a 5 ovos, pela TACO, 13,3 g/100 g); ✅ "Quais carnes são ricas em proteína?" (FAQ pela tabela); ✅ "O que comer para ter 100 g de proteína por dia?" (exemplo de soma de 100 g, sem virar cardápio); ✅ "O que comer no café da manhã que tenha proteína?" (FAQ com ovo, iogurte e cottage).
- Outras pesquisas: não vieram.
- Visão de IA: tabela por 100 g em listas por grupo (carnes, ovos e laticínios, leguminosas), com base na TACO; cita CFN (PDF da TACO), Toda Matéria, Droga Raia, TBCA, YouTube, Instagram e um app. Não cita o site. O lead foi reescrito no mesmo formato direto (o que é, a base, quatro números de exemplo).
- Quem ranqueia: laboratório de análises (1), Calori (2), Etsy (3 e 8), Barrazine (4), Morfyn (5), Pinterest (6), Opas (7). Concorrência fraca (loja, rede social, blog de app).
- O que mudou no texto: lead reescrito; saíram frases sem fonte ("sem proteína a hipertrofia não acontece", "a maioria consome menos", "4 a 5 refeições maximiza", rins "até 2,5 g/kg"); distribuição por refeição agora com Schoenfeld e Aragon 2018 (PMID 29497353, 0,4 g/kg por refeição em pelo menos 4 refeições, conferido no resumo); ovo corrigido para 6,5 g por unidade e 13,3 g/100 g (TACO, base do site); "Como montar um dia" virou "como os números se somam", com aviso de que não é cardápio (regra de não passar dieta); 4 FAQs novas no texto e 1 no schema; FAQ do "mais proteína por 100 g" corrigido (dizia 29-31 g para o frango, a tabela diz 32 g); "Não se compare" e seção de fontes.
- updatedAt 07/12.

**Ficou de fora:** "tabela de proteínas dos alimentos pdf" (27 impressões): o site não tem PDF. Não cabe como artigo; entra como candidato em "Materiais para baixar". Nada vale artigo novo.

**Itens de "viram seção":** nenhum disponível com fonte (os 3 antigos seguem sem fonte).

**Título e descrição (proposta, não aplicada):** linha de base 9.261 impressões, 50 cliques, CTR 0,54%, posição 17,8 (07/11 a 04/12).
- ATUAL: "Proteína em Alimentos — Tabela Completa 2026" / "Tabela completa de proteína em alimentos: carnes, ovos, laticínios, leguminosas e suplementos. Saiba quanto come e como atingir sua meta diária."
- PROPOSTA: "Tabela de Proteína dos Alimentos por 100g (TACO)" / "Tabela de proteína dos alimentos por 100 g, pela TACO: frango, carne, ovo, peixe, laticínios e feijão. Veja quantos ovos dão 30 g de proteína."
- MOTIVO: as buscas são "tabela de proteína dos alimentos" e "por 100g"; "proteína em alimentos" quase não aparece. A descrição atual tem erro ("quanto come") e não diz a base nem a unidade.
- **Aprovado pelo Montinho e aplicado em 07/12/2026.** Medir em 28 dias (≈04/01/2027) contra a linha de base acima; se o clique não subir, voltar.

## 2026-12-08 — Artigos novos `prancha-lateral` e `supino-declinado` (M3b e M4 da pauta)

Pedido do Montinho ("cria os 2 próximos artigos"). Evidência: `docs/seo/serp/prancha-lateral-supino-declinado-2026-12-08.json` (SerpApi, celular, São Paulo; 4 da cota; visão de IA veio na primeira chamada nas duas).

**Prancha lateral**
- Autocompletar: ✅ "com elevação de quadril", "com joelho apoiado", "dos dois lados", "isométrica", "para que serve", "dinâmica", "com rotação", "afina a cintura", "com abdução de quadril", "com elevação de perna", "modificada", "adaptada" (seções de variações, iniciante e FAQ).
- PAA: ✅ "Para que serve?", "Afina a cintura?" (Vispute 2011, sem promessa), "Como fazer?", "Quanto tempo devo ficar?" (prática, sem número inventado).
- Outras pesquisas: ✅ músculos trabalhados, iniciante, abdominal, com halter, dos dois lados, isométrica, quanto tempo; ✅ "prancha frontal" (link para os dois artigos de prancha que já existem).
- Visão de IA: definição em uma frase (isométrico, oblíquos, transverso, quadrado lombar, ombros e glúteos), passo a passo, variação com joelho, erros comuns. Cita TotalPass, Cia Athletica, Instagram, YouTube e TikTok. O lead foi escrito no mesmo formato, com fonte (Ekstrom 2007).
- Quem ranqueia: TotalPass (1), YouTube (2), UOL de 2019 (3), Nike (4); busca com muito vídeo.

**Supino declinado**
- Autocompletar: ✅ máquina, articulado, halteres, barra, polia, "trabalha qual músculo", "pega qual parte", hammer, "é um bom exercício", crossover.
- PAA: ✅ "Para que serve?", "É ruim?", "Diferença entre inclinado e declinado?", "O que substitui?".
- Outras pesquisas: ✅ todas cabem (máquina, halteres, articulado, polia, barra, substituir, qual parte, cross, hammer).
- Visão de IA: banco de 15 a 30 graus para baixo, ênfase na parte de baixo do peitoral, tontura pela cabeça baixa. Cita TotalPass, ge, Treino Mestre, Hipertrofia.org e YouTube. O texto corrige a ênfase com Lauver 2016 e Rodríguez-Ridao 2020 (a parte de baixo ativa igual no reto).
- Quem ranqueia: TotalPass (1), Evox (2), Boa Forma (3), Treino Mestre (4).

**Ficou de fora:** nada. Todas as buscas couberam nos dois artigos.

**Ferramenta:** supino declinado em ARTIGOS_COM_LINK_1RM; prancha lateral em ARTIGOS_SEM_FERRAMENTA.

**Capas:** no padrão (creme, título em duas linhas, três etiquetas, desenho chapado à direita, logo no canto).

## 2026-12-08 — Artigos novos `triceps-no-banco`, `levantamento-terra-sumo` e `abdominal-bicicleta` (M5, M6 e M7 da pauta)

Pedido do Montinho ("cria os 3 próximos artigos"). Evidência: `docs/seo/serp/triceps-banco-terra-sumo-abdominal-bicicleta-2026-12-08.json` (SerpApi, celular, São Paulo; 6 da cota; visão de IA veio na primeira chamada nas três).

**Tríceps no banco**
- Autocompletar: ✅ com halter, quais músculos, ou cadeira, mergulho, como fazer, com peso, em casa, para que serve, é bom; ❌ "no banco inclinado com halteres", "banco reto", "banco scott" (são outros exercícios de tríceps feitos num banco, intenção diferente; o artigo linka o treino de tríceps).
- PAA: ✅ para que serve, como fazer, o que substitui; ✅ "3 melhores exercícios para tríceps" (link para `treino-de-triceps`, que já cobre).
- Outras pesquisas: ✅ com halter, para que serve, substituir, qual músculo, como fazer, mergulho, nome do exercício, é bom; ❌ "máquina", "deitado", "francês" (outros exercícios; francês entra só como substituto).
- Visão de IA: peso do corpo, parte de trás do braço, erros de quadril longe e cotovelo aberto, dor no ombro. Fonte do texto: McKenzie 2022 (PMID 36293792).
- Quem ranqueia: TotalPass, Veja Saúde, UOL (2019), Facebook.

**Levantamento terra sumô**
- Autocompletar: ✅ para que serve, halter, barra, máquina (não existe máquina própria; entra o Smith), quais músculos, barra longa, glúteos, e agachamento sumô, Smith, como fazer, kettlebell, step, barra livre, substituir.
- PAA: ✅ diferença para o agachamento sumô, qual parte trabalha, diferença para o stiff; ✅ "diferença entre levantamento terra e agachamento terra" (explicado na seção "não confunda").
- Outras pesquisas: ❌ "Tata sumo terra", "Sumo terra car" (não têm a ver com exercício).
- Visão de IA: base larga, pontas para fora, mãos por dentro, tronco mais vertical. Fonte do texto: Escamilla 2000 e 2002 (PMIDs 10912892 e 11932579).
- Quem ranqueia: Instagram, Reddit, app, fórum. Concorrência fraca.

**Abdominal bicicleta**
- Autocompletar: ✅ como fazer, benefícios, em pé, para que serve, qual parte, quais músculos, controlado, no ar, com peso, lento, em casa; ❌ "gif" (formato, não cabe em texto) e "solo" (sem intenção clara).
- PAA: ✅ para que serve, como fazer; ❌ "quantos minutos de bike para perder barriga" e "bicicleta ou esteira" (são da bicicleta de pedalar, já cobertas em `bicicleta-emagrece`, que o artigo linka).
- Outras pesquisas: ✅ outro nome, emagrece, em pé, músculos, iniciante, é bom, com peso; ✅ "abdominal infra" e "remador" (link para a série de abdominais); ❌ "máquina" (não existe máquina própria).
- Visão de IA: flexão mais rotação, reto abdominal e oblíquos, fazer devagar, não puxar o pescoço. Sem eletromiografia revisada por pares acessível; o texto não diz que é "o melhor". Fonte do emagrecimento: Vispute 2011.
- Quem ranqueia: Instagram, TotalPass, wikiHow, YouTube.

**Ficou de fora:** nada que valha artigo novo ou seção; as perguntas de bicicleta de pedalar já estão em `bicicleta-emagrece`.

**Ferramenta:** terra sumô em ARTIGOS_COM_LINK_1RM; tríceps no banco e abdominal bicicleta em ARTIGOS_SEM_FERRAMENTA.

## 2026-12-08 — Artigos novos `rosca-21` e `triceps-coice` (M8 e M9 da pauta)

Pedido do Montinho ("cria os próximos 2 artigos"). Evidência: `docs/seo/serp/rosca-21-triceps-coice-2026-12-08.json` (SerpApi, celular, São Paulo; 4 da cota; visão de IA veio na primeira chamada nas duas).

**Rosca 21**
- Autocompletar: ✅ barra, halteres, barra W, polia, cross, barra reta, como fazer, é bom, academia, polia baixa, "barra W para que serve".
- PAA: ✅ qual é, diferença para a rosca direta, é boa para hipertrofia (Havers 2025, sem afirmar que é melhor), como fazer.
- Outras pesquisas: ✅ halter, barra, como fazer, 7 7 7, barra W, polia, é bom, cross, bíceps, quantas séries; ❌ "gif" (formato).
- Visão de IA: 21 repetições em três blocos de 7, carga menor, tronco firme. Cita Treino Mestre, ge, TotalPass, V4 e vídeos. Não há estudo sobre o método 21 em si; o texto diz isso.
- Quem ranqueia: TotalPass, ge, YouTube (Smart Fit), Facebook.

**Tríceps coice**
- Autocompletar: ✅ polia, halteres, unilateral, cross, corda, polia baixa e alta, no cabo, sentado, no banco.
- PAA: ✅ "o que substitui" (com Maeo 2023); ✅ "bíceps ou tríceps mais forte" (FAQ sem afirmação sem fonte); ✅ "exercícios de tríceps" e "o que trabalha o tríceps corda" (links para `treino-de-triceps` e `triceps-corda`, que já cobrem).
- Outras pesquisas: não vieram.
- Visão de IA: isolamento, cabeças lateral e medial, tronco inclinado, cotovelo fixo, versão na polia. O texto não repete a ênfase nas cabeças lateral e medial, que não tem fonte conferida.
- Quem ranqueia: YouTube, Hercules, Instagram, Fisiotube. Busca dominada por vídeo.

**Ficou de fora:** nada que valha artigo ou seção nova.

**Ferramenta:** os dois em ARTIGOS_SEM_FERRAMENTA.

## 2026-12-08 — Revisão `arroz-engorda` (rotina diária; fila de revisões vazia, escolhido pelo Search Console)

Critério: Search Console, 28 dias até 07/12: 10.517 impressões, 8 cliques, CTR 0,08%, posição 9,4 (maior volume entre os artigos de posição 5 a 20 ainda sem pesquisa no SerpApi). Evidência: `docs/seo/serp/arroz-engorda-2026-12-08.json` (SerpApi, celular, São Paulo; 2 da cota).

- Autocompletar: ✅ barriga, à noite, ou emagrece, mais que macarrão, mais que batata, mais que feijão, sim ou não, ou é mito, na dieta, mesmo, a pessoa (já cobertos); ✅ **mais que pão** (novo: linha na tabela, item e FAQ, TACO) e **mais que cuscuz** (item novo; o cuscuz já estava na tabela); ❌ cachorro, galinha (animais).
- PAA: ✅ **"Cortar o arroz ajuda a diminuir a barriga?"** (novo: parágrafo na seção da barriga e FAQ); ✅ "Comer arroz no jantar engorda?" (já coberto em "Arroz à noite"); ✅ "O feijão engorda muito?" (link para `feijao-engorda`); ❌ "Quem tem cálculo renal pode comer arroz?" (orientação médica).
- Outras pesquisas: não vieram.
- Visão de IA: "o arroz por si só não engorda", escumadeira de arroz branco ≈ 109 kcal, integral e parboilizado 123–124 kcal em 100 g, problema no restante do prato. Cita Tua Saúde, Raphael Nutri, Terra, redes sociais e **este artigo** (fonte 5). O lead já responde do mesmo jeito (109 kcal, total do dia); parboilizado ficou de fora por não estar na TACO.
- Quem ranqueia (celular, SP): Facebook, Diário GM, Projeto Mestre Cuca, Instagram (2), Reddit, Mundo Ecologia, Setyou. Concorrência fraca (rede social e fórum).

**Ficou de fora:** cálculo renal (não cabe: orientação médica); cachorro e galinha (não cabe).

**Título (aprovado pelo Montinho e aplicado em 08/12; medir em 05/01/2027):** ATUAL "Arroz Engorda? Calorias por Colher e Arroz à Noite" / PROPOSTA "Arroz Engorda? Barriga, à Noite e Calorias por Colher" / MOTIVO "barriga" é a primeira sugestão do autocompletar e não está no título; CTR de 0,08% em 10,5 mil impressões. Linha de base: 10.517 impressões, 8 cliques, posição 9,4.

## 2026-12-08 — Seções aplicadas (pauta, seção 2)

- `panetone-engorda`: H2 e FAQ **"Chocotone engorda?"** (fatia de 80 g, 310 a 390 kcal, com as fontes de rótulo que o artigo já usa; 67 a 84 min de caminhada a 3,8 METs, 70 kg). Origem: levantamento de fim de ano de 08/12.
- `como-manter-dieta-festas-fim-de-ano`: H2 **"Happy hour e confraternização da empresa"** com tabela da TACO (cerveja pilsen 40,7 kcal/100 ml; batata frita 267; mandioca frita 300; coxinha 283; pastel de carne frito 388; amendoim torrado 606 kcal/100 g) e hábitos gerais, sem prescrição. Origem: Google Trends de 08/12 (`confraternização` 5x em dezembro).

## 2026-12-08 — Artigos novos de fim de ano: `academia-abre-no-natal-e-ano-novo-2026` (F1) e `presente-de-natal-para-quem-treina` (F4)

Pedido do Montinho ("Pode fazer"). Evidência: `docs/seo/serp/fim-de-ano-2026-12-08.json` (SerpApi, celular, São Paulo; 4 da cota; a visão de IA de F1 veio só com page_token e não foi pedida a segunda etapa).

**Academia abre no Natal**
- Autocompletar: ✅ Smart Fit abre no Natal, alguma academia abre, academias abrem, academia aberta no Natal; ❌ Gaviões (o site da rede não abre neste ambiente e não publica horário: sem fonte, fica de fora até ter); ❌ "academia aberta no domingo em Natal" (cidade de Natal, RN).
- PAA: ✅ "A Smart Fit fecha no Natal?" (FAQ, com o que a rede publicou até 08/12); ❌ "Tem academia 24 horas no Brasil?" (sem fonte de horário de feriado das 24 horas da região); ❌ "Pode fazer academia na hora do almoço?" e "Quanto custa 1 mês de personal?" (fora do tema).
- Outras pesquisas: ❌ todas sobre a cidade de Natal (RN) ou "academia perto de mim".
- Quem ranqueia: posts de Instagram de academias e notícias de Natal (RN). Sem página que responda por unidade. Há mapa (busca local).
- Fonte: páginas oficiais das 5 unidades da Smart Fit em Barueri (horário de feriado). Bluefit, Bodytech e Bio Ritmo não mostraram horário no site neste ambiente. Natal e Ano Novo 2026 sem horário especial publicado: a página diz "aguardando a rede divulgar" e tarefas agendadas conferem de novo em 19/12 e 23/12.

**Presente para quem treina**
- Autocompletar: ✅ musculação, academia, jiu-jitsu, muay thai, crossfit, "gosta de treinar", ideias, cesta, treinador de academia, treinador de corrida (como "presente para quem corre"); ❌ treinador de futebol, futsal, natação, vôlei (outro público); ✅ "masculino" (os itens servem; o texto não separa por gênero).
- PAA: ✅ o que pessoas fitness gostam de ganhar, rato de academia, presente para personal; ❌ "presente para um físico" (não é fitness).
- Outras pesquisas: ✅ presente fitness para homem e feminino, presentes criativos; ❌ "presente fitness comida" (o site não passa dieta; suplemento só o que a pessoa já usa).
- Visão de IA: lista por faixa de preço com produto e marca (coqueteleira, garrafa, mini band, corda, meias; roupa, cinto, rolo; tênis), cita Netshoes, Estadão, G1, Droga Raia. O texto segue a mesma organização prática, sem preço, marca nem afiliado.
- Quem ranqueia: lojas (On, Netshoes, adidas, Imaginarium), Pinterest, Reddit, G1 de 2022.

**Ficou de fora e vale pauta:** nada novo (o "Tem academia 24 horas" já tem `academia-24-horas-alphaville` e `-barueri`).

**Ferramenta:** os dois em ARTIGOS_SEM_FERRAMENTA. **Capa:** padrão vetorial do site.

## 2026-12-08 — Artigos novos de fim de ano: `treinar-de-ressaca` (F3), `calorias-do-espumante` (F2) e `metas-de-treino-para-2027` (F5)

Pedido do Montinho ("pode seguir com os outros da lista"). Evidência: `docs/seo/serp/fim-de-ano-b-2026-12-08.json` (SerpApi, celular, São Paulo; 8 da cota, contando a busca "como não desistir da academia", que mostrou sobreposição com `como-criar-habito-de-treinar` e fez o F5 virar "metas de treino para 2027").

**Treinar de ressaca**
- Autocompletar: ✅ faz mal, ou descansar, hipertrofia, pode, musculação, devo, compensa, jiu-jitsu, é bom.
- PAA: ✅ quanto tempo a ressaca fica no corpo (só o que Verster 2020 sustenta: começa quando o álcool no sangue chega perto de zero); ✅ cerveja depois do treino (Barnes 2014: 0,5 g/kg); ❌ quantas vezes fazer academia por semana e treinar resfriado (outros artigos).
- Visão de IA: não treinar pesado, desidratação, sobrecarga do coração, "suar o álcool" é mito, treino leve se a ressaca for leve; cita Drauzio Varella, CNN, ge, Droga Raia. O texto responde na mesma linha, mas só afirma o que tem estudo conferido (caminhada de 15,8 km, síntese proteica); "sobrecarga do coração e do fígado" ficou de fora por falta de fonte primária aberta.
- Quem ranqueia: Webrun, Sport Life, Olhar Digital, Reddit. Concorrência média, sem estudo citado.

**Calorias do espumante**
- Autocompletar: ✅ brut, moscatel, demi-sec, extra-brut, nature, rosé, prosecco, sem álcool, zero; ❌ marcas (Salton, Garibaldi, Casa Perini: sem rótulo conferido).
- PAA: ✅ 100 ml de brut, espumante ou cerveja, 750 ml, bebida que menos engorda.
- Visão de IA: 70 a 120 kcal por taça de 125 a 150 ml, por classe; cita Instagram, FatSecret, lojas. O texto dá a faixa por classe com a conta mostrada (lei + fatores da Anvisa) e diz que é cálculo.
- Quem ranqueia: Instagram, tabelas genéricas, lojas. Concorrência fraca.
- Formato: os primeiros resultados são tabelas; o artigo tem tabela por tipo e por dose. A calculadora (somar o que bebeu) fica na pauta como F2b.

**Metas de treino para 2027**
- "metas de treino para 2027": só Instagram na primeira página, sem PAA útil. ✅ meta, frequência, hábito, desistência (Sperandei 2016; Kaushal e Rhodes 2015). ❌ PAA aleatórias ("o que acontecerá em 2027", "3/7 na musculação").
- De "como não desistir da academia": ✅ dias fixos, começar pequeno, anotar evolução (como critério prático); ❌ "método 12-3-3-30" (vale artigo: entra na pauta).

**Ficou de fora e vale pauta:** "método 12-3-3-30" (esteira inclinada; conferir com `caminhada-na-esteira-inclinada` antes: pode ser seção); calculadora de calorias das bebidas (F2b).

**Ferramenta:** os três em ARTIGOS_SEM_FERRAMENTA (o de bebidas com a pendência da F2b). **Capas:** padrão vetorial do site.

## 2026-12-09 — Ferramenta nova: Calculadora de Calorias de Bebidas (F2b)

Pedido do Montinho ("pode fazer a calculadora de bebidas"). Evidência: `docs/seo/serp/calculadora-bebidas-2026-12-09.json` (SerpApi, celular, São Paulo; 2 da cota: página de "calculadora de calorias de bebidas alcoólicas" + autocompletar de "calorias bebidas alcoólicas").

- Autocompletar: ✅ tabela, ranking, comparativo (a página tem a tabela em ordem crescente e a seção "quais têm menos calorias"); ❌ "calorias bebida alcohólica" (espanhol).
- PAA: ✅ "Quantas calorias tem 1 cerveja 350ml?" (H2 e FAQ, TACO); ✅ "Qual o cálculo para saber as calorias?" (H2 com a conta da Anvisa e FAQ); ✅ "Quais bebidas alcoólicas têm menos calorias?" (H2 e FAQ); ❌ "Quanta bebida para 40 pessoas?" (planejar compra de festa, outro assunto).
- Outras pesquisas: nenhuma veio.
- Visão de IA: apareceu, mas só com page_token, que expirou antes da segunda etapa; não foi pedida de novo para não gastar cota.
- Quem ranqueia: oenofrance (vinícola francesa), naocontocalorias (drinks), cheers.im e miniwebtool (em espanhol), decoractive (quantidade de bebida para festa), Catraca Livre (notícia de app), DRINKiQ. Concorrência fraca: nenhuma calculadora em português que some doses com a conta mostrada.
- Formato: os primeiros resultados são calculadoras e tabelas, então a página é ferramenta com tabela logo abaixo.

**Números:** cerveja e cachaça pela TACO; vinho, espumante e destilado pela conta da Anvisa (IN 75/2020: 7 kcal/g de álcool, 4 kcal/g de carboidrato; álcool a 0,789 g/ml), com o teor de cada bebida mostrado na tela e dentro da faixa da lei. Os valores batem com a tabela de `calorias-do-espumante` (teste em `scripts/bebidas-test.ts`).

**Ficou de fora e vale pauta:** nada novo ("quanta bebida para 40 pessoas" não cabe: é compra de festa, não treino).

**Ferramenta:** registro `ARTIGOS_COM_CALCULADORA_BEBIDAS` (4 artigos); `calorias-do-espumante` saiu de ARTIGOS_SEM_FERRAMENTA.

## 2026-12-09 (rotina diária) — Revisão de `polichinelo-emagrece` (escolhido pelo Search Console)

Fila de revisões vazia; escolhido pelo Search Console (28 dias): 11.268 impressões, 34 cliques, CTR 0,3%, posição 7,8. Buscas do GSC: "polichinelo emagrece" (1.639), "polichinelo emagrece a barriga" (326), "quantos polichinelos por dia para perder barriga" (122), "quantos polichinelos para emagrecer 1 kg" (115), "fazer polichinelo todos os dias emagrece" (98).

Evidência: `docs/seo/serp/polichinelo-emagrece-2026-12-09.json` (SerpApi, celular, São Paulo, busca "polichinelo emagrece"; 2 da cota; visão de IA veio na primeira chamada).

- Autocompletar: ✅ quantos quilos por semana, quantas calorias, quantos por dia, mais que caminhada, igual pular corda, para iniciantes (FAQ e tabela já existentes); ✅ braços, costas, rosto, pernas (seção nova "Polichinelo emagrece a barriga?", com Vispute 2011); ❌ "emagrece rápido" e "emagrece muito" (promessa).
- PAA: ✅ "Quantos minutos de polichinelo para emagrecer?" (seção nova com a OMS 2020: 75 a 150 min/semana vigorosos ≈ 11 min/dia); ✅ "O que acontece com o corpo se fizer polichinelo todo dia?" (seção e FAQ novas); ✅ "Quantos polichinelos para perder 1 kg?" (FAQ existente); ✅ "Porque polichinelo perde barriga?" (seção nova: não perde de forma localizada).
- Outras pesquisas: ✅ barriga, quilos por semana, qual parte do corpo, benefícios, 1 kg, braços, 100 polichinelos, quantos por dia, sem impacto, quantas calorias; ✅ "polichinelo e agachamento emagrece" (circuito já descrito).
- Visão de IA: "Sim, ajuda, desde que faça parte de uma rotina com déficit calórico e constância", em lista (gasto, fôlego, sem equipamento; HIIT, entre séries, versão sem salto). Cita Smart Fit, Tua Saúde, Hipertrofia.org, **este artigo** e TotalPass. O lead ganhou a mesma resposta direta, com o número (7 a 9 kcal/min para 70 kg).
- Quem ranqueia: Smart Fit, YouTube, TotalPass, Tua Saúde, YouTube, este artigo (6º), Instagram, Facebook. Concorrência média: páginas de rede de academia e vídeo, sem número de gasto nem fonte.
- Formato: texto com vídeos acima; o artigo já tem Short embutido e link para a calculadora.

**Mudou no texto:** resposta curta no topo; seções novas "Polichinelo emagrece a barriga?" (Vispute et al., 2011) e "O que acontece se fizer polichinelo todo dia?" (com os minutos da OMS, Bull et al., 2020); FAQ nova do "todo dia"; "Não se compare"; duas referências. `updatedAt` 2026-12-09. Números de gasto conferidos com lib/polichinelo.ts (5,5 e 7,5 METs: 6,7 e 9,2 kcal/min para 70 kg).

**Ficou de fora e vale pauta:** nada novo. "Emagrece rápido" e "emagrece muito" não cabem (promessa).

**Viram seção (2 por dia):** nenhum aplicado. Os 3 itens que sobram na seção 2 da pauta continuam travados por falta de fonte (mensalidades de Alphaville, diária da Gaviões e da Bluefit, sopa de macarrão).

## 2026-12-10 (rotina diária) — Revisão de `uva-passa-engorda` (escolhido pelo Search Console)

Fila de revisões vazia; escolhido pelo Search Console (28 dias): 4.980 impressões, 1 clique, posição 10,1, sem pesquisa anterior. Buscas do GSC: "uva passa engorda" (1.074), "uvas passas engorda" (438), "uva passas engorda" (221), "passas engorda" (108), "comer uva engorda" (57), "quantas calorias tem uva" (38).

Evidência: `docs/seo/serp/uva-passa-engorda-2026-12-10.json` (SerpApi, celular, São Paulo, busca "uva passa engorda"; 2 da cota; visão de IA veio na primeira chamada).

- Autocompletar: ✅ muito, calorias, seca, faz engordar (já cobertos); ✅ "para engordar" e "ajuda engordar" (seção nova); ✅ "na salada", "granola com", "iogurte natural com" (a seção de dieta já fala de misturar a uma refeição); ❌ preta e branca (sem dado separado de fonte confiável); ❌ "com amendoim", "e ameixa seca" (outros alimentos; não cabem sem tabela própria); ❌ "google uva passa engorda" (ruído).
- PAA: ✅ "Quanto de uva passa eu posso comer por dia?" (seção nova: não há quantidade oficial; medidas do IBGE); ✅ "Quantas calorias tem 1 colher de sopa de uva passa?" (18 g, cerca de 54 kcal, IBGE + valor do artigo); ✅ "O que é mais calórico, banana ou uva?" (TACO: banana prata 98, nanica 92, uva Itália 53); ❌ "Qual é a fruta mais calórica?" (assunto de outro artigo; vai à pauta).
- Outras pesquisas: nenhuma veio.
- Visão de IA: "não engorda sozinha, mas pode favorecer o ganho de peso se comer em excesso"; 290 a 300 kcal em 100 g; porção de 1 a 2 colheres de sopa; saciedade menor que a da uva fresca. Cita Globo, Instagram, ge, Tua Saúde, Abril, **este artigo** e YouTube. O artigo já respondia do mesmo jeito; ganhou a colher de sopa com o peso do IBGE.
- Quem ranqueia: Nutritécnica, blog de artrite, Facebook, portal regional, Dr. Rondó, Instagram, Proteste. O site não aparece entre os 7 orgânicos do celular, apesar de citado na visão de IA. Concorrência fraca (rede social e blogs sem tabela).

**Mudou no texto:** seções novas "Quanto de uva passa posso comer por dia?", "O que é mais calórico, banana ou uva?" e "Uva passa ajuda a engordar?"; tabela com 1 passa, 1 e 2 colheres de sopa cheias; 4 FAQs novas; fontes atualizadas (IBGE colher e unidade; TACO bananas). `updatedAt` 2026-12-10.

**Ficou de fora e vale pauta:** "Qual é a fruta mais calórica?" (PAA). O acervo tem só `melhores-frutas-para-emagrecer` e `frutas-antes-do-treino`; um ranking de frutas por caloria com a TACO cabe. Entrou na pauta.

**Viram seção (2 por dia):** nenhum aplicado; os 3 itens que sobram continuam travados por falta de fonte.

## 2026-12-11 (rotina diária) — Revisão de `whey-protein-para-quem-usa-mounjaro` (escolhido pelo Search Console)

Fila de revisões vazia; escolhido pelo Search Console (28 dias): 5.494 impressões, 10 cliques, posição 9,3, sem pesquisa anterior. Buscas do GSC: "qual melhor whey protein para quem toma mounjaro" (362), "whey para quem toma mounjaro" (114), "whey protein para quem toma mounjaro" (87), "qual o melhor whey isolado para quem toma mounjaro" (65), "quem toma mounjaro pode tomar whey?" (47).

Evidência: `docs/seo/serp/whey-protein-para-quem-usa-mounjaro-2026-12-11.json` (SerpApi, celular, São Paulo, busca "qual melhor whey protein para quem toma mounjaro"; autocompletar de "whey para quem toma mounjaro"; 2 da cota).

- Autocompletar: ✅ qual o melhor, é bom, indicado, recomendado, serve, tipo de whey, isolado, hidrolisado, concentrado (seção nova "Qual o melhor whey para quem toma Mounjaro?" e FAQ); ✅ "creatina ou whey" e "whey e creatina" (seção e FAQ novas); ❌ "receitas com whey" (receita é plano alimentar, fora do serviço).
- PAA: ✅ "Quem toma Mounjaro pode tomar creatina e whey protein?"; ✅ "Qual proteína devo comer tomando Mounjaro?" (link já existente para proteina-para-quem-usa-mounjaro); ❌ "Qual o melhor suplemento para quem está tomando Mounjaro?" (vale artigo, vai à pauta como M22); ❌ "Qual a melhor marca de whey isolado para emagrecer?" (marca; o comparador de whey responde pelo preço da proteína, sem ranking de marca).
- Outras pesquisas: nenhuma veio.
- Visão de IA: "o isolado costuma ser a melhor escolha geral, o hidrolisado se há muito enjoo"; diferenças entre isolado, hidrolisado e concentrado; rótulo com 20 g ou mais por dose; pouco líquido e goles devagar. Cita Complete Bari, Growth, IndCaps, Instagram e YouTube; não cita o site. O artigo responde no topo, mas sem prometer "melhor": não há estudo comparando os tipos em quem usa tirzepatida.
- Quem ranqueia: os 10 primeiros do celular são reels do Instagram. Concorrência fraca; o site não aparece entre eles (posição média 9,3 no GSC, que soma computador).

**Mudou no texto (e por quê):** resposta curta no topo; seções "Qual o melhor whey" e "Creatina e whey juntos?"; 3 FAQs novas; "Não se compare". Correções de regra: saíram a "regra prática que uso com meus alunos" (quanto da proteína vem da comida, que é decisão do nutricionista) e o "plano integrado de treino e nutrição" do CTA. Correções de fonte: o link de "Stokes 2015" levava a Antonio et al. 2015 e o de "Helms 2014" a Pasiakos et al. 2013; agora Pasiakos 2013 (dobro da proteína recomendada preservou mais massa magra no déficit) e Helms 2014 (PMID 24092765) estão com o texto certo; Morton 2018 deixou de dizer que o efeito é maior em déficit (o estudo diz: maior em treinados, menor com a idade). Saíram afirmações sem fonte: "300-400 ml de água", "gordura do leite piora a náusea" (virou sugestão), "Mounjaro age no sistema nervoso autônomo". Removido o bloco `faqSchema` com perguntas de creatina, BCAA e pré-treino que não são desta página (o campo não é usado pelo site). `updatedAt` 2026-12-11.

**Ficou de fora e vale pauta:** M22 (suplementos para quem usa Mounjaro).

**Viram seção (2 por dia):** nenhum aplicado; os 3 itens que sobram continuam travados por falta de fonte.

### 2026-12-12 — Título e descrição de `whey-protein-para-quem-usa-mounjaro` trocados (aprovado pelo Montinho)

- Título: "Whey Protein e Mounjaro: Quando Tomar e Como Evitar Náusea" → "Whey para Quem Toma Mounjaro: Qual o Melhor e Como Tomar".
- Descrição: "Uma dose de 30 g entrega cerca de 25 g de proteína…" → "Quem toma Mounjaro pode tomar whey. Veja a diferença entre isolado, hidrolisado e concentrado, se dá para juntar com creatina e como evitar o enjoo."
- Linha de base (GSC, 28 dias até 09/12/2026): 5.494 impressões, 10 cliques, CTR 0,18%, posição 9,3. Medir em 09/01/2027; se o clique não subir, voltar.

## 2026-12-12 (rotina diária) — Revisão de `quantas-calorias-tem-1kg-de-gordura` (escolhido pelo Search Console)

Fila de revisões vazia; escolhido pelo Search Console (28 dias até 12/12): 5.318 impressões, 3 cliques, CTR 0,06%, posição 15,1. A pesquisa anterior (14/10) era do Answer the Public, sem SerpApi.

Evidência: `docs/seo/serp/quantas-calorias-tem-1kg-de-gordura-2026-12-12.json` (SerpApi, celular, São Paulo, busca "quantas calorias tem 1kg de gordura" e autocompletar; 2 da cota).

- Formato: a primeira página não tem calculadora nem vídeo no topo; é texto (ge 2014, Herbalife, Boa Forma, Marcos Hirata, MD.Saúde) e 3 reels do Instagram. Concorrência fraca (rede social e página antiga).
- Autocompletar: ✅ "corporal", "no corpo", "humana" (resposta no lead); ✅ "quantas calorias 1kg de gordura gasta" (seção e FAQ novas, Wang 2010); ✅ "tem que gastar/queimar para perder 1kg" (seção de déficit já existente); ✅ "tem que comer para ganhar 1kg de gordura" (FAQ nova); ❌ "1kg de picanha sem gordura" (outra intenção, alimento).
- PAA: ✅ "Quantas calorias queima 1 kg de gordura?" (seção e FAQ novas); ✅ "Quantas calorias por dia para perder 5 kg?" (FAQ reescrita com o déficit por dia em 2 e 3 meses); ✅ "Quanto tempo leva para perder 1 kg de gordura?" (FAQ nova); ✅ "Quantas kcal tem 1kg de gordura?" (lead).
- Outras pesquisas: ✅ "quantas calorias para perder 1kg", "1.000 calorias é 1 kg", "1 kg de gordura e 1 kg de músculo", "calorias para perder 1 kg por semana", "quantas calorias tem 1 kg de músculo", "1 kg de gordura corporal" (já cobertas no texto e no FAQ); ❌ "como perder 1kg em 3 dias", "como perder 7.700 calorias por dia" (promessa); ❌ "cardápio para emagrecer 1 kg por dia", "perder 1 kg por semana com jejum intermitente" (dieta); ❌ "como perder 1 kg de gordura por semana", "perder 1 kg por semana é saudável" (cabem em `quantos-quilos-da-para-perder-por-mes`; foram para a seção 2 da pauta).
- Visão de IA: resposta curta, "cerca de 7.700 calorias (estimativas entre 7.000 e 7.700)", lista com o motivo (tecido adiposo tem água e proteína; 9 kcal/g da gordura pura) e um exemplo de déficit. Cita ge (2014), Boa Forma, MD.Saúde, YouTube e Instagram. O lead passou a responder do mesmo jeito: número e motivo na primeira frase.

**Mudou no texto (e por quê):** lead com o número e o motivo; seção nova "Quantas calorias 1 kg de gordura queima por dia?" (4,5 kcal/kg/dia do tecido adiposo e 13 do músculo, Elia, conferido por Wang et al. 2010, PMID 20962155); 3 FAQs novas (tempo para perder 1 kg, quanto 1 kg de gordura gasta, quanto para ganhar 1 kg) e a de 5 kg reescrita por dia; referência nova. Correção de regra: o CTA falava em "aplicar essa matemática com um plano feito para o seu corpo" (soava como plano alimentar); agora diz que a conta da comida é com o nutricionista e a do treino é com ele. updatedAt 12/12.

**Título e descrição:** proposta enviada ao Montinho (não trocados).

**Ficou de fora e vale pauta:** nada novo. "Perder 1 kg por semana é saudável?" vira FAQ de `quantos-quilos-da-para-perder-por-mes`.

**Viram seção (2 por dia):** nenhum aplicado; os 3 itens que sobravam continuam travados por falta de fonte. O item novo de hoje (perder 1 kg por semana) tem fonte possível, mas foi registrado hoje e fica para a próxima rotina.

### 2026-12-12 — Título e descrição de `quantas-calorias-tem-1kg-de-gordura` trocados (aprovado pelo Montinho)

- Título: "Quantas Calorias Tem 1 kg de Gordura? Calcule o Déficit" → "Quantas Calorias Tem 1 kg de Gordura? E Quanto Tempo Leva para Perder".
- Descrição: "A régua funciona no papel, mas o corpo não é calculadora…" → "1 kg de gordura corporal guarda cerca de 7.700 kcal, não 9.000. Veja quanto déficit por dia leva a 1 kg, em quanto tempo e quanto a gordura gasta parada."
- Linha de base (GSC, 28 dias até 12/12/2026): 5.318 impressões, 3 cliques, CTR 0,06%, posição 15,1. Medir em 09/01/2027; se o clique não subir, voltar.

## 2026-12-13 (rotina diária) — Revisão de `crossover-vs-crucifixo` (escolhido pelo Search Console)

Fila de revisões vazia; escolhido pelo Search Console (28 dias até 12/12): 5.100 impressões, 10 cliques, CTR 0,2%, posição 16,7. A pesquisa anterior (14/10) era do Answer the Public, sem SerpApi.

Evidência: `docs/seo/serp/crossover-vs-crucifixo-2026-12-13.json` (SerpApi, celular, São Paulo, busca "crossover ou crucifixo" e autocompletar; 2 da cota).

- Formato: a primeira página tem vídeos curtos (Leandro Twin, shorts) e 2 reels/tiktoks entre os orgânicos; o site aparece em 4º no celular e é citado na visão de IA. O texto concorre com vídeo; não dá para fazer vídeo aqui, fica registrado.
- Autocompletar: ✅ "na polia", "no cabo", "com halteres", "reto", "inclinado", "qual o melhor", "diferença", "polia alta ou crucifixo" (seções e FAQs existentes e a nova seção de nomes).
- PAA: ✅ "Qual é melhor, crossover ou crucifixo?" (lead reescrito); ✅ "Posso substituir o crucifixo no crossover?" (seção e FAQ novas); ✅ "Qual exercício é melhor para mim: crucifixo na polia ou crossover?" (seção nova: é o mesmo exercício; FAQ nova); ✅ "Qual músculo trabalha o crossover?" (já existia).
- Outras pesquisas: ✅ "crucifixo crossover polia baixa", "crossover com halteres no banco", "crucifixo com halteres", "crucifixo na máquina", "crossover na polia" (já cobertas); ✅ "qual exercício substitui o crossover polia alta" (parágrafo e FAQ novos).
- Visão de IA: lista curta, "crucifixo foca no alongamento e perde tensão no topo; crossover mantém tensão em quase todo o arco", depois "qual escolher". Cita Treino Mestre, TikTok, este site, Instagram, Reddit e YouTube. O lead passou a responder do mesmo jeito na primeira frase.
- Quem ranqueia: Instagram, fórum hipertrofia.org, RepCount, este site, YouTube, Treino Mestre. Concorrência fraca (rede social, fórum).

**Mudou no texto (e por quê):** lead com a resposta direta; seção nova "Crucifixo na polia, crucifixo no crossover e crossover: é a mesma coisa?"; substituto da polia alta; 3 FAQs novas. Correções: a citação vaga "Journal of Human Kinetics, 2022" saiu e entrou Maeo et al. 2023 (PMID 35819335), dito como evidência de outro músculo; a tabela "Análise por objetivo" deixou de afirmar "melhor escolha" e "menor risco articular" sem fonte; o FAQ "supino é insubstituível" foi suavizado; o atributo title do vídeo estava quebrado (aspas a mais). updatedAt 13/12.

**Título e descrição:** sem proposta de troca. O título atual já usa as palavras do autocompletar ("qual o melhor", "halteres", "máquina") e a página já é citada na visão de IA.

**Ficou de fora e vale pauta:** nada; todas as buscas couberam.

**Viram seção (2 por dia):** 1 aplicado. "Perder 1 kg por semana é saudável? / Como perder 1 kg de gordura por semana" entrou como 2 FAQs em `quantos-quilos-da-para-perder-por-mes` (fonte: Jensen et al. 2014, já citada no artigo, e a conta dos 7.700 kcal; sem cardápio). updatedAt 13/12. Os outros 3 itens continuam travados por falta de fonte.

## 2026-12-14 (rotina diária) — Revisão de `treino-upper-lower-superior-inferior` (escolhido pelo Search Console)

Fila de revisões vazia; escolhido pelo Search Console (28 dias até 12/12): 5.035 impressões, 29 cliques, CTR 0,58%, posição 12,1. Sem pesquisa do SerpApi antes.

Evidência: `docs/seo/serp/treino-upper-lower-superior-inferior-2026-12-14.json` (SerpApi, celular, São Paulo, busca "treino upper lower" e autocompletar; 2 da cota).

- Formato: texto e fichas (Smart Fit, Treino Mestre, Hipertrofia.org de 2014, Netshoes, este site em 6º, Scribd), um reel e vídeos. Concorrência média; o Hipertrofia.org é página antiga.
- Autocompletar: ✅ 4 dias, 5 dias, 3 dias, masculino, feminino, 5 dias masculino/feminino, é bom para hipertrofia, é bom, push pull legs, ficha (já cobertos); ✅ avançado e masculino avançado (seção e FAQ novas); ❌ pdf (o site não publica PDF); ❌ reddit (fórum).
- PAA: ✅ "O que é um treino upper lower?", "Como funciona upper lower?", "Qual é a tabela de treino para upper e lower?", "Qual o melhor treino para upper e lower?" (já cobertos pelo lead, pelas fichas e pela tabela de dias).
- Outras pesquisas: ✅ masculino, feminino, 4 dias, 3 dias, 3x, completo, é bom (já cobertos); ✅ avançado, 5x5, calistenia (seções novas); ❌ pdf; ❌ "Pacholok" (pessoa).
- Visão de IA: explicação de uma frase, semana de 4 dias em lista (segunda a sexta), alternativa de 3 e 2 dias, ficha básica; cita Smart Fit, Netshoes, YouTube, Instagram e Hipertrofia.org. O artigo já responde nesse formato (lead e tabela de dias).
- Quem ranqueia: Smart Fit, Treino Mestre, Hipertrofia.org (2014), Netshoes, Instagram, este site, Scribd.

**Mudou no texto (e por quê):** seções novas "Treino Upper Lower Avançado", "Upper Lower 5x5" e "Upper Lower em Casa ou na Calistenia"; 3 FAQs novas (full body, avançado, calistenia). Correções: a seção de hipertrofia dizia que treinar 2x por semana é "uma das estratégias mais consistentes", contra a revisão de 2019 que o próprio artigo cita (frequência não muda a hipertrofia com o mesmo volume); "12–18 séries por grupo" contradizia o FAQ de 10 séries, agora as duas partes dizem o mesmo. updatedAt 14/12.

**Título e descrição:** sem proposta. O título atual já usa os termos do autocompletar (2, 3, 4 e 5 dias, masculino e feminino).

**Ficou de fora e vale pauta:** nada. "pdf" não cabe (o site não publica PDF); "Pacholok" é pessoa; "reddit" é fórum.

**Viram seção (2 por dia):** nenhum aplicado; os 3 itens que sobram continuam travados por falta de fonte.

## 2026-12-15 (rotina diária) — Revisão de `caminhada-na-esteira-inclinada` (escolhido pelo Search Console)

Fila de revisões vazia; escolhido pelo Search Console (28 dias até 12/12): 4.308 impressões, 14 cliques, CTR 0,32%, posição 13,2. Sem pesquisa do SerpApi antes.

Evidência: `docs/seo/serp/caminhada-na-esteira-inclinada-2026-12-15.json` (SerpApi, celular, São Paulo, busca "caminhada na esteira inclinada" e autocompletar; 2 da cota).

- Formato: vídeos curtos e reels no topo; orgânicos de Instagram, TreinoAI, Veja Saúde, Vogue, UOL e Welltrainer. O site não aparece entre os 6 primeiros do celular. Texto concorre com vídeo.
- Autocompletar: ✅ emagrece, fazer, calorias, benefícios, com inclinação (já cobertos); ✅ "corrida na esteira ou caminhada inclinada" (FAQ nova com a conta).
- PAA: ✅ "Qual a vantagem de caminhar na esteira inclinada?" (seção existente); ✅ "Quantos minutos de esteira inclinada por dia?" (FAQ nova); ✅ "Qual a inclinação ideal para caminhada na esteira?" (FAQ nova); ✅ "O que emagrece mais, corrida ou caminhada inclinada?" (FAQ nova: 320 contra 315 kcal em 30 min para 70 kg).
- Outras pesquisas: ✅ queima mais calorias, benefícios, glúteo, quanto tempo, 30 minutos queima quantas calorias, 12 3 30, ou escada, ou corrida (já cobertos ou FAQ nova); ✅ perder barriga, engrossar as pernas, pode correr (seção e FAQs novas); ❌ HIIT na esteira inclinada (cabe nos artigos de HIIT; vai para a seção 2 da pauta).
- Visão de IA: um parágrafo (mais esforço e glúteos/posteriores sem o impacto do trote, cita o 12-3-30), lista de vantagens e "como fazer com segurança" (não segurar no apoio). Cita Veja Saúde, TreinoAI, Welltrainer, Instagram e YouTube. O artigo responde o mesmo, com o número da calculadora.
- Quem ranqueia: Instagram, TreinoAI, Veja Saúde, Vogue, UOL, Welltrainer. Os dois primeiros citam um estudo de 2025 do International Journal of Exercise Science (caminhada inclinada x corrida); não achei o artigo no PubMed, então não entrou.

**Mudou no texto (e por quê):** 6 FAQs novas (minutos por dia, inclinação ideal, corrida x inclinada, perder barriga, engrossar pernas, correr inclinado) e seção "Esteira inclinada perde barriga ou engrossa as pernas?". Correções: FAQ "12-3-30 funciona" duplicada (com e sem acento) e as FAQs antigas sem acento; "200 a 350 kcal" contradizia a conta do próprio artigo (275 a 415 kcal para 60 a 90 kg); o CTA prometia "estratégia alimentar realista" na consultoria (regra: o Montinho não passa dieta), agora diz treino e manda a alimentação para o nutricionista. updatedAt 15/12.

**Título e descrição:** proposta enviada (a descrição atual está sem acento e o título não tem a busca principal).

**Ficou de fora e vale pauta:** nada novo. HIIT na esteira inclinada vira seção ou FAQ de `hiit-funciona`.

**Viram seção (2 por dia):** nenhum aplicado; os 3 itens que sobram continuam travados por falta de fonte.

## 2026-12-16 (rotina diária): revisão de `corte-de-peso-ufc` (escolhido pelo Search Console)

A fila de revisões estava vazia, então o artigo saiu do Search Console (28 dias até 16/12): 7.911 impressões, 9 cliques, CTR 0,11%, posição 7,0. Não tinha pesquisa do SerpApi antes. As buscas do GSC são quase todas "o que é corte de peso no ufc" e "como funciona" (882 + 812 + 248 impressões nas três maiores).

Evidência: `docs/seo/serp/corte-de-peso-ufc-2026-12-16.json`. SerpApi, celular, São Paulo, busca "o que é corte de peso no ufc" e autocompletar de "corte de peso"; 2 da cota.

- **Formato:** vídeos e reels no topo. Os orgânicos são UFC.com.br (1º e 5º), Instagram (2º e 8º), BBC (3º), Reddit (4º), Wikipedia (6º) e ESPN (7º). O site não aparece entre os 8 do celular. Concorrentes fracos: 2 posts de Instagram e um fórum.
- **Autocompletar:**
  - ✅ lutador, mma, ufc, como fazer, para lutadores, charles do bronx (todos no texto).
  - ❌ jiu jitsu (outra regra de pesagem; vira item na pauta).
  - ❌ kayla harrison, michael morales, chimaev, topuria (pessoas).
  - ❌ pluma (categoria do boxe e do judô).
- **PAA:**
  - ✅ "Qual o peso de um lutador de 70 kg no UFC?" (FAQ).
  - ✅ "Qual peso o Charles do Bronx luta?" (FAQ).
  - ✅ "Como fazer corte de peso?" (FAQ existente, sem ensinar).
  - ❌ "Qual o peso mais difícil do UFC?" (opinião, sem fonte).
- **Outras pesquisas:**
  - ✅ "Corte de peso como fazer".
  - ✅ "Categorias de peso UFC" (tabelas existentes).
- **Visão de IA:**
  - A resposta abre com a definição em uma frase. Seguem a pesagem na véspera e a tolerância de 1 libra, uma lista de 3 fases (camp, semana da luta, reidratação), "por que fazem" e uma lista de riscos e punições.
  - Cita UFC.com.br (2 páginas), TikTok, BBC, Instagram (2), ESPN e Reddit.
  - O lead e as duas primeiras seções foram reescritos para responder do mesmo jeito, com fonte oficial.

**O que mudou no texto** (`updatedAt` 16/12):
- Lead com a definição e o número médio do MMA (Matthews 2019: 7,4 kg perdidos e recuperados).
- H2 "O que é corte de peso no UFC".
- Fases do processo com o estudo de caso de Kasper 2019 (80,2 para 65,7 kg).
- H2 "Pesagem do UFC: quando é e o que acontece se não bater o peso" (UFC 2022: 9h às 11h na véspera, 1 libra, uma hora a mais, bolsa, peso casado, cancelamento, o caso do Charles Oliveira).
- H2 "Quanto peso um lutador perde e recupera" (Matthews 2019 e o caso do Tibau, do UFC 2014).
- H2 "Para que serve" (até três categorias acima).
- Riscos com fonte: Kasper 2019 (lesão aguda nos rins) e Murugappan 2019 (caso fatal).
- Nota da conversão de libras para quilos.
- 5 FAQs novas.
- Fontes com endereço.
- Ficou de fora: a BBC (o ambiente não abre) e os casos de morte citados de memória (Yang Jian Bing, Leandro Souza), porque não deu para conferir a fonte.

**Título e descrição:** proposta enviada ao Montinho; nada foi trocado.

**Ficou de fora e vale pauta:** "corte de peso jiu jitsu" vira item na seção 2 (só com a regra oficial da IBJJF).

**Viram seção (2 por dia), sem busca nova:**
- `proteina-em-alimentos-tabela-completa`: FAQs "Quantos ovos para ter 20 g de proteína?" (TACO, 3 ovos dão uns 19,5 g) e "O que comer para dar 100 g de proteína por dia?" (aponta a seção de somas, sem cardápio). `updatedAt` 16/12. Origem: PAA da visão de IA de 16/12.
- `bicicleta-emagrece`: H3 e FAQ "Quanto pedalar para perder 1 kg?" (Compêndio de Atividades Físicas: 250 kcal em 30 minutos para 70 kg, 215 kcal acima do repouso; 7.700 kcal com a ressalva de Hall 2011, cerca de 36 treinos ou 18 horas). `updatedAt` 16/12. Origem: PAA da visão de IA de 16/12.

## 2026-12-17 (rotina diária): revisão de `polichinelo-queima-quantas-calorias` (escolhido pelo Search Console)

A fila de revisões estava vazia, então o artigo saiu do Search Console (28 dias até 16/12): 7.059 impressões, 18 cliques, CTR 0,25%, posição 6,8. Não tinha pesquisa do SerpApi antes. As buscas do GSC são quase todas por quantidade, como "100 / 200 / 500 / 1000 polichinelos queima quantas calorias", "1 minuto" e "quantos para perder 100 calorias".

Evidência: `docs/seo/serp/polichinelo-queima-quantas-calorias-2026-12-17.json`. SerpApi, celular, São Paulo, busca "100 polichinelos queima quantas calorias" e autocompletar de "polichinelo queima quantas calorias"; 2 da cota.

- **Formato:** os primeiros orgânicos são 2 posts de Instagram, depois a **calculadora de polichinelos do site (3º)**, Reddit, FatSecret, Instagram, Hipertrofia.org, Facebook e Instagram. O artigo não aparece entre os 9: quem responde a busca é a ferramenta. Concorrência fraca (rede social e fórum).
- **Autocompletar:**
  - ✅ por minuto, 50, 100, 200, 300, 500, 1000, "fazer", 60 e "queima calorias" (lista e tabelas).
  - ✅ 1 polichinelo (FAQ nova).
  - ✅ 30, 150 e 400 (linhas novas na tabela).
  - ✅ 20 (sai da linha de 30 e da conta por unidade; sem linha própria).
- **PAA:**
  - ✅ "O que acontece se fizer 100 polichinelos?" (H2 e FAQ).
  - ✅ "Quantos polichinelos preciso fazer para perder 1 kg?" (já tinha).
  - ✅ "Quantos polichinelos para perder 500 calorias?" e "...200 calorias?" (H2 e 2 FAQs).
- **Outras pesquisas:**
  - ✅ 1 minuto, 500, 1000, 300, 200, perder 1 kg, 5 e 10 minutos, 150, 30 minutos (já cobertos ou linhas novas).
  - ✅ "1 hora de polichinelo" (linha de 60 min e FAQ, com a ressalva de que ninguém salta uma hora).
  - ❌ "100 agachamentos queima quantas calorias" (outro exercício; o acervo tem `quantos-agachamentos-por-dia`).
- **Visão de IA:**
  - "100 polichinelos queimam cerca de 15 a 40 calorias (15 a 20 em ritmo moderado para 70 kg)", seguido de uma lista de fatores (peso, velocidade, condicionamento).
  - Termina indicando a **Calculadora de Polichinelos do Montinho**, citada como fonte ao lado de um reel do Instagram.
  - O lead novo responde do mesmo jeito: número primeiro, faixa por peso, fonte (Compêndio) e a calculadora.

**O que mudou no texto** (`updatedAt` 17/12):
- Lead com a resposta direta.
- Linhas de 30, 150, 300 e 400 polichinelos e de 60 minutos nas tabelas, calculadas com a mesma fórmula da página.
- H2 "O que acontece se fizer 100 polichinelos?" e H2 "Quantos polichinelos para queimar 200 ou 500 calorias?".
- 5 FAQs novas.
- FAQ de 300 polichinelos acertada com a tabela: 53 kcal, não 55.
- "Não se compare" com o link do acompanhamento.

**Achado que vai como proposta:**
- O artigo usa 8 METs e 55 polichinelos por minuto (Compêndio 2011).
- A calculadora usa 7,5 METs no ritmo intenso e 5,5 no moderado (Compêndio 2024, auditoria de 03/12).
- Para 100 polichinelos e 70 kg, isso dá 18 kcal no artigo e 15 na calculadora.
- Alinhar o artigo à calculadora é troca de referência, então não foi feito.

**Título e descrição:** sem proposta. O título já tem a busca ("queima quantas calorias", 100, 500, por minuto).

**Ficou de fora e vale pauta:** nada novo.

**Viram seção (2 por dia), sem busca nova:**
- `hiit-funciona`: H2 "HIIT na esteira inclinada: como fazer" (tiros de inclinação ou de velocidade, sem número sem fonte) e FAQ. `updatedAt` 17/12. Origem: outras pesquisas de "caminhada na esteira inclinada" (15/12).
- O segundo item não foi aplicado: "corte de peso no jiu-jitsu" precisa da regra oficial da IBJJF, e ibjjf.com e cbjj.com.br não abrem neste ambiente. Os outros itens abertos continuam travados por falta de fonte.

## 2026-12-18 (rotina diária): revisão de `stiff-vs-mesa-flexora` (escolhido pelo Search Console)

A fila de revisões estava vazia, então o artigo saiu do Search Console (28 dias até 17/12): 3.851 impressões, 7 cliques, CTR 0,18%, posição 5,7. Não tinha pesquisa do SerpApi antes. Nas buscas do GSC aparecem muito "é a mesma coisa" (mesa ou cadeira flexora e stiff, cerca de 130 impressões somadas) e "mesa flexora + stiff".

Evidência: `docs/seo/serp/stiff-vs-mesa-flexora-2026-12-18.json`. SerpApi, celular, São Paulo, busca "stiff ou mesa flexora" e autocompletar; 2 da cota.

- **Formato:** imagens, vídeos e vídeos curtos no topo; os 6 orgânicos são todos posts e reels do Instagram. O texto concorre com vídeo, e os concorrentes são fracos (rede social).
- **Autocompletar:**
  - ✅ qual o melhor, primeiro, antes ou depois, qual é melhor para posterior, stiff ou flexora (já cobertos).
  - ✅ com barra, com halteres (FAQ existente).
- **PAA:**
  - ✅ "É melhor fazer stiff ou mesa flexora primeiro?" e "O stiff pode substituir a mesa flexora?" (já tinha).
  - ✅ "O stiff aumenta o glúteo?" (H2 e FAQ novos).
  - ✅ "É melhor fazer mesa flexora ou cadeira flexora?" (já tinha, com Maeo 2021).
- **Outras pesquisas:** não vieram.
- **Busca do GSC:**
  - ✅ "é a mesma coisa" (H2 e FAQ novos).
  - ✅ "mesa flexora + stiff" (bi-set: parágrafo e FAQ).
- **Visão de IA:**
  - Responde "o ideal é usar os dois; se tiver que escolher, o stiff entrega mais pacote global", com listas de por que não se substituem, como escolher e qual fazer primeiro.
  - **Cita este artigo** ("veja o guia Stiff ou Mesa Flexora do Montinho Personal"), ao lado do Einstein, de 2 vídeos do YouTube, do Reddit e de 6 posts do Instagram.
  - O lead passou a responder do mesmo jeito, na primeira frase.
  - Ficou de fora a afirmação da visão de IA de que o stiff enfatiza a parte de cima do posterior e a flexora a de baixo: não foi conferida na fonte.

**O que mudou no texto** (`updatedAt` 18/12): resposta direta no lead; H2 "Mesa flexora e stiff são a mesma coisa?"; H2 "O stiff aumenta o glúteo?" (o glúteo máximo estende o quadril, com link para o treino de glúteos); bi-set no "Como usar os dois"; 3 FAQs novas; "Não se compare".

**Título e descrição:** proposta enviada ao Montinho (ATUAL / PROPOSTA / MOTIVO). Linha de base: 3.851 impressões, 7 cliques, posição 5,7.

**Ficou de fora e vale pauta:** nada.

**Viram seção (2 por dia):** nenhum aplicado. Os 4 itens que sobram seguem travados por falta de fonte (mensalidades oficiais de Alphaville, diária da Gaviões e da Bluefit, regra da IBJJF e sopa na base de alimentos).

## 2026-12-19 (rotina diária): revisão de `quantos-abdominais-por-dia` (escolhido pelo Search Console)

A fila de revisões estava vazia, então o artigo saiu do Search Console (28 dias até 18/12): 3.734 impressões, 2 cliques, CTR 0,05%, posição 16,3. Não tinha pesquisa do SerpApi antes. As buscas são "quantos abdominais por dia para definir / perder barriga" (posição 9 a 10), "quantas séries de abdominal por dia" e "60 abdominais por dia".

Evidência: `docs/seo/serp/quantos-abdominais-por-dia-2026-12-19.json`. SerpApi, celular, São Paulo, busca "quantos abdominais por dia para perder barriga" e autocompletar de "quantos abdominais por dia"; 2 da cota.

- **Formato:** orgânicos com 4 posts de Instagram e 1 vídeo do YouTube, ao lado de portais (fit4, g1, TV Pampa, Folha Vitória). O site não aparece entre os 9. Concorrência fraca.
- **Autocompletar:**
  - ✅ perder barriga, iniciantes, definir, definir a barriga, tanquinho, trincar, emagrecer, ter resultado, devo fazer, é o ideal, homem (resposta curta, tabela por nível e FAQ).
  - ❌ "perder barriga rápido" (promessa).
- **PAA:**
  - ✅ "O que acontece se eu fizer 50 abdominais todos os dias?" e "…1000 por dia?" (H2 e 2 FAQs, com a conta do Compêndio 2024).
  - ✅ "Quantos abdominais precisa para perder 1 kg?" (FAQ e lista).
  - ✅ "O que perde mais barriga, cardio ou abdominal?" (parágrafo e FAQ).
- **Outras pesquisas:** não vieram. Do GSC, ✅ "quantas séries de abdominal por dia" (FAQ nova).
- **Visão de IA:**
  - Abre com "não existe número mágico", seguido de 3 a 4 séries de 8 a 20 repetições (cita o ACSM), "por que só abdominal não seca" e "como encaixar".
  - Cita Konnen, O Globo, Catraca Livre, Hipertrofia.org, Minha Vida, Lusíadas e 2 Instagram. Não cita o site.
  - O lead passou a responder do mesmo jeito, com o número na primeira frase.

**O que mudou no texto** (`updatedAt` 19/12):
- Resposta curta no topo.
- H2 "O que acontece se fizer 50 ou 1.000 abdominais por dia?", com a conta pelo Compêndio 2024 (calistenia moderada, 3,8 METs) e 20 repetições por minuto declaradas como suposição.
- 5 FAQs novas.
- Tirei a FAQ com "homens a partir de ~15% e mulheres de ~22%" e "3 a 4 semanas", que não tinham fonte.
- "Não se compare" e o Compêndio nas referências.

**Título e descrição:** proposta enviada ao Montinho; o título atual tem "Guia Honesto", termo que não aparece na pesquisa.

**Ficou de fora e vale pauta:** nada.

**Viram seção (2 por dia):** nenhum aplicado; os 4 itens que sobram seguem travados por falta de fonte.

## 2026-12-20 (rotina diária): revisão de `estacoes-do-hyrox` (escolhido pelo Search Console)

A fila de revisões estava vazia, então o artigo saiu do Search Console (28 dias até 19/12): 4.311 impressões, 11 cliques, CTR 0,26%, posição 9,7. Não tinha pesquisa do SerpApi antes. As buscas que mais aparecem são "ordem hyrox", "estações hyrox", "sequência" e "cargas do hyrox".

Evidência: `docs/seo/serp/estacoes-do-hyrox-2026-12-20.json`. SerpApi, celular, São Paulo, busca "ordem das estações do hyrox" e autocompletar de "estações hyrox"; a visão de IA veio em duas etapas, então foram 3 da cota.

- **Formato:** imagens, vídeos e vídeos curtos no topo. Os orgânicos são Instagram (1º e 5º), HugoCross, HyCoach, o site oficial do Hyrox Brasil e Welltrainer. O artigo não aparece entre os 6.
- **Autocompletar:**
  - ✅ ordem, oficial, open, prova, sequência, 8 estações, estações e pesos (já cobertos).
  - ✅ "hyrox exercícios" (FAQ existente).
  - ❌ "hyrox stations", "hyrox event(s)" (em inglês).
- **PAA:**
  - ✅ "Qual a sequência das estações do HYROX?" e "Qual a ordem dos exercícios?" (já tinha).
  - ✅ "Quantas estações tem HYROX?" (FAQ nova).
  - ✅ "Quais são as categorias do HYROX?" (já tinha).
- **Outras pesquisas:**
  - ✅ estações, prova oficial, prova completa (já cobertos).
  - ✅ "categorias HYROX idade" (FAQ nova de idade mínima, 16 anos, com link para `hyrox-brasil-2026`, que tem a fonte).
  - ❌ "Provas de HYROX no Brasil 2027" e "Prova HYROX valor" (fora do tema da página; vão para a pauta).
- **Visão de IA:**
  - Abre com "8 blocos de 1 km de corrida + 1 estação" e lista as 8 estações com as cargas da Open.
  - Cita Instagram, Ropestore, Hyrox Brasil e HugoCross; não cita o site.
  - O artigo já responde do mesmo jeito: lead com "8 estações, sempre na mesma ordem" e a tabela de pesos com fonte oficial.

**O que mudou no texto** (`updatedAt` 20/12): FAQs "Quantas estações tem o Hyrox?" e "Qual a idade mínima?"; "Não se compare" com link para a calculadora de tempo; `hyrox-brasil-2026` no "Leia também".

**Título e descrição:** proposta enviada ao Montinho; "cargas" e "sequência" aparecem na pesquisa e não estão no título.

**Ficou de fora:**
- "Provas de HYROX no Brasil 2027": conferir se `hyrox-brasil-2026` cobre a temporada 2026/27 ou se pede página nova (pauta).
- "Prova HYROX valor": vira seção de `hyrox-brasil-2026`, só com o preço do site oficial (pauta).

**Viram seção (2 por dia):** nenhum aplicado; os 4 itens que sobram seguem travados por falta de fonte.

**Título de `estacoes-do-hyrox` trocado em 21/12, com aprovação do Montinho (20/12).** De "Estações do Hyrox: Ordem, Pesos por Categoria e Técnica" para "Estações do Hyrox: Ordem, Sequência e Cargas por Categoria" (H1 e title), e descrição nova ("As 8 estações do Hyrox na ordem da prova, depois de cada 1 km de corrida. Veja as cargas de sled push, sled pull, wall ball e sandbag em cada categoria."). Linha de base do GSC (Supermetrics, 28 dias até 19/12): 4.311 impressões, 11 cliques, CTR 0,26%, posição 9,7. Comparar em 18/01/2027; se o clique não subir, voltar.

## 2026-12-21 — Revisão de `eliptico-emagrece` e `hyrox-brasil-2026` (temporada 2027)

**Escolha:** fila de revisões vazia; pelo Search Console (28 dias): 3.337 impressões, 13 cliques, posição 13,9, sem pesquisa anterior registrada.

**Pesquisa:** SerpApi, celular, São Paulo: "elíptico emagrece" (página + autocompletar = 2 buscas; a visão de IA veio inteira). Evidência: `docs/seo/serp/eliptico-emagrece-2026-12-21.json`.

- **Formato:** texto com orgânicos de saúde (Saúde Américas, Unimed-BH, Tua Saúde, Drogaraia, Netshoes, Defitness), dois do Instagram e um vídeo do YouTube. Não pede ferramenta, mas a calculadora de calorias do elíptico já existe e está linkada. Concorrentes: dois resultados do Instagram no top 7 (fracos).
- **Autocompletar:**
  - ✅ mais que esteira, emagrece mesmo, treino para emagrecer, aparelho, academia, cardio (já cobertos).
  - ✅ braços, pernas, barriga (H2 novo sobre emagrecimento localizado).
  - ✅ antes e depois, quantos quilos ("Não se compare" com o simulador de emagrecimento).
- **PAA:**
  - ✅ "Quantos minutos de elíptico por dia para emagrecer?" (H2 existente).
  - ✅ "Qual parte do corpo o elíptico trabalha?" (FAQ existente).
  - ✅ "Qual emagrece mais, elíptico ou esteira?" (H2 existente, corrigido com Brown 2010).
  - ✅ "O que acontece se fizer elíptico todos os dias?" (H2 e FAQ novos, OMS 2020).
- **Outras pesquisas:**
  - ✅ "20 minutos de elíptico queima quantas calorias" (FAQ nova, Compêndio 2024).
  - ✅ perde barriga, abdômen, glúteos, braços (H2 novo).
  - ✅ para que serve, como usar, elíptico ou esteira (já cobertos).
  - ❌ "Elíptico Preço" e "Elíptico profissional" (compra de aparelho).
- **Visão de IA:**
  - Abre com "sim, com déficit calórico e constância" e "30 minutos queimam de 180 a 400 kcal".
  - Depois traz listas: por que ajuda e como tirar mais resultado (postura, regularidade, OMS).
  - Cita Saúde Américas, Unimed-BH, Netshoes, Defitness, Tua Saúde, Instagram e YouTube; não cita o site.
  - O artigo já respondia com a tabela do Compêndio (185 a 425 kcal); a FAQ de abertura passou a nomear a fonte.

**O que mudou no texto** (`updatedAt` 21/12):
- H2 novos: "O que acontece se fizer elíptico todos os dias?", "Elíptico emagrece barriga, braços ou pernas?" (Vispute 2011) e "Não se compare".
- 3 FAQs novas.
- Correções de fonte:
  - "percepção de esforço menor" saiu: Brown 2010 achou, no mesmo esforço percebido, gasto parecido e frequência cardíaca maior no elíptico;
  - "visor superestima 20-30%" saiu (sem fonte);
  - o gasto semanal do protocolo 1 foi refeito (370 a 1.070 kcal; o texto dizia 700 a 1.500);
  - a referência Ainsworth 2011 virou Herrmann 2024, que é o Compêndio usado nas contas;
  - entraram OMS (Bull 2020) e Vispute 2011.

**Ficou de fora:**
- "Elíptico preço" e "elíptico profissional": não cabe (compra de aparelho; preço de varejo muda e não é serviço do Montinho).
- "Elíptico ou esteira" tem resultados próprios, mas o artigo já tem a seção; artigo separado canibalizaria (`eliptico-emagrece`, `quanto-tempo-de-esteira-para-emagrecer`). Não vira pauta.

**Viram seção (2 por dia):**
- ✅ `hyrox-brasil-2026`, temporada 2027. O localizador oficial (hyrox.com/find-my-race, 21/12/2026) lista no Brasil só o Hyrox São Paulo, em 8 e 9/05/2027, com local a definir.
  - Entraram: H2 "Hyrox no Brasil em 2027" e a FAQ "Vai ter Hyrox no Rio em 2027?".
  - Atualizados: lead, tabela (Rio realizado), FAQs de data e de cidades, preparação e fontes. `updatedAt` 21/12.
  - A descrição da página ainda cita "Rio de Janeiro em novembro": proposta enviada ao Montinho.
- ❌ Preço do Hyrox: o site do Hyrox Brasil (hyroxbrazil.com) não abre neste ambiente, e a página global da prova não traz preço. Fica na pauta.
- Os outros 4 itens seguem travados por falta de fonte: academia mais cara, diária Gaviões/Bluefit, pesagem IBJJF e sopa.

## 2026-12-22 — Revisão de `proteina-para-quem-usa-mounjaro`

**Escolha:** a fila de revisões está vazia. O artigo saiu do Search Console (28 dias): 4.280 impressões, 12 cliques, CTR 0,28%, posição 11,9, sem pesquisa anterior.

**Pesquisa:** SerpApi, celular, São Paulo: "proteína para quem usa mounjaro" (página + autocompletar = 2 buscas). Evidência: `docs/seo/serp/proteina-para-quem-usa-mounjaro-2026-12-22.json`.

**Formato e concorrência:** sem visão de IA e sem ferramenta no topo. Os orgânicos são fracos:
- Facebook (1º);
- três posts do Instagram;
- o blog do Instituto AlphaPró;
- duas lojas (Indcaps e Growth);
- uma farmácia (Nissei);
- um vídeo do YouTube.

É uma busca com prioridade na pauta. O artigo não aparece entre os 9.

**Autocompletar:**
- ✅ "melhor proteína", "proteína boa" e "fontes de proteína": seção nova com tabela da TACO.
- ✅ "quanto de proteína", "meta de proteína", "cálculo de proteína" e "quantidade diária": faixa da ISSN 2017 e link para a calculadora de proteína.
- ✅ "proteína de soja" e "proteína de soja é bom": FAQ e tabela.
- ✅ "barra de proteína": FAQ.

**PAA:**
- ✅ "Qual a melhor proteína para quem toma Mounjaro?": seção e FAQ.
- ✅ "Qual a meta de proteína para quem toma Mounjaro?": FAQ refeita com fonte.
- ✅ "Posso usar whey protein enquanto tomo Mounjaro?": já estava.
- ❌ "Qual é o cardápio recomendado para quem toma tirzepatida?": cardápio é dieta; o texto diz que é trabalho do nutricionista.

**Outras pesquisas:**
- ✅ "melhor proteína para quem toma Mounjaro".
- ✅ whey e creatina para quem toma Mounjaro: links para os artigos que já existem.
- ❌ "cardápio para quem toma Mounjaro" e "melhores carboidratos para quem toma Mounjaro": dieta.
- ❌ whey isolado, hidrolisado e "qual melhor whey para emagrecer": já cobertos em `whey-concentrado-vs-isolado-vs-hidrolisado`, `whey-protein-para-quem-usa-mounjaro` e `whey-protein-engorda`; ranking de marca não cabe.

**O que mudou no texto** (`updatedAt` 22/12):
- Seções novas: "Qual a melhor proteína para quem toma Mounjaro?" (tabela da TACO) e "Não se compare".
- 4 FAQs novas: melhor proteína, soja, como calcular, barra.
- Lista de referências, que o artigo não tinha.
- Correções de fonte:
  - "até 30-40% da perda é músculo" virou "cerca de 25% do peso perdido foi massa magra" (SURMOUNT-1, Look 2025);
  - "1,6 g/kg maximizam a síntese, no British Journal of Nutrition" virou "o ganho de massa magra parou de subir perto de 1,6 g/kg" (Morton 2018, British Journal of Sports Medicine);
  - "muitos especialistas recomendam 2 g/kg ou mais" virou a faixa da ISSN 2017, 1,4 a 2,0 g/kg;
  - "até 2,2 g/kg é seguro" virou Devries 2018 (sem diferença na função renal em adultos sem doença renal);
  - o FAQ do schema dizia "1,6 a 2,2 g pela ISSN" e passou para 1,4 a 2,0.
- O consenso de GLP-1 (Mozaffarian 2025) entrou só como referência: o resumo dele não traz g/kg.

**Ficou de fora:** nada vale artigo novo. Cardápio e carboidrato não cabem (o Montinho não passa dieta). Whey, creatina e tipos de whey já têm artigo. Ranking de marca não cabe.

**Viram seção (2 por dia):** nenhum aplicado. Os 5 itens que sobram seguem sem fonte acessível daqui:
- academia mais cara;
- diária da Gaviões e da Bluefit;
- pesagem da IBJJF (ibjjf.com não abre);
- preço do Hyrox (hyroxbrazil.com não abre);
- sopa de macarrão.

**Título de `proteina-para-quem-usa-mounjaro` trocado em 23/12, com aprovação do Montinho.**
- Antes: "Quanto de Proteína Consumir Usando Mounjaro" (H1) e "Proteína no Mounjaro: 1,6 a 2 g/kg e Como Bater a Meta" (title).
- Agora: "Proteína para Quem Usa Mounjaro: Meta por Dia e Melhores Fontes" nos dois.
- A descrição continua a mesma; a proposta nova espera aprovação.
- Linha de base do GSC (28 dias até 22/12): 4.081 impressões, 11 cliques, CTR 0,27%, posição 12,1.
- Medir em 20/01/2027: se o clique não subir, voltar o título.

## 2026-12-23 — Segunda conferência de `academia-abre-no-natal-e-ano-novo-2026`

- **Smart Fit:** páginas oficiais das 5 unidades de Barueri e Alphaville (Sodimac Alphaville, Carrefour Hiper Tamboré, Av. Zélia, Barueri Centro, Parque Shopping Barueri) consultadas em 23/12.
  - Nenhuma traz horário especial para 24, 25 e 31/12 ou 1º/1.
  - O horário de feriado é o mesmo de 08/12: 8h às 17h nas três primeiras e 8h às 14h nas duas últimas.
- **Bluefit, Bodytech e Bio Ritmo:** os sites não mencionam Natal, Ano Novo nem horário especial.
- **Mudou no texto** (`updatedAt` 23/12):
  - o aviso do topo e as FAQs do Natal agora dizem "a rede não publicou horário especial até 23/12; vale o horário de feriado da unidade";
  - a tabela segue com "aguardando a rede divulgar".

## 2026-12-23 — Revisão de `treino-de-hyrox`

**Escolha:** a fila de revisões está vazia. O artigo saiu do Search Console (28 dias): 4.294 impressões, 45 cliques, posição 16,1, sem pesquisa anterior.

**Pesquisa:** SerpApi, celular, São Paulo: "treino de hyrox". Foram 3 chamadas: página, autocompletar e a visão de IA em duas etapas. Evidência: `docs/seo/serp/treino-de-hyrox-2026-12-23.json`.

**Formato e concorrência:**
- Página com painel de conhecimento, vídeos e vídeos curtos; só 5 orgânicos (Casa do Fitness, HugoCross, Bluefit, ge, M1 Fitness).
- O texto sozinho disputa espaço com os vídeos.
- O artigo não aparece entre os 5.

**Autocompletar:**
- ✅ na academia, em casa, para fazer em casa, completo, iniciante: seções já existentes.
- ✅ em dupla: seção e FAQ novas, com link para `hyrox-em-dupla`.
- ✅ adaptado: FAQ nova (categoria adaptativa do regulamento oficial e adaptação por dor ou lesão).
- ✅ serve para que: FAQ nova.
- ✅ perto de mim: FAQ já existente, com os guias da região.
- ❌ cidades de fora da região (RJ, João Pessoa, Fortaleza, BH, Manaus, Santo André): não cabe; o site cobre Alphaville e região.

**PAA:** ✅ todas já respondidas no texto ou no FAQ: como montar, os 8 exercícios, o que é, quais os exercícios.

**Outras pesquisas:**
- ✅ wod, iniciante, perto de mim, na academia, completo, em casa, onde treinar: já cobertos.
- ✅ aula de Hyrox, como funciona, "é crossfit", Hyrox vs CrossFit: FAQ e links para `hyrox-o-que-e` e `hyrox-vs-crossfit`.
- ❌ "Hyrox tradução": não cabe.

**Visão de IA:**
- Abre com "8 blocos de 1 km de corrida alternados com 8 exercícios".
- Depois lista as estações, uma semana-modelo de 2 a 3 dias de força e 2 a 3 de corrida, um treino híbrido pronto e cuidados.
- Cita YouTube, Rope Store, Bluefit, HugoCross, ge e Centauro; não cita o site.
- O artigo já responde do mesmo jeito: resposta direta, planilha de 8 semanas e treino completo.

**O que mudou no texto** (`updatedAt` 23/12):
- Seções novas: "Treino de Hyrox em dupla" e "Não se compare", com link para a calculadora de tempo.
- 3 FAQs novas: para que serve, em dupla, adaptado.
- O regulamento oficial entrou nas fontes.

**Ficou de fora:** nada vale artigo novo. As cidades de fora da região e "tradução" não cabem. Dupla, CrossFit e "o que é" já têm artigo próprio.

**Viram seção (2 por dia):** nenhum aplicado; os 5 itens que sobram seguem sem fonte acessível daqui.

**Title de `treino-de-hyrox` trocado em 23/12, com aprovação do Montinho.**
- Antes: "Treino de Hyrox: Planilha de 8 Semanas e WOD para Iniciante".
- Agora: "Treino de Hyrox: Planilha de 8 Semanas, na Academia e em Casa".
- O H1 e a descrição continuam os mesmos.
- Linha de base do GSC (28 dias até 22/12): 4.251 impressões, 48 cliques, CTR 1,13%, posição 16,0.
- Medir em 20/01/2027: se o clique não subir, voltar.

**Descrição de `proteina-para-quem-usa-mounjaro` trocada em 23/12, com aprovação do Montinho.**
- Antes: "A meta é 1,6 a 2 g por kg de peso — 128 a 160 g para quem tem 80 kg...".
- Agora: "Quanto de proteína por dia para quem usa Mounjaro, pela referência da ISSN, e quais alimentos têm mais proteína em pouco volume. Veja como calcular a sua meta."
- Mesma linha de base do título (4.081 impressões, 11 cliques, posição 12,1), medida junto em 20/01/2027.

## 26/12/2026 — revisão de `melancia-engorda` (fila vazia; escolhido pelo Search Console)

**Por que este:** 28 dias até 25/12: 9.002 impressões, 9 cliques, CTR 0,10%, posição 8,8. Evidência em `docs/seo/serp/melancia-engorda-2026-12-26.json` (celular, São Paulo). A cota do SerpApi voltou em 26/12.

**Formato:** primeira página de texto, com 2 vídeos do YouTube e 2 posts do Instagram entre os 9 primeiros. Concorrentes fracos nessas posições (rede social); os fortes são Nav Dasa, Growth, Tua Saúde e Minha Vida, todos com foco em benefícios. O site está em 9º.

**Autocompletar:**
- ✅ engorda ou emagrece, ou não, a barriga, na dieta, à noite, na gravidez, quantas calorias tem, mito ou verdade: já cobertos.
- ✅ "engorda muito" e "se comer muito": FAQ nova.
- ❌ engorda cachorro, engorda porco: não cabe (animal).

**As pessoas também perguntam:**
- ✅ "Quem está de dieta pode comer melancia à vontade?": H2 e FAQ novos.
- ✅ "Quanta melancia posso comer por dia?": já coberto.
- ✅ "Quantas calorias tem 1k de melancia?": linha de 1 kg na tabela e FAQ nova.
- ✅ "Qual é a fruta que menos engorda?": H2 e FAQ novos, com a tabela da TACO que já estava no artigo.

**Outras pessoas pesquisaram:**
- ✅ à noite, a barriga, engorda ou emagrece, suco de melancia: já cobertos.
- ✅ "Melancia emagrece 8 kg": H2 e FAQ novos (nenhuma fruta faz perder um número certo de quilos).
- ❌ benefícios da melancia (5, 7, para o homem, para a mulher, para o intestino, benefícios e malefícios), vitaminas da melancia: outro assunto, vai para a pauta.

**Visão de IA:**
- Abre com "Não, a melancia não engorda por si só", 30 a 33 kcal por 100 g, mais de 90% de água, e o superávit do dia.
- Depois uma lista de calorias por porção com os mesmos números do artigo (150 g: 49 kcal; 200 g: 65; 500 g: 163) e cuidados (excesso, suco, pouca fibra, glicemia).
- Cita Nav Dasa, YouTube, Instagram, Growth, **o site** e Tua Saúde.
- O lead do artigo já responde do mesmo jeito; não mexi nele.

**O que mudou no texto** (`updatedAt` 26/12):
- Linha de 1 kg na tabela de calorias.
- Seções novas: "Pode comer melancia à vontade na dieta?", "Qual é a fruta que menos engorda?" e "Dieta da melancia emagrece 8 kg?".
- 5 FAQs novas: 1 kg, à vontade, se comer muito, fruta que menos engorda, 8 kg.
- Sem dado novo de fora: tudo sai da TACO e do IBGE que o artigo já citava.

**Ficou de fora:**
- Vale um artigo: "benefícios da melancia" (várias buscas relacionadas; o acervo só tem a ficha `melancia-crua` e o `melancia-engorda`). Só com fonte oficial para cada benefício.
- Não cabe: melancia para cachorro e porco.

**Viram seção (2 por dia):** nenhum aplicado; os 5 itens que sobram seguem sem fonte acessível daqui (o site da Ironberg agora abre, mas a linha da academia mais cara depende também de Bodytech, Bio Ritmo e Bluefit).

**Proposta de título e descrição (esperando aprovação):** ver a resposta ao Montinho de 26/12.

## 26/12/2026 — artigos novos `ponte-de-gluteo` e `farmer-walk` (M10 e M11 da pauta)

Pesquisa no SerpApi (celular, São Paulo): "ponte de glúteo", "farmer walk" e "caminhada do fazendeiro". Evidência em `docs/seo/serp/ponte-de-gluteo-farmer-walk-2026-12-26.json`.

**Formato:** as três buscas são dominadas por vídeo e rede social (YouTube, Instagram, TikTok, Reddit, Facebook); texto, só ge, Physitrack, The Strength Clinic, RepBro, Gymaholic e MuscleWiki. Concorrência fraca em texto, mas o texto sozinho disputa com vídeo. Sem mapa: não é busca local.

### `ponte-de-gluteo`
- **Autocompletar:** ✅ unilateral, no chão / no solo / no colchonete, isométrica, com halter / com peso / com barra, para que serve, e elevação pélvica, com mini band, com marcha, como fazer.
- **PAA:** ✅ diferença entre ponte e elevação pélvica (H2 com tabela), o que substitui (H2 e FAQ), em casa (FAQ), com peso (FAQ).
- **Outras pesquisas:** ✅ no banco e hip thrust (link para `como-fazer-hip-thrust`), com uma perna, em casa. ❌ "ponte de glúteos em pé": não é este exercício; não cabe.
- **Visão de IA:** define como "exercício de peso corporal que fortalece os glúteos", passo a passo em 4 itens, músculos, erros (pés longe, lombar). Cita GymLife, Abril, ge, YouTube e TikTok. O lead e o passo a passo respondem do mesmo jeito.

### `farmer-walk`
- **Autocompletar:** ✅ com halteres, para que serve, unilateral (suitcase carry), tradução, como fazer, pesado, leve, músculos trabalhados, antebraço, benefícios, com kettlebell, quantos minutos, em casa. ❌ "farmer walking lunge": é o avanço andando, outro exercício (pauta). ❌ crossfit: citado só pelo HYROX; não abri seção.
- **PAA:** ✅ para que serve, como fazer, o que substitui, tradução de farmer carry, em casa, quanto tempo dura, com halteres.
- **Outras pesquisas:** ✅ em português / outro nome, substituição, caminhada do fazendeiro. ❌ "Cbum farmer walk": pessoa; não cabe.
- **Visão de IA:** define, lista músculos primários (antebraço, trapézio) e secundários, passo a passo em 5 itens, volume (3 a 6 séries de 10 a 20 m), HYROX (200 m; 16, 24 e 32 kg) e variações. Cita YouTube, The Strength Clinic, Welltrainer, TotalPass, RepBro. O artigo traz os mesmos blocos; o dado do HYROX vem do regulamento oficial.

**Ferramenta (decisão obrigatória):** Comparador de Exercícios nos dois (`ponte-gluteo` × `hip-thrust`; `farmers-walk` × `encolhimento`), em `ARTIGOS_COM_COMPARADOR`. O mapa de treino aponta os dois exercícios para os artigos.

**Ficou de fora:** vale artigo (a conferir no acervo): avanço andando (M23). Não cabe: ponte em pé, Cbum.

## 27/12/2026 — revisão de `maca-engorda` (fila vazia; escolhido pelo Search Console)

**Por que este:** 28 dias até 25/12: 7.814 impressões, 8 cliques, CTR 0,10%, posição 10,3. Já tinha sido revisado em 19/11 (título trocado em 20/11), mas sem evidência salva; agora está em `docs/seo/serp/maca-engorda-2026-12-27.json` (celular, São Paulo).

**Formato:** texto e vídeo misturados: 4 vídeos do YouTube e 2 posts do Instagram entre os 9 primeiros; texto de ge, Tua Saúde, Droga Raia e UOL. O site não aparece entre os 9.

**Autocompletar:**
- ✅ engorda ou emagrece, à noite, sim ou não, na dieta, mito ou verdade, ou ajuda a emagrecer: já cobertos.
- ✅ "engorda muito" e "se comer muito": FAQ nova e frase na seção de quantidade.
- ❌ engorda cachorro, engorda trinca-ferro: animal; não cabe. ❌ "engorda na geladeira": sem sentido para a página.

**As pessoas também perguntam:**
- ✅ "Pode comer 2 maçãs por dia?": FAQ nova (167 kcal, pela TACO).
- ✅ "Quantas maçãs devo comer por dia para emagrecer?": FAQ nova.
- ✅ "Quem está de dieta pode comer maçã?" e "É bom comer maçã à noite?": já cobertos.

**Outras pessoas pesquisaram:**
- ✅ à noite, maçã emagrece, quantas maçãs por dia, banana engorda (link): já cobertos.
- ✅ "Banana maçã engorda": H2, FAQ e linha na tabela (87 kcal em 100 g, TACO).
- ❌ laranja, pera, uva e mamão engorda: outros alimentos; laranja já estava na pauta (4b), os outros entraram. ❌ benefícios e malefícios da maçã: outro assunto.

**Visão de IA:**
- Abre com "Não, a maçã não engorda por si só" e o excesso calórico do dia; cita 96 kcal em 150 g com casca e 56 a 63 kcal por 100 g.
- Lista o que atrapalha (quantidade, suco e doce, tirar a casca) e como encaixar.
- Cita YouTube, ge, UOL, Droga Raia, Instagram e Tua Saúde; não cita o site.
- "Maçã em jejum" aparece entre os que ranqueiam (Droga Raia): entrou como H2 e FAQ, sem número novo.

**O que mudou no texto** (`updatedAt` 27/12): H2 "Maçã em jejum emagrece?" e "Banana-maçã engorda?"; banana-maçã na tabela de frutas; 5 FAQs novas; a seção de quantidade ganhou as contas de 2 e de 5 maçãs. Só TACO e IBGE, que o artigo já citava.

**Ficou de fora:** valem artigo: uva, mamão e pera engorda (M25 a M27 na pauta; laranja já era a 4b). Não cabe: animais, geladeira.

**Viram seção (2 por dia):** nenhum aplicado; os 5 itens que sobram seguem sem fonte acessível daqui.

**Título e descrição:** sem proposta nova (o título foi trocado em 20/11 com base nas mesmas buscas).

## 27/12/2026 — artigos novos `treinar-duas-vezes-por-dia` e `cansaco-depois-do-treino` (X4 e X1 da pauta)

Pesquisa no SerpApi (celular, São Paulo). Evidência em `docs/seo/serp/duas-vezes-cansaco-2026-12-27.json`.

### `treinar-duas-vezes-por-dia`
- **Formato:** texto domina (YoPRO, UOL VivaBem, IstoÉ, Hipertrofia.org, Boa Forma), com um Reddit e um Instagram. Dois desses textos são de 2018. Sem visão de IA.
- **Autocompletar:** ✅ hipertrofia, emagrece, músculos diferentes, faz mal / é ruim, é bom, na academia, dá (mais) resultado, posso, musculação, Smart Fit (FAQ: depende do plano, sem afirmar regra), jiu-jitsu (exemplo na lista).
- **PAA:** ✅ manhã e noite, cardio 2x no dia, 2x por dia na academia. "Sinais de que o treino foi bom" foi para o outro artigo.
- **Outras pesquisas:** ✅ caminhar duas vezes ao dia, dois treinos diferentes no mesmo dia, cardio duas vezes. ❌ duas vezes por semana (já tem `treinar-2-vezes-por-semana-da-resultado`, linkado).

### `cansaco-depois-do-treino`
- **Formato:** texto (UOL, GZH, Einstein, Smart Fit, Veja Saúde, dois consultórios) e um Reddit.
- **Autocompletar:** ✅ é normal, muito / excessivo / extremo, nas pernas, sono, academia, musculação.
- **PAA:** ✅ malhar com o músculo dolorido, sinais de treino bom, repor energia (sem prescrever alimentação). ❌ quantas vezes por semana (já coberto no acervo).
- **Outras pesquisas:** ✅ como diminuir, sono excessivo, dormir depois do treino (engorda, é bom), overtraining (seção curta e link), febre. ❌ sono durante o treino (pauta M28, com o sono pós-treino).
- **Visão de IA:** define a fadiga, o que é normal, causas, como aliviar e sinais de alerta (urina escura). Cita Clínica Pace, Smart Fit, Alice, Unimed, Einstein e Bluefit.

**Fontes:** 8 estudos conferidos no PubMed e o Guia de Atividade Física do Ministério da Saúde (PDF). CDC, MedlinePlus, OMS e Einstein não abrem neste ambiente.

**Ferramenta:** Calculadora de Volume (link) no primeiro; o segundo está em `ARTIGOS_SEM_FERRAMENTA`, com o motivo.

**Pauta:** M28 (sono e treino) entrou; P1 riscado, porque `personal-trainer-vale-a-pena` já existe.

## 28/12/2026 — artigo novo `sao-silvestre-2026-horario-onde-assistir` (varredura da São Silvestre)

Evidência em `docs/seo/serp/sao-silvestre-2026-horario-onde-assistir-2026-12-28.json` (celular, São Paulo).

- **Autocompletar ("são silvestre 2026"):** ✅ horário, quantos km, data. Inscrição, valor, kit, medalha e retirada já têm página. ❌ Campo Grande, logo, Ticket Sports.
- **PAA:** ✅ as quatro (que horas, quem transmite, quantos km, como é a largada).
- **Outras pesquisas:** ✅ horário, km, 42 km. Percurso, kit e inscrição já têm página. ❌ São Silvestre 2027 (cedo).
- **Visão de IA:** largadas a partir das 7h25, Globo e Gazeta previstas, grade sem confirmação, e a discussão sobre o calor. Cita o site oficial, Atleta Pro, Revista Oeste, Olympics.com e Instagram.
- **Quem ranqueia:** site oficial, Instagram, Esportividade, Olympics.com e Atleta Pro.
- **Dados:** regulamento e site oficial lidos pela busca (não abrem direto daqui). Bloqueios da CET: uma fonte só, não publiquei.
- **Pendente:** decisão da organização sobre antecipar a largada (28/12, 18h).

## 28/12/2026 — revisão de `creatina-para-quem-usa-mounjaro` (fila vazia; escolhido pelo Search Console)

**Por que este:** 28 dias: 3.252 impressões, 5 cliques, CTR 0,15%, posição 9,5. A pesquisa anterior (14/10) era do Answer the Public. Evidência em `docs/seo/serp/creatina-para-quem-usa-mounjaro-2026-12-28.json` (celular, São Paulo).

**Formato:** 9 orgânicos, 5 do Instagram; os outros são loja (Complete Bari), blog de nutricionista, Sapo (Portugal) e este site em 8º. Concorrência fraca.

**Search Console:** a maior busca é "quem toma moujaro pode tomar creatina" (385 impressões), depois "qual a melhor creatina para quem toma mounjaro" (89).

**Autocompletar:** ✅ pode, juntos, atrapalha, com whey, faz mal, engorda, para que serve com Mounjaro. ❌ "creatina ou mounjaro" (não são alternativas).

**PAA:** ✅ usar juntos; ✅ interfere no efeito; ✅ o que não pode tomar junto (FAQ curto, pela bula, remetendo ao médico). ❌ quais suplementos usar (M22).

**Outras pesquisas:** ✅ melhor creatina, corta o efeito, whey e creatina, tirzepatida, horário, como tomar, engorda (link). ❌ creatina para que serve (outro artigo).

**Visão de IA:** abre com "Sim, pode; não corta nem atrapalha", lista mecanismo, dose de 3 a 5 g, enjoo, balança e rins, e diz que falta estudo da dupla. Cita Instagram, Sapo e Complete Bari; não cita o site no texto principal.

**Correções de fato:** o link de "Buford 2007" abria um estudo com células (PMID 17652429) e o de "Brose 2003" abria outro autor (12701815). O texto tratava como provado que a creatina preserva músculo com Mounjaro; não há ensaio clínico (Ostojic 2026). Saíram "suplemento mais importante", "recomendaria para praticamente qualquer pessoa" e "plano de treino e suplementação". Os mesmos links errados foram corrigidos em `mounjaro-faz-perder-musculos` (que dizia que Brose estudou restrição energética; não estudou) e em `como-evitar-perder-massa-muscular-retatrutida`.

**Entrou:** resposta direta no lead, H2 "corta o efeito", "qual a melhor", "whey e creatina", "rins", tabela de prioridade, "Não se compare", fontes e 9 FAQs. `updatedAt` 28/12 nos três.

**Limite:** a bula foi lida pelo trecho que a busca mostra do site da Lilly; a página não abre daqui.

**Viram seção (2 por dia):** `corte-de-peso-ufc` (jiu-jitsu, CBJJ) e `macarrao-engorda` (sopa de macarrão, TACO).

**Título e descrição:** proposta enviada ao Montinho, sem troca.

## 28/12/2026 — São Silvestre: largadas antecipadas (decisão da organização)

- Fontes: Agência Brasil (16h47) e Metrópoles (16h26), lidas na íntegra e com grades iguais linha por linha. Chegada às 10h25: Metrópoles, e Esportividade pelo resumo da busca. Site oficial não abre daqui.
- Mudou em: `sao-silvestre-2026-horario-onde-assistir`, `inscricao-sao-silvestre-2026`, `retirada-kit-sao-silvestre-2026`, `resultado-sao-silvestre-2026`, `treino-sao-silvestre-13-semanas`, `primeira-sao-silvestre-dicas`, `o-que-comer-antes-da-sao-silvestre` (café da manhã refeito) e Previsor.
- Descrições: duas citavam horário ou pedido que deixaram de valer e foram corrigidas (horário e o que comer). Correção de fato, não teste de título.
- Sem confirmação, não publicado: horário da transmissão na TV, fechamento do acesso à largada, metrô (uma fonte só diz que a Consolação fecha às 10h).

## 29/12/2026 — Título e descrição de `creatina-para-quem-usa-mounjaro` (aprovados pelo Montinho)

| Campo | ATUAL | NOVO |
|---|---|---|
| título | Creatina Para Quem Usa Mounjaro: Vale a Pena? | Quem Toma Mounjaro Pode Tomar Creatina? Qual a Melhor |
| descrição | A creatina é o suplemento mais estudado do mundo. Para quem usa Mounjaro em déficit calórico, ela pode ajudar a preservar força e músculo. | Pode, e não corta o efeito do remédio. Veja qual a melhor creatina para quem toma Mounjaro, quanto tomar por dia e quem deve falar com o médico antes. |

- Motivo: "quem toma moujaro pode tomar creatina" é a maior busca da página (385 impressões) e "qual a melhor" vem em seguida; "vale a pena" não aparece nas buscas.
- Linha de base (Search Console, últimos 28 dias em 29/12): 3.097 impressões, 4 cliques, CTR 0,13%, posição 9,6. Nos 28 anteriores: 7.603, 21, 0,28%, 8,0.
- Medir em 26/01/2027. O texto foi revisado em 28/12, então o efeito dos dois se mistura. Se o clique não subir, voltar. H1 e `updatedAt` não mudam.

## 29/12/2026 — revisão de `granola-engorda` (fila vazia; escolhido pelo Search Console)

**Por que este:** 28 dias: 2.779 impressões, 3 cliques, CTR 0,11%, posição 10,0. Sem pesquisa anterior. Evidência em `docs/seo/serp/granola-engorda-2026-12-29.json` (celular, São Paulo).

**Formato:** texto: 2 lojas (Soldiers, Tia Sônia), AmorSaúde, Tua Saúde, Minha Vida, 2 redes sociais e 1 vídeo. O site não aparece entre os 8.

**Search Console:** "granola tem muita caloria" (50 impressões, posição 7,7), "quantas calorias tem granola" (37), "granola calorias", "granola engorda com iogurte" (20), "danone com granola engorda" (11), "1 colher de granola tem quantas calorias".

**Autocompletar:** ✅ calorias, light, sem açúcar, zero, integral, salgada, com banana, com leite, na dieta, ou emagrece. ❌ benefícios (outro assunto).

**PAA:** ✅ dieta, aveia ou granola, todo dia (já cobertas); ✅ "Quantas calorias tem 3 colheres de granola?" (H3, tabela e FAQ).

**Outras pesquisas:** ✅ iogurte, light, banana, aveia, calorias, açaí, leite, abacate (linha nova na tabela). ❌ benefícios.

**Visão de IA:** abre com a dose (1 a 3 colheres), dá 400 a 490 kcal em 100 g, ~49 kcal por colher e ~196 em 40 g. Cita Soldiers, Tua Saúde, Tia Sônia, AmorSaúde, Minha Vida, Chiva Fit e redes; não cita o site.

**O que mudou** (`updatedAt` 29/12): faixa de 420 (receita nossa, TACO) a 489 kcal (USDA, o mesmo valor que as ferramentas do site já usam) em vez de um número só; tabela por colher; light, zero, integral e salgada; abacate; lupa da Anvisa; 3 FAQs novas. A regra de "light" citava a RDC 54/2012, substituída pela RDC 429/2020 e IN 75/2020.

**Limite:** as páginas da Anvisa não abrem daqui; o 25% do "light" e os 15 g da lupa vieram dos trechos do gov.br mostrados na busca. O peso de 10 g por colher é exemplo nosso (não achei a medida do IBGE) e o texto diz isso.

**Viram seção (2 por dia):** nenhum aplicado. Sobram 3 itens, todos sem fonte acessível (academia mais cara, diária da Gaviões e da Bluefit, preço do Hyrox), buscados de novo em 28/12.

**Título e descrição:** proposta enviada ao Montinho, sem troca.

## 30/12/2026 — revisão de `treinar-o-mesmo-musculo-dois-dias-seguidos` (fila vazia; escolhido pelo Search Console)

**Por que este:** 28 dias: 2.295 impressões, 2 cliques, CTR 0,09%, posição 9,1. Sem pesquisa anterior. Evidência em `docs/seo/serp/treinar-o-mesmo-musculo-dois-dias-seguidos-2026-12-30.json` (celular, São Paulo). Uma busca principal; a visão de IA veio inteira.

**Formato:** texto (UOL VivaBem, 2019; Reddit; Hipertrofia.org; clínica portuguesa) e vídeo/rede social (Instagram, YouTube). Primeira página fraca: busca com chance. O site não aparece entre os 6 orgânicos, mas a visão de IA o cita.

**Search Console:** "pode treinar braço dois dias seguidos" (21, posição 9,8), "bíceps" (12 + 7 + 6), "superior" (8 + 7), além da principal.

**Autocompletar:** ✅ pode, faz mal, tem problema, o que acontece, dias seguidos.

**PAA:** ✅ quantos dias esperar; ✅ todos os dias; ✅ qual horário o músculo cresce (FAQ); ❌ manhã ou noite (já existe `treino-manha-ou-noite-qual-e-melhor`; entrou o link).

**Outras pesquisas:** ✅ braço, perna, perna e glúteo, todo dia; ❌ overtraining (já existe artigo), cadeiras e leg press (artigos próprios), hipertrofia (geral).

**Visão de IA:** "não é o ideal", 48 a 72 horas, quando evitar, quando faz sentido, checklist. **Cita este artigo do site**, ao lado de Instagram, UOL, ge, Decathlon, Reddit, YouTube e TikTok; nenhum estudo. O artigo responde no mesmo formato e acrescenta os ensaios.

**O que mudou** (`updatedAt` 30/12): resposta no primeiro parágrafo; os 2 ensaios que compararam dias seguidos e alternados (Yang 2018, Carvalho 2018) e o de Marshall 2021, com os limites; tabela de quantos dias esperar (dita como prática, não como medida); braço, perna, perna/glúteo e superior; 7 FAQs; "Não se compare". Saiu o que não tinha fonte ou se contradizia ("interrompe a síntese", upper/lower com "48 h" entre segunda e quinta, ABC "ineficiente").

**Fontes erradas corrigidas:** o link "meta-análise de Schoenfeld" (PMID 26987366) abria um texto sobre microbioma; "Ralston et al." era Schoenfeld 2016 (27102172). O mesmo erro foi corrigido em mais 5 artigos do tema frequência (sem `updatedAt`: correção de link), com a atualização de 2019 (30558493, 25 estudos: com o mesmo volume, a frequência pesa pouco).

**Viram seção:** 1 aplicado, vindo do Search Console de hoje: "tem na academia com a letra..." em `aparelhos-de-academia-nomes` (buscas com M, B, O, T e R, posição 5 a 8). Os 3 itens que restavam seguem sem fonte acessível (buscados em 28/12).

**Título e descrição:** proposta enviada ao Montinho, sem troca.

**Achado na conferência:** 19 links internos davam 404 em 12 artigos (slug renomeado ou vídeo linkado como artigo). Corrigidos; `scripts/links-internos-test.ts` trava o caso.

## 31/12/2026 — revisão de `hyrox-pft` (fila vazia; escolhido pelo Search Console)

**Por que este:** 28 dias: 2.630 impressões, 8 cliques, CTR 0,3%, posição 9,2. Sem pesquisa anterior. Evidência em `docs/seo/serp/hyrox-pft-2026-12-31.json` (celular, São Paulo). Uma busca principal; a visão de IA veio inteira.

**Formato:** páginas oficiais do Hyrox (Brasil, Benelux, África do Sul, ranking), 1 rede social e 1 guia em inglês. Só a oficial do Brasil é em português: espaço para um guia nosso.

**Search Console:** "pft hyrox" (491, posição 7,5, 0 clique), "pft" (276, 2 cliques), "hyrox pft" (272, posição 4,5), "teste pft hyrox", "pft hyrox tempos", "pft significado", "o que é pft".

**Autocompletar:** ✅ brasil, results/resultados, ranking, leaderboard, patch, times, test, workout, meaning, standards, 2026; ❌ global tour (sem fonte oficial que explique; o Brasil usa "Gym Tour", que entrou); ❌ logo.

**PAA:** ✅ o que é, ranking, o que é PFT (sigla); ❌ categorias do Hyrox (já em `estacoes-do-hyrox` e `hyrox-o-que-e`).

**Outras pesquisas:** ✅ brasil, tempos, resultados, workout; ❌ login (área do participante no site oficial; não há o que ensinar daqui).

**Visão de IA:** define, lista os 6 blocos, faixas de tempo por categoria, dicas. **Cita este artigo**, com Hyrox Brasil, Benelux, África do Sul, ranking, Instagram, Warrior Performance Lab e Centauro.

**O que mudou** (`updatedAt` 31/12): faixas oficiais completas (faltavam dupla, 30 a 40, e revezamento, 35 a 45; o texto dizia "acima de 35, Open em dupla", que não é da fonte); esteira a 2% e salto de 90 cm; ranking global com o topo de hoje; patch, dito como informação de guias independentes; PFT x prova oficial; Gym Tour; significado da sigla; preparação. Saiu "são os dois que mais derrubam o tempo" e "duas sessões já mudam o resultado" (sem fonte).

**Limite:** as páginas do Hyrox não abrem daqui; o conteúdo veio do que a busca mostra delas, com três regionais oficiais iguais entre si.

**Viram seção (2 por dia):** nenhum aplicado. Os 4 itens da lista seguem sem fonte acessível.

**Título e descrição:** proposta enviada ao Montinho, sem troca.

## 01/01/2027 — revisão de `dormencia-e-formigamento-ao-treinar` (fila vazia; escolhido pelo Search Console)

**Por que este:** 28 dias: cerca de 1.800 impressões, 5 cliques, posição 7,6. Sem pesquisa anterior. `tenis-para-hyrox` e `da-para-comer-pamonha-e-emagrecer` têm mais impressões e ficam para os próximos dias; este veio antes por ser tema de saúde, com referências sem link e sem resposta no começo. Evidência em `docs/seo/serp/dormencia-e-formigamento-ao-treinar-2027-01-01.json` (celular, São Paulo). Uma busca principal, com "formigamento durante exercício físico" (a busca identificada com mais impressões no Search Console), e autocompletar de "formigamento ao treinar".

**Formato:** reportagem do ge (2020), 2 sites de clínica, 1 vídeo do Globoplay, 1 do YouTube e 2 redes sociais. Primeira página fraca, com carrossel de vídeos.

**Autocompletar:** ✅ ao malhar, após treino.

**PAA:** ✅ quando é preocupante (H2), diferença entre formigamento e dormência (H2 e FAQ), como saber se é circulação (H2 com tabela e FAQ); ❌ sinais de que o treino foi bom (já em `como-saber-se-o-treino-esta-funcionando`).

**Outras pesquisas:** ✅ corrida, caminhada, coxa dormente, meralgia parestésica, braço após exercício, braço esquerdo, mãos, parestesia; ✅ em seção curta: coceira ao caminhar e urticária colinérgica (valem artigo próprio: M30).

**Visão de IA:** "costuma ser leve e passageiro", causas em lista (circulação, compressão, pele e suplementos, doenças de base), o que fazer, sinais de alerta. Cita ge, 2 clínicas, YouTube e Instagram; não cita o site nem estudo.

**O que mudou** (`updatedAt` 01/01): resposta no primeiro parágrafo, com AVC e 192; tabela por parte do corpo; pernas e pés, coxa, coceira, braço esquerdo, beta-alanina; nervo x circulação em tabela; 4 FAQs novas; todas as referências com link, abertas e lidas no PubMed (resumo) ou no gov.br. Saiu o que não tinha fonte: "pump extremo comprime estruturas vizinhas" e "fortalecer punho faz tolerar melhor".

**Ficou de fora por falta de fonte boa:** "aumento do fluxo sanguíneo causa formigamento", dito pelo ge e pelas clínicas sem estudo.

**Viram seção (2 por dia):** nenhum aplicado. Os 4 itens da lista seguem sem fonte acessível.

**Título e descrição:** proposta enviada ao Montinho, sem troca.

**Título e descrição trocados em 01/01/2027, com aprovação do Montinho (sem `updatedAt`).**
- Antes: "Dormência ao Treinar: Causas e Quando se Preocupar" / "Mão formigando no supino, pé dormente na bike? Veja as causas comuns de dormência no treino, o que é banal, o que é túnel do carpo e quando ir ao médico."
- Agora: "Formigamento ao Treinar: Causas e Quando é Preocupante" / "Formigamento na mão, no braço, na perna ou no pé durante o treino costuma ser nervo apertado. Veja como saber se é circulação e quais sinais pedem médico."
- Linha de base do GSC (últimos 28 dias em 01/01): 1.772 impressões, 5 cliques, CTR 0,28%, posição 7,5. Medir em 29/01/2027. O texto foi revisado no mesmo dia: o efeito dos dois não se separa.

## 02/01/2027 — cobertura de eventos de 2027: UFC Dallas (16/01) e Meia Maratona Internacional de São Paulo (24/01)

**Pedido do Montinho:** cobertura completa dos eventos do começo do ano. Cada evento ganha o guia e a página de resultado, publicada antes (regra "Evento com resultado"). Quatro buscas no SerpApi (celular, São Paulo), mais 2 visões de IA em duas etapas. Evidência em `docs/seo/serp/*-2027-01-02.json`.

### `ufc-dallas-rodriguez-garcia` e `resultado-ufc-dallas-2027`

**Formato:** a primeira página de "ufc dallas" é toda de página oficial e agenda (ufc.com.br, ufc.com, Wikipédia em tradução, ESPN, Tapology, Ticketmaster). Nenhum veículo brasileiro com guia do evento: espaço para o guia em português. Sem mapa e sem vídeo.

**Autocompletar:** ✅ card, main event (luta principal), jan 16 (data); ❌ tickets (ingresso nos EUA), tapology (marca), july 4 e 2025/2026 (outros eventos).

**PAA:** ✅ que horas começa (H2), quem transmite (H2 "Onde assistir"), tem UFC neste sábado (H2 com o calendário de janeiro); ❌ que horas é o UFC BJJ (outro produto).

**Outras pesquisas:** ✅ UFC janeiro 2027 (calendário); ❌ UFC Vegas 125 e UFC 336 (ganham página própria), UFC events.

**"diego ferreira ufc":** ✅ quem é, cartel (record), idade (age), próxima luta (next fight), ranking (não aparece no ranking: dito no texto), equipe (gym); ❌ Billy Quarantillo, Darren Elkins, Diego Lopes, "lateral" e Facebook (outras pessoas), homem mais rico do UFC, "Deus da Guerra".

**Visão de IA:** abre com data e local, lista de informações e o card em tabela; cita ufc.com.br, ufc.com, Wikipédia e Ticketmaster. O lead e a primeira seção respondem do mesmo jeito (data, local, horário de Brasília, card em tabela). Para Diego Ferreira, a visão de IA dá perfil, cartel e histórico em tabela, citando ESPN, Tapology e UFC.

**Fora por falta de fonte conferida:** quem venceu as lutas anteriores de Yair Rodriguez e Steve Garcia (a página do atleta não deixa claro o vencedor) e a data de nascimento de Diego Ferreira.

### `meia-maratona-internacional-de-sao-paulo-2027` e `resultado-meia-maratona-de-sao-paulo-2027`

**Formato:** sites das duas organizadoras (Yescom e a prova de abril), Instagram, plataformas de inscrição e calendários. Nenhum guia editorial. A visão de IA abre dizendo que há duas provas de nome parecido: virou H2 com tabela no guia e aviso na página de resultado.

**Autocompletar:** ✅ 20ª (esta prova), 27ª (a outra: tabela de diferença), resultado de 2026 e 2025 (tabela de campeões), resultado hoje; ✅ em uma frase: cupom de desconto (só o da organização); ❌ 2022, 2023 (sem fonte além da galeria de campeões, que já entra na tabela).

**Outras pesquisas:** ✅ Yescom resultados (onde consultar); ❌ Maratona de São Paulo 2027 inscrições, Meia Maratona Internacional da Cidade de São Paulo 2027, Meia Maratona abril 2027 (outras provas: pauta).

**Fontes:** site oficial e regulamento da Yescom (PDF de 23/12/2026) e a galeria de campeões. O regulamento diz elite às 6h40 e o site, 6h45: o texto mostra os dois. A galeria traz 1h12min29s e 1h12min39s para o recorde feminino: o texto mostra os dois.

**Pendente:** data e local da entrega do kit (a organização informa até 11/01); transmissão pela TV (não divulgada).

### `arnold-classic-ohio-2027` e `resultado-arnold-classic-ohio-2027` (02/01/2027)

Buscas (celular, São Paulo): "arnold classic 2027" e "arnold classic ohio 2027 brasileiros". Evidência em `docs/seo/serp/arnold-classic-ohio-2027-2027-01-02.json`. A visão de IA veio só como página à parte nas duas e não foi buscada.

**Formato:** na busca geral, os primeiros lugares são da edição brasileira (site da organização, Instagram, venda de ingresso) e do site oficial americano; não há guia editorial em português. Na busca dos brasileiros em Ohio, rede social (TNT Sports) e um site pequeno (aopsports). Concorrência fraca para o evento de Ohio: texto com tabela entra.

**Autocompletar:** ✅ ohio, data, schedule (tabela de horários de Brasília), lineup (listas por categoria), open, classic physique, columbus ohio, campeões, 2026 vencedores (tabela de campeões); ❌ brasil, ingressos, tickets price, expo (edição brasileira: vira E10); ❌ uk, europe (outras edições); ❌ Fabio Giga 2020 (pessoa, sem fonte oficial à mão).

**As pessoas também perguntam:** ✅ "Onde vai ser o Arnold em 2027?", "Quando será o próximo Arnold Classic?", "Qual a premiação do Arnold Classic?", "Quem foi o campeão do Arnold Classic?" (H2 e FAQ); ✅ em uma seção: "Quando será o Arnold Brasil 2027?" (a página só diz que é outro evento, sem data, e manda para a edição brasileira); ❌ "Qual é o horário da Arnold 2026?" (edição passada).

**Outras pesquisas:** ✅ Arnold Classic ao vivo (seção "onde assistir", hoje sem transmissão divulgada), próximo Arnold Classic; ❌ Arnold Classic Brasil 2027, ingressos, Arnold 2027 valor, Arnold Brasil ingressos (E10); ❌ Arnold Classic Rio de Janeiro (edição antiga, não cabe).

**Fontes:** arnoldsports.com (programação, listas de atletas, campeões desde 1989 e premiação da Men's Open) e IFBB Pro League (datas, categorias e o país dos atletas na lista de classificados ao Olympia 2027). O site oficial não traz país: só entrou como brasileiro quem a IFBB registra pelo Brasil ou quem o próprio site já cobriu pelo Brasil no Mr. Olympia 2026. Diogo Montenegro, Raeli Dias, Daniele Mendonça e Camila Rodrigues ficaram fora da tabela até haver fonte.

**Decisão de ferramenta:** sem ferramenta (guia de evento e resultado), registrado em `ARTIGOS_SEM_FERRAMENTA`.

**Pendente:** transmissão de 2027, lista da Pro Wheelchair, premiação das outras categorias.
