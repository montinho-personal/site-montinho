# SEO local: o Montinho no Google Maps

Levantamento mensal pelo SerpApi (regra no CLAUDE.md, "Estratégias de SEO com o SerpApi").
Perfil: **Montinho Personal Trainer**, área de cobertura (sem endereço exibido), categoria
"Personal trainer", site ligado.

## Como medir

Cinco buscas no Google Maps, centro em Alphaville (`@-23.4969,-46.8490,13z`), pt-BR:

1. `personal trainer alphaville`
2. `personal trainer tamboré`
3. `personal trainer barueri`
4. `personal trainer santana de parnaíba`
5. `personal trainer a domicílio alphaville`

De cada uma: a posição do perfil entre os 20 primeiros e os 3 primeiros, com o número de
avaliações. É o retrato de um ponto do mapa, sem personalização; quem pesquisa de outro
lugar vê outra ordem. O JSON de cada mês fica nesta pasta.

## Histórico

### 16/11/2026 (linha de base)

Perfil: nota 5,0, **34 avaliações**.

| busca | posição do Montinho | 3 primeiros |
|---|---|---|
| `personal trainer alphaville` | fora dos 20 | Rafael Varela Personal Trainer Alphaville (15 aval.) · Personal Trainer Alphaville - Manuela Mergian (17 aval.) · Pierre Ferreira Treinador (57 aval.) |
| `personal trainer tamboré` | fora dos 20 | THE TRAINER - Personal Trainer Alphaville - T (2 aval.) · Alain Matheus Personal Trainer (7 aval.) · Top Team Tamboré (0 aval.) |
| `personal trainer barueri` | fora dos 20 | Sari I Personal Trainer (13 aval.) · Rafael Varela Personal Trainer Alphaville (15 aval.) · Ramires Personal Ironberg Alphaville (40 aval.) |
| `personal trainer santana de parnaíba` | fora dos 20 | Pierre Ferreira Treinador (57 aval.) · Diogo Matuoka (103 aval.) · Forth Academia (125 aval.) |
| `personal trainer a domicílio alphaville` | fora dos 20 | Rafael Varela Personal Trainer Alphaville (15 aval.) · Pierre Ferreira Treinador (57 aval.) · Personal Trainer Alphaville - Manuela Mergian (17 aval.) |

**Leitura:** avaliação não é o gargalo (há perfis no top 3 com 2 a 17 avaliações). Quase
todos os primeiros exibem endereço em Alphaville ou Tamboré e têm o bairro no nome; os
outros perfis sem endereço (Bruna Trindade, 54 avaliações; Rafael Figueiredo, 36) ficaram
entre o 11º e o 20º.

**Ações possíveis, dentro das regras do Google:** conferir onde está o endereço de
verificação; preencher áreas atendidas e serviços; fotos e postagens recentes; pedir
avaliações que citem o lugar do treino; ligar o perfil à página de Alphaville do site.
Sem endereço falso e sem bairro no nome do perfil.

**Endereço de verificação (informado pelo Renato em 16/11/2026):** Alphaville, Barueri. A distância, portanto, não explica a posição: o centro do perfil já está na área das buscas. Sobram como causas prováveis o endereço oculto (perfil de área de cobertura) e a falta do bairro no nome, que os líderes têm. Alavancas dentro das regras: avaliações recentes que citem Alphaville e Tamboré, áreas atendidas e serviços completos, fotos e postagens, e o site como reforço (página de Alphaville ligada ao perfil).

### 17/11/2026: mudança no Perfil da Empresa

O Renato alterou o perfil em 17/11/2026 (informado em 18/11). Propostas para a página de
Alphaville (título e descrição) ficam em espera até medir o efeito do perfil: comparar o
mapa na rotina de 16/12 e o Search Console da home e de `/personal-trainer-alphaville`
com a linha de base de 18/11 (home 115 impressões, posição ~9; página 2 impressões, ~11,
em 30 dias).

### 16/12/2026

Perfil: nota 5,0, **34 avaliações** (igual a 16/11). Evidência em `2026-12-16-mapa.json`.

| busca | posição do Montinho | 3 primeiros |
|---|---|---|
| `personal trainer alphaville` | fora dos 20 (igual) | Rafael Varela Personal Trainer Alphaville (15 aval.) · Personal Trainer Alphaville - Manuela Mergian (17 aval.) · Jana Amâncio Personal Trainer Alphaville-Tamboré-Santana De Parnaíba (49 aval.) |
| `personal trainer tamboré` | fora dos 20 (igual) | Vitor Barreto (30 aval.) · Personalbrsp (4 aval.) · Top Team Tamboré (sem avaliação) |
| `personal trainer barueri` | fora dos 20 (igual) | Sari I Personal Trainer (13 aval.) · Jana Amâncio Personal Trainer (49 aval.) · Rafael Varela Personal Trainer Alphaville (15 aval.) |
| `personal trainer santana de parnaíba` | fora dos 20 (igual) | Diogo Matuoka (103 aval.) · Academia Box Parnaíba (103 aval.) · Studio Falaschi (27 aval.) |
| `personal trainer a domicílio alphaville` | fora dos 20 (igual) | Rafael Varela Personal Trainer Alphaville (15 aval.) · Personal Trainer Alphaville - Manuela Mergian (17 aval.) · Sergio Filho (44 aval.) |

**Comparação com 16/11:** o perfil não entrou em nenhuma das 5 buscas, e o número de avaliações
não mudou. O top 3 girou: Pierre Ferreira saiu de três listas, e entraram Jana Amâncio (49
avaliações, com três bairros no nome), Vitor Barreto e Sergio Filho. O padrão de 16/11 continua:
quem lidera tem endereço exibido ou o bairro no nome.

**Search Console** (últimos 30 dias, consultado em 16/12, contra a linha de base de 18/11):

| página | impressões (antes → agora) | posição média (antes → agora) | cliques agora |
|---|---|---|---|
| home | 115 → 239 | ~9 → 13,0 | 2 |
| `/personal-trainer-alphaville` | 2 → 184 | ~11 → 21,3 | 0 |

As duas páginas passaram a aparecer em mais buscas (as impressões dobraram na home e saíram de
quase zero na página de Alphaville). A posição média piorou porque entraram buscas novas em que o
site fica mais abaixo. Clique continua perto de zero. Não dá para separar o efeito da mudança do
perfil (17/11) do efeito das outras mudanças do site no período.

**Próximo passo, dentro das regras do Google:** a mudança do perfil não moveu o mapa em 30 dias.
A alavanca que falta são as avaliações novas: 34, parado há um mês, e o líder de Alphaville tem
15. Pedir aos alunos avaliações que citem onde treinam (Alphaville, Tamboré) e postar fotos e
novidades no perfil. As propostas de título da página de Alphaville podem sair da espera.
Sem endereço falso e sem bairro no nome do perfil.

