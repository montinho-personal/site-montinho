# Visão geral por IA: acompanhamento mensal

Rotina mensal (dia 16, junto com o mapa local; regra do CLAUDE.md, "Estratégias de SEO com o
SerpApi", item 2). Repete até 8 buscas principais do site no SerpApi (celular; São Paulo nos temas
gerais, Barueri nas locais) e anota se a visão de IA aparece, se cita o site, quem cita e como é a
página citada. O que o Google mostra diz o que as pessoas perguntam; não é fonte de fato.

## Buscas acompanhadas

| # | busca | local | página do site que responde |
|---|---|---|---|
| 1 | `personal trainer alphaville` | Barueri | home e `/personal-trainer-alphaville` |
| 2 | `personal trainer barueri` | Barueri | home |
| 3 | `calculadora de calorias bicicleta` | São Paulo | `/ferramentas/calculadora-calorias-bicicleta` |
| 4 | `arroz engorda` | São Paulo | `arroz-engorda` |
| 5 | `polichinelo emagrece` | São Paulo | `polichinelo-emagrece` |
| 6 | `como fazer puxada fechada` | São Paulo | `como-fazer-puxada-fechada` |
| 7 | `tabela de proteína dos alimentos` | São Paulo | `proteina-em-alimentos-tabela-completa` |
| 8 | `quantas calorias tem 1kg de gordura` | São Paulo | `quantas-calorias-tem-1kg-de-gordura` |

Evidência de cada mês em `docs/seo/serp/visao-de-ia-<data>.json`.

## Histórico

### 16/12/2026 (linha de base)

| # | visão de IA | cita o site | quem cita | como é a resposta | site nos orgânicos |
|---|---|---|---|---|---|
| 1 | sim (em duas etapas) | não | dois perfis do Google Maps (Bruna Trindade; Manuela Mergian) | 2 parágrafos descrevendo perfis locais: onde atendem, academias, consultoria online | 9º (home) |
| 2 | sim (em duas etapas) | não | rafaelpersonaltrainer.com.br | 2 parágrafos sobre um personal: desde quando atende, bairros, foco | 8º (home) |
| 3 | sim | não | prometa.app.br, Omni Calculator, Calcuworld, Yazio, Instagram | número logo de cara (70 kg: 280 a 700 kcal/h) e listas por ritmo | 8º (a calculadora) |
| 4 | sim | não | Instagram (2 reels), YouTube, Tua Saúde, Raphael Nutri, Folha PE | "Não" na primeira frase, listas de porção e preparo | fora dos 10 |
| 5 | **sim** | **sim** (`/blog/polichinelo-emagrece`) | Smart Fit, Tua Saúde, Hipertrofia.org, **Montinho**, TotalPass | "Sim, desde que…" com déficit, listas de benefícios e de como fazer | fora dos 10 orgânicos |
| 6 | sim | não | Veja Saúde (Abril), Instagram, YouTube, RepCount, TikTok, Treino Mestre | músculos na primeira frase, listas de execução e erros | fora dos 10 |
| 7 | sim | não | TACO (PDF do CFN), Toda Matéria, Droga Raia, YouTube, TBCA, Instagram | tabela por 100 g em listas por grupo (carnes, ovos, leguminosas) | 7º |
| 8 | sim | não | ge (Eu Atleta, 2014), YouTube, Instagram, Boa Forma, MD Saúde | "7.700 kcal" destacado, com faixa de 7.000 a 7.700 e exemplo de déficit | fora dos 10 |

**Leitura:**
- A visão de IA aparece nas 8 buscas. O site é citado em 1 (polichinelo).
- Nas buscas locais, ela descreve perfis do Google Maps e sites de personal com bairro no nome. O site aparece entre os orgânicos (8º e 9º), mas a resposta não usa site institucional sem perfil local forte. A alavanca é a mesma do mapa (`docs/seo-local/README.md`).
- Nas de assunto geral, as páginas citadas abrem com a resposta em uma frase e um número (ou "sim/não"), seguida de listas curtas. Rede social (Instagram, YouTube, TikTok) ocupa de 1 a 3 das fontes em 6 buscas: são concorrentes fracos.
- `arroz-engorda`, `como-fazer-puxada-fechada` e `quantas-calorias-tem-1kg-de-gordura` existem, mas não estão entre os 10 orgânicos no celular em São Paulo. A revisão de 12/12 do artigo de 1 kg de gordura e a troca de título de 13/12 ainda estão sendo medidas (comparação marcada para 09/01/2027).
- Perguntas que o site ainda não cobre foram para `docs/seo/pauta.md`, seção "Visão de IA de 16/12".
