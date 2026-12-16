// CANTINEX — dados editáveis. Consulte README.md para cadastrar novos artigos.

const CATS = [
  {
    "id": "todos",
    "nome": "Todos"
  },
  {
    "id": "avaliacoes",
    "nome": "Avaliações"
  },
  {
    "id": "comportamento",
    "nome": "Comportamento"
  },
  {
    "id": "delivery",
    "nome": "Delivery"
  },
  {
    "id": "plataformas",
    "nome": "Plataformas"
  },
  {
    "id": "operacao",
    "nome": "Operação"
  },
  {
    "id": "economia",
    "nome": "Economia"
  },
  {
    "id": "politica",
    "nome": "Política"
  }
];

const LOGOS = {
  "99": {
    "name": "99",
    "url": "assets/logos/99.png"
  },
  "Abrasel": {
    "name": "Abrasel",
    "url": "assets/logos/abrasel.png"
  },
  "iFood": {
    "name": "iFood",
    "url": "assets/logos/ifood.png"
  },
  "99Food": {
    "name": "99Food",
    "url": "assets/logos/99.png"
  },
  "Reclame AQUI": {
    "name": "Reclame AQUI",
    "url": "assets/logos/reclame-aqui.png"
  },
  "Pluxee": {
    "name": "Pluxee",
    "url": "assets/logos/pluxee.png"
  },
  "Fipe": {
    "name": "Fipe",
    "url": "assets/logos/fipe.png"
  },
  "Harmo": {
    "name": "Harmo",
    "url": "https://www.google.com/s2/favicons?domain=harmo.me&sz=128"
  },
  "IBGE": {
    "name": "IBGE",
    "url": "https://seeklogo.com/images/I/instituto-brasileiro-de-geografia-e-estatistica-logo-99AA04B8B6-seeklogo.com.png"
  },
  "Banco Central": {
    "name": "Banco Central",
    "url": "assets/logos/banco-central.webp"
  },
  "Ministério da Fazenda": {
    "name": "Ministério da Fazenda",
    "url": "assets/logos/fazenda.webp"
  },
  "Fundação Ipead": {
    "name": "Fundação Ipead",
    "url": "assets/logos/ipead.webp"
  },
  "Fecomércio MG": {
    "name": "Fecomércio MG",
    "url": "assets/logos/fecomercio-mg.webp"
  },
  "Fundação João Pinheiro": {
    "name": "Fundação João Pinheiro",
    "url": "assets/logos/fjp.webp"
  },
  "Itatiaia": {
    "name": "Itatiaia",
    "url": "assets/logos/itatiaia.webp"
  },
  "Congresso Nacional": {
    "name": "Congresso Nacional",
    "url": "assets/logos/congresso-nacional.webp"
  }
};

const ART = [
  {
    "id": "google-vitrine",
    "cat": "avaliacoes",
    "tags": [
      "avaliacoes",
      "escolha",
      "bh"
    ],
    "icon": "stars",
    "tint": "a",
    "src": "Reclame AQUI / Harmo e Abrasel",
    "title": "Antes de entrar, o cliente olha o Google",
    "sub": "96% dos consumidores entrevistados leem avaliações antes de comprar.",
    "viz": [
      {
        "type": "bars",
        "title": "Consumidores entrevistados em dois estudos",
        "items": [
          {
            "l": "Leem avaliações antes de comprar",
            "v": 96,
            "hl": true
          },
          {
            "l": "Escolhem com base nas avaliações",
            "v": 63,
            "gold": true
          }
        ]
      }
    ],
    "text": [
      "63% dos entrevistados preferem escolher estabelecimentos com base nas avaliações. O perfil do restaurante no Google funciona, portanto, como uma vitrine para novos clientes.",
      "uma boa reputação digital pode influenciar a decisão do cliente antes mesmo de ele conhecer o salão ou o cardápio."
    ],
    "recs": [
      "Manter o perfil do Google completo: horário, prato do dia, fotos dos pratos e do salão novo.",
      "Pedir aos clientes fiéis, que já são amigos da casa, que deixem uma avaliação.",
      "Acompanhar a nota toda semana, do mesmo jeito que se acompanha o caixa."
    ],
    "img": [
      "Reclame AQUI",
      "Abrasel"
    ],
    "leadSource": {
      "label": "Segundo o Reclame AQUI e a Harmo (2025),",
      "url": "https://cndl.org.br/varejosa/9-em-10-consumidores-descartam-empresas-com-nota-abaixo-de-4-no-google/"
    },
    "paragraphSources": [
      {
        "label": "De acordo com a Abrasel e o Reclame AQUI (2024),",
        "url": "https://piparn.abrasel.com.br/noticias/noticias/reputacao-online-pesquisa-exclusiva240917110227/"
      },
      {
        "label": "Na prática,"
      }
    ],
    "fontes": [
      {
        "n": "Reclame AQUI e Harmo — Decisão Local 2025",
        "url": "https://cndl.org.br/varejosa/9-em-10-consumidores-descartam-empresas-com-nota-abaixo-de-4-no-google/",
        "d": "96% dos respondentes leem avaliações antes de comprar; pesquisa geral de consumo."
      },
      {
        "n": "Reclame AQUI e Abrasel — reputação online de bares e restaurantes (2024)",
        "url": "https://piparn.abrasel.com.br/noticias/noticias/reputacao-online-pesquisa-exclusiva240917110227/",
        "d": "63% dos entrevistados preferem escolher estabelecimentos com base nas avaliações."
      }
    ]
  },
  {
    "id": "nota-quatro",
    "cat": "avaliacoes",
    "tags": [
      "avaliacoes",
      "escolha",
      "nota"
    ],
    "icon": "star",
    "tint": "b",
    "src": "Reclame AQUI / Harmo",
    "title": "Nota abaixo de 4 é porta fechada",
    "sub": "nove em cada dez consumidores descartam empresas com nota abaixo de quatro estrelas no Google.",
    "viz": [
      {
        "type": "waffle",
        "on": 9,
        "total": 10,
        "txt": "<b>9 em cada 10</b> consumidores descartam empresas com nota abaixo de 4."
      },
      {
        "type": "stats",
        "items": [
          {
            "n": "43%",
            "l": "precisam ler cerca de 10 avaliações antes de escolher"
          }
        ]
      }
    ],
    "text": [
      "uma nota baixa pode eliminar um estabelecimento ainda na fase de escolha, antes que o cliente conheça o cardápio ou os preços.",
      "43% dos consumidores leem pelo menos dez avaliações antes de escolher. Por isso, a quantidade de avaliações também importa."
    ],
    "recs": [
      "Tratar a nota como um indicador do negócio, com um mínimo a proteger.",
      "Acompanhar a quantidade de avaliações, não só a média.",
      "Resolver reclamações na hora, no salão, antes que virem avaliação."
    ],
    "img": [
      "Reclame AQUI",
      "Harmo"
    ],
    "leadSource": {
      "label": "Segundo o Reclame AQUI e a Harmo (2025),",
      "url": "https://cndl.org.br/varejosa/9-em-10-consumidores-descartam-empresas-com-nota-abaixo-de-4-no-google/"
    },
    "paragraphSources": [
      {
        "label": "De acordo com a mesma pesquisa,",
        "url": "https://cndl.org.br/varejosa/9-em-10-consumidores-descartam-empresas-com-nota-abaixo-de-4-no-google/"
      },
      {
        "label": "O levantamento também aponta que",
        "url": "https://cndl.org.br/varejosa/9-em-10-consumidores-descartam-empresas-com-nota-abaixo-de-4-no-google/"
      }
    ],
    "fontes": [
      {
        "n": "Reclame AQUI e Harmo — Decisão Local 2025",
        "url": "https://cndl.org.br/varejosa/9-em-10-consumidores-descartam-empresas-com-nota-abaixo-de-4-no-google/",
        "d": "9 em 10 descartam empresas com nota abaixo de 4; 43% leem pelo menos dez avaliações. Pesquisa geral de consumo."
      }
    ]
  },
  {
    "id": "responder-avaliacoes",
    "cat": "avaliacoes",
    "tags": [
      "avaliacoes",
      "relacionamento"
    ],
    "icon": "chat",
    "tint": "a",
    "src": "Abrasel / Harmo",
    "title": "Responder avaliação ainda é raro, e isso é uma chance",
    "sub": "apenas 27% das mais de 279 mil avaliações analisadas receberam resposta.",
    "viz": [
      {
        "type": "split",
        "title": "Avaliações respondidas pelos estabelecimentos",
        "segs": [
          {
            "l": "Respondem",
            "v": 27,
            "c": 0
          },
          {
            "l": "Não respondem",
            "v": 73,
            "c": 1
          }
        ]
      }
    ],
    "text": [
      "responder às avaliações ainda é pouco comum. Isso cria uma oportunidade de diferenciação para quem mantém contato com os clientes.",
      "responder é uma extensão natural do atendimento acolhedor que já acontece no salão."
    ],
    "recs": [
      "Responder todas as avaliações, boas e ruins, com o tom acolhedor da casa.",
      "Em reclamações: agradecer, reconhecer o problema e convidar para voltar.",
      "Definir quem responde e com que frequência."
    ],
    "img": [
      "Abrasel",
      "Harmo"
    ],
    "leadSource": {
      "label": "Segundo a Abrasel e a Harmo (2025),",
      "url": "https://orn.abrasel.com.br/noticias/noticias/analise-aponta-nota-media-bares-restaurantes-google-4-3-estrelas250123094523/"
    },
    "paragraphSources": [
      {
        "label": "A pesquisa da Abrasel e da Harmo mostra que",
        "url": "https://orn.abrasel.com.br/noticias/noticias/analise-aponta-nota-media-bares-restaurantes-google-4-3-estrelas250123094523/"
      },
      {
        "label": "Para o restaurante,"
      }
    ],
    "fontes": [
      {
        "n": "Abrasel e Harmo — panorama de avaliações (2025)",
        "url": "https://orn.abrasel.com.br/noticias/noticias/analise-aponta-nota-media-bares-restaurantes-google-4-3-estrelas250123094523/",
        "d": "Mais de 279 mil avaliações de 3.006 estabelecimentos; taxa de respostas de 27%."
      }
    ]
  },
  {
    "id": "almoco-com-pressa",
    "cat": "comportamento",
    "tags": [
      "almoco",
      "tempo",
      "escolha",
      "fidelizacao"
    ],
    "icon": "clock",
    "tint": "b",
    "src": "Pluxee",
    "title": "Com pouco tempo, o cliente volta onde já confia",
    "sub": "48% dos usuários de vale-refeição consomem em até três restaurantes diferentes.",
    "viz": [
      {
        "type": "stats",
        "items": [
          {
            "n": "48%",
            "l": "dos usuários consomem em até três restaurantes diferentes"
          },
          {
            "n": "Previsível",
            "l": "é o que o cliente busca: saber quanto vai gastar e quanto vai demorar"
          }
        ]
      }
    ],
    "text": [
      "o horário de almoço pré-definido favorece a escolha de estabelecimentos conhecidos. Previsibilidade de preço e de espera pode fortalecer esse hábito.",
      "manter um atendimento ágil e previsível pode favorecer a fidelização, principalmente nos dias de maior movimento."
    ],
    "recs": [
      "Tornar previsível o tempo entre o pedido e o prato na mesa, sobretudo na quinta e na sexta.",
      "Medir esse tempo por alguns dias para saber de onde se parte.",
      "Divulgar o prato do dia antes do almoço para o cliente já chegar decidido."
    ],
    "img": [
      "Pluxee"
    ],
    "leadSource": {
      "label": "Segundo a Pluxee (2024),",
      "url": "https://www.pluxee.com.br/press/vale-refeicao-segue-com-duracao-de-11-dias-em-2024/"
    },
    "paragraphSources": [
      {
        "label": "De acordo com a Pluxee,",
        "url": "https://www.pluxee.com.br/press/vale-refeicao-segue-com-duracao-de-11-dias-em-2024/"
      },
      {
        "label": "Para o restaurante,"
      }
    ],
    "fontes": [
      {
        "n": "Pluxee — Vale-refeição segue com duração de 11 dias em 2024",
        "url": "https://www.pluxee.com.br/press/vale-refeicao-segue-com-duracao-de-11-dias-em-2024/",
        "d": "Horário de almoço pré-definido e preferência por locais conhecidos; 48% consomem em até três restaurantes."
      }
    ]
  },
  {
    "id": "mineiro-come-fora",
    "cat": "comportamento",
    "tags": [
      "almoco",
      "minas",
      "gasto"
    ],
    "icon": "plate",
    "tint": "a",
    "src": "IBGE — POF 2024–2025",
    "title": "Mineiro gasta mais comendo fora que a média do país",
    "sub": "a alimentação fora de casa representa 32,1% das despesas com alimentação das famílias brasileiras, cerca de R$ 358 por mês.",
    "viz": [
      {
        "type": "bars",
        "title": "Parcela do gasto com alimentação feita fora de casa",
        "items": [
          {
            "l": "Minas Gerais",
            "v": 33.7,
            "txt": "33,7%",
            "hl": true
          },
          {
            "l": "Brasil",
            "v": 32.1,
            "txt": "32,1%",
            "gold": true
          }
        ]
      }
    ],
    "text": [
      "as famílias mineiras gastam, em média, R$ 424,77 por mês com alimentação fora de casa, 33,7% de tudo o que gastam com comida e cerca de 19% a mais, em reais, que a média do país. Almoço e jantar somam R$ 265,40 desse valor. Entre as famílias com renda acima de 25 salários mínimos, a comida fora de casa chega a 47,8% do gasto com alimentação.",
      "o hábito de almoçar fora continua acima da média nacional e cresce com a renda, o que favorece um bairro de renda alta como o Buritis. O desafio é disputar a preferência de quem já come fora, especialmente no entorno."
    ],
    "recs": [
      "Focar em virar o almoço fixo de quem mora e trabalha no entorno.",
      "Usar esse dado na etapa de Público-Alvo para estimar a demanda do bairro."
    ],
    "img": [
      "IBGE"
    ],
    "leadSource": {
      "label": "Segundo a Pesquisa de Orçamentos Familiares do IBGE (2024–2025), divulgada em novembro de 2026,",
      "url": "https://correiodoestado.com.br/economia/2026/11/27/ms-e-o-segundo-lugar-do-brasil-onde-as-familias-mais-gastam-para-comer-fora.html"
    },
    "paragraphSources": [
      {
        "label": "De acordo com os resultados da POF para Minas Gerais,",
        "url": "https://bhaz.com.br/noticias/minas-gerais/familias-mineiras-sao-as-que-mais-gastam-com-alimentacao-no-sudeste-revela-ibge/"
      },
      {
        "label": "Para o restaurante,"
      }
    ],
    "fontes": [
      {
        "n": "IBGE — Pesquisa de Orçamentos Familiares 2024–2025, via Correio do Estado (nov/2026)",
        "url": "https://correiodoestado.com.br/economia/2026/11/27/ms-e-o-segundo-lugar-do-brasil-onde-as-familias-mais-gastam-para-comer-fora.html",
        "d": "Brasil: 32,1% das despesas com alimentação fora do domicílio; média de cerca de R$ 358 por família por mês."
      },
      {
        "n": "IBGE — POF 2024–2025 em Minas Gerais, via BHAZ (nov/2026)",
        "url": "https://bhaz.com.br/noticias/minas-gerais/familias-mineiras-sao-as-que-mais-gastam-com-alimentacao-no-sudeste-revela-ibge/",
        "d": "MG: R$ 424,77 por mês fora do domicílio, 33,7% da despesa com alimentação; R$ 265,40 em almoço e jantar."
      },
      {
        "n": "Diário do Comércio — gastos das famílias mineiras na POF 2024–2025 (nov/2026)",
        "url": "https://diariodocomercio.com.br/economia/gastos-familias-mineiras-habitacao/",
        "d": "MG: famílias com renda acima de 25 salários mínimos destinam 47,8% do gasto com alimentação a refeições fora de casa."
      }
    ]
  },
  {
    "id": "vale-no-almoco",
    "cat": "comportamento",
    "tags": [
      "almoco",
      "gasto",
      "preco",
      "minas"
    ],
    "icon": "card",
    "tint": "b",
    "src": "Pluxee (2024 e 2026)",
    "title": "O vale-refeição vai direto para o almoço",
    "sub": "40% do uso do vale-refeição ocorre no almoço.",
    "viz": [
      {
        "type": "stats",
        "items": [
          {
            "n": "40%",
            "l": "do vale é usado no almoço"
          },
          {
            "n": "13 dias",
            "l": "é quanto o vale cobre em Minas, a maior folga do país"
          },
          {
            "n": "R$ 44,69",
            "l": "é o ticket médio nacional do prato"
          }
        ]
      }
    ],
    "text": [
      "o vale-refeição é relevante para o consumo no horário de almoço. Aceitar os cartões usados pelo público pode facilitar a escolha do restaurante.",
      "o benefício cobre 13 dias úteis em Minas Gerais e o valor médio nacional da refeição é de R$ 44,69. Esse ticket serve como referência para a análise de preços."
    ],
    "recs": [],
    "img": [
      "Pluxee"
    ],
    "leadSource": {
      "label": "Segundo a Pluxee (2024),",
      "url": "https://www.pluxee.com.br/press/vale-refeicao-segue-com-duracao-de-11-dias-em-2024/"
    },
    "paragraphSources": [
      {
        "label": "A pesquisa da Pluxee indica que",
        "url": "https://www.pluxee.com.br/press/vale-refeicao-segue-com-duracao-de-11-dias-em-2024/"
      },
      {
        "label": "De acordo com a Pluxee (2026),",
        "url": "https://www.cnnbrasil.com.br/economia/financas/vale-refeicao-cobre-9-dias-do-mes-e-pressiona-poder-de-compra-diz-pluxee/"
      }
    ],
    "fontes": [
      {
        "n": "Pluxee — levantamento do primeiro trimestre de 2024",
        "url": "https://www.pluxee.com.br/press/vale-refeicao-segue-com-duracao-de-11-dias-em-2024/",
        "d": "40% do uso do vale-refeição no almoço."
      },
      {
        "n": "Pluxee — levantamento do primeiro semestre de 2026, via CNN Brasil",
        "url": "https://www.cnnbrasil.com.br/economia/financas/vale-refeicao-cobre-9-dias-do-mes-e-pressiona-poder-de-compra-diz-pluxee/",
        "d": "13 dias úteis em Minas Gerais e R$ 44,69 por refeição no Brasil."
      }
    ]
  },
  {
    "id": "delivery-um-terco",
    "cat": "delivery",
    "tags": [
      "delivery",
      "faturamento"
    ],
    "icon": "moto",
    "tint": "a",
    "src": "Abrasel (2025)",
    "title": "O delivery já é quase um terço do negócio do setor",
    "sub": "o delivery representa 30% do faturamento no levantamento realizado com bares e restaurantes.",
    "viz": [
      {
        "type": "split",
        "title": "Faturamento do setor por canal",
        "segs": [
          {
            "l": "Delivery 30%",
            "v": 30,
            "c": 2
          },
          {
            "l": "Salão e balcão",
            "v": 70,
            "c": 1
          }
        ]
      }
    ],
    "text": [
      "a entrega é um canal relevante de vendas. Para a casa, que já recebeu pedidos de clientes interessados em delivery, existe uma oportunidade de ampliar o atendimento.",
      "o canal precisa começar de acordo com a capacidade da cozinha, sem prejudicar o serviço do salão."
    ],
    "recs": [
      "Começar o delivery com um cardápio curto e um limite de pedidos por horário.",
      "Medir quanto o delivery acrescenta de verdade, depois das taxas e da embalagem."
    ],
    "img": [
      "Abrasel"
    ],
    "leadSource": {
      "label": "Segundo a Abrasel (2025),",
      "url": "https://rs.abrasel.com.br/noticias/noticias/whatsapp-representa-26-do-faturamento-delivery-bares-restaurantes250317091949/"
    },
    "paragraphSources": [
      {
        "label": "O levantamento da Abrasel indica que",
        "url": "https://rs.abrasel.com.br/noticias/noticias/whatsapp-representa-26-do-faturamento-delivery-bares-restaurantes250317091949/"
      },
      {
        "label": "Na prática,"
      }
    ],
    "fontes": [
      {
        "n": "Abrasel — pesquisa sobre canais de delivery (2025)",
        "url": "https://rs.abrasel.com.br/noticias/noticias/whatsapp-representa-26-do-faturamento-delivery-bares-restaurantes250317091949/",
        "d": "Participação do delivery no faturamento em 30% no levantamento de 2025."
      }
    ]
  },
  {
    "id": "minas-pede-mais",
    "cat": "delivery",
    "tags": [
      "delivery",
      "minas",
      "crescimento"
    ],
    "icon": "map",
    "tint": "b",
    "src": "Fipe / iFood (2025)",
    "title": "Impacto econômico do iFood cresce acima da média em Minas",
    "sub": "o impacto econômico do iFood cresceu 21,9% em Minas Gerais em 2025, ante 19% no Brasil.",
    "viz": [
      {
        "type": "bars",
        "title": "Crescimento do impacto econômico do iFood em 2025",
        "items": [
          {
            "l": "Minas Gerais",
            "v": 21.9,
            "txt": "21,9%",
            "hl": true
          },
          {
            "l": "Brasil",
            "v": 19,
            "txt": "19%",
            "gold": true
          }
        ]
      }
    ],
    "text": [
      "o impacto econômico da plataforma avançou em Minas acima da média nacional. Esse indicador reforça a relevância do canal no estado, sem equivaler ao crescimento do número de pedidos.",
      "o cenário favorece avaliar um teste de delivery em pequena escala e acompanhar o desempenho no Buritis."
    ],
    "recs": [
      "Avaliar um teste de delivery em pequena escala."
    ],
    "img": [
      "iFood",
      "Fipe"
    ],
    "leadSource": {
      "label": "Segundo estudo da Fipe e do iFood,",
      "url": "https://www.otempo.com.br/economia/2026/9/18/ifood-pretende-investir-r-1-8-bilhao-no-delivery-em-minas"
    },
    "paragraphSources": [
      {
        "label": "Os dados da Fipe e do iFood indicam que",
        "url": "https://www.otempo.com.br/economia/2026/9/18/ifood-pretende-investir-r-1-8-bilhao-no-delivery-em-minas"
      },
      {
        "label": "Para o restaurante,"
      }
    ],
    "fontes": [
      {
        "n": "Fipe/iFood — impacto econômico de 2025, via O Tempo",
        "url": "https://www.otempo.com.br/economia/2026/9/18/ifood-pretende-investir-r-1-8-bilhao-no-delivery-em-minas",
        "d": "Impacto econômico do iFood em 2025: crescimento de 21,9% em Minas Gerais e de 19% no Brasil."
      }
    ]
  },
  {
    "id": "marmita-campea",
    "cat": "delivery",
    "tags": [
      "delivery",
      "minas",
      "cardapio",
      "massas"
    ],
    "icon": "box",
    "tint": "a",
    "src": "Fipe / iFood (2025)",
    "title": "Marmita está entre as três mais pedidas em Minas",
    "sub": "a marmita foi a terceira categoria mais pedida em Minas Gerais em 2025, à frente da culinária italiana.",
    "viz": [
      {
        "type": "rank",
        "title": "Comidas mais pedidas no delivery em Minas",
        "items": [
          {
            "p": "1º",
            "l": "Hambúrguer"
          },
          {
            "p": "2º",
            "l": "Açaí"
          },
          {
            "p": "3º",
            "l": "Marmita",
            "hl": true,
            "nt": "comida do dia a dia"
          },
          {
            "p": "…",
            "l": "Comida italiana",
            "nt": "abaixo da marmita"
          }
        ],
        "note": "Ranking do iFood em Minas Gerais, dados de 2025."
      }
    ],
    "text": [
      "a comida do dia a dia tem espaço entre as preferências dos consumidores mineiros, o que conversa com a especialidade do restaurante.",
      "além de testar massas, vale aproveitar o cardápio de almoço que a cozinha já domina e comparar os resultados dos dois formatos."
    ],
    "recs": [
      "Testar o almoço do dia também em formato de marmita no delivery.",
      "Comparar os dois testes, massas e marmita, em pedidos e margem antes de decidir.",
      "No aplicativo, manter um cardápio enxuto, focado em poucos itens."
    ],
    "img": [
      "iFood",
      "Fipe"
    ],
    "leadSource": {
      "label": "Segundo a Fipe e o iFood,",
      "url": "https://diariodocomercio.com.br/economia/ifood-pedidos-minas-gerais/"
    },
    "paragraphSources": [
      {
        "label": "O ranking do iFood mostra que",
        "url": "https://diariodocomercio.com.br/economia/ifood-pedidos-minas-gerais/"
      },
      {
        "label": "Na prática,"
      }
    ],
    "fontes": [
      {
        "n": "Fipe/iFood — pedidos de Minas em 2025, via Diário do Comércio",
        "url": "https://diariodocomercio.com.br/economia/ifood-pedidos-minas-gerais/",
        "d": "Hambúrguer, açaí e marmita lideram o ranking; culinária italiana aparece abaixo."
      }
    ]
  },
  {
    "id": "jantar-e-almoco",
    "cat": "delivery",
    "tags": [
      "delivery",
      "horario",
      "massas",
      "almoco"
    ],
    "icon": "moon",
    "tint": "b",
    "src": "iFood — hábitos de consumo",
    "title": "O jantar ainda manda, mas o almoço está crescendo",
    "sub": "o jantar registrou cerca do dobro de pedidos do almoço.",
    "viz": [
      {
        "type": "bars",
        "title": "Pedidos de delivery por refeição",
        "items": [
          {
            "l": "Jantar",
            "v": 100,
            "txt": "cerca de 2× o almoço",
            "hl": true
          },
          {
            "l": "Almoço",
            "v": 50,
            "txt": "1× (referência)"
          }
        ],
        "note": "Comparação relativa da retrospectiva de 2025; não representa volumes absolutos."
      }
    ],
    "text": [
      "a proposta de vender massas à noite coincide com o horário mais forte do delivery.",
      "o almoço também vem ganhando espaço. Para o restaurante, esse horário tem a vantagem de contar com a cozinha já em funcionamento."
    ],
    "recs": [
      "Avaliar os dois horários antes de escolher onde concentrar o delivery.",
      "Considerar o esforço da equipe: abrir à noite estende o dia de trabalho."
    ],
    "img": [
      "iFood"
    ],
    "leadSource": {
      "label": "Segundo a retrospectiva do iFood de 2025,",
      "url": "https://www.cnnbrasil.com.br/economia/money/tecnologia/o-que-voce-mais-comeu-em-2025-ifood-faz-retrospectiva-de-delivery/"
    },
    "paragraphSources": [
      {
        "label": "Os dados do iFood indicam que",
        "url": "https://www.cnnbrasil.com.br/economia/money/tecnologia/o-que-voce-mais-comeu-em-2025-ifood-faz-retrospectiva-de-delivery/"
      },
      {
        "label": "De acordo com o levantamento de hábitos de consumo do iFood (2026),",
        "url": "https://centraldovarejo.com.br/habitos-de-consumo-no-delivery-mudam-no-brasil-aponta-ifood/"
      }
    ],
    "fontes": [
      {
        "n": "iFood — retrospectiva 2025, via CNN Brasil",
        "url": "https://www.cnnbrasil.com.br/economia/money/tecnologia/o-que-voce-mais-comeu-em-2025-ifood-faz-retrospectiva-de-delivery/",
        "d": "Jantar teve cerca do dobro de pedidos do almoço."
      },
      {
        "n": "iFood — hábitos de consumo 2024–2026, via Central do Varejo",
        "url": "https://centraldovarejo.com.br/habitos-de-consumo-no-delivery-mudam-no-brasil-aponta-ifood/",
        "d": "Jantar mantém a liderança, com mudanças na participação das refeições."
      }
    ]
  },
  {
    "id": "fim-de-semana",
    "cat": "delivery",
    "tags": [
      "delivery",
      "horario",
      "fim-de-semana",
      "rh"
    ],
    "icon": "cal",
    "tint": "a",
    "src": "iFood (2026)",
    "title": "O fim de semana é quando o delivery acontece",
    "sub": "os pedidos aumentam cerca de 37% de sexta a domingo, em relação aos demais dias da semana.",
    "viz": [
      {
        "type": "week",
        "hl": [
          4,
          5,
          6
        ]
      },
      {
        "type": "stats",
        "items": [
          {
            "n": "+37%",
            "l": "de pedidos entre sexta e domingo"
          }
        ]
      }
    ],
    "text": [
      "o fim de semana é um período relevante para o delivery. Isso favorece a realização de um teste de abertura aos sábados ou domingos.",
      "é importante dimensionar a equipe antes de ampliar o horário, de modo a preservar a qualidade do atendimento."
    ],
    "recs": [
      "Usar os dados do teste de fim de semana para decidir entre sábado e domingo.",
      "Planejar a equipe antes de abrir."
    ],
    "img": [
      "iFood"
    ],
    "leadSource": {
      "label": "Segundo o iFood (2026),",
      "url": "https://centraldovarejo.com.br/habitos-de-consumo-no-delivery-mudam-no-brasil-aponta-ifood/"
    },
    "paragraphSources": [
      {
        "label": "O levantamento do iFood reforça que",
        "url": "https://centraldovarejo.com.br/habitos-de-consumo-no-delivery-mudam-no-brasil-aponta-ifood/"
      },
      {
        "label": "Para o restaurante,"
      }
    ],
    "fontes": [
      {
        "n": "iFood — hábitos de consumo 2024–2026, via Central do Varejo",
        "url": "https://centraldovarejo.com.br/habitos-de-consumo-no-delivery-mudam-no-brasil-aponta-ifood/",
        "d": "Cerca de 37% mais pedidos de sexta a domingo que nos demais dias."
      }
    ]
  },
  {
    "id": "ifood-e-99",
    "cat": "plataformas",
    "tags": [
      "plataformas",
      "delivery",
      "taxas",
      "bh"
    ],
    "icon": "phone",
    "tint": "b",
    "src": "Abrasel / Itatiaia / InvestNews",
    "title": "O iFood está em quase todo lugar, e a 99 está chegando",
    "sub": "o iFood está presente em 99,1% dos estabelecimentos pesquisados que utilizam apps de entrega, enquanto a 99Food alcança 23,1%.",
    "viz": [
      {
        "type": "bars",
        "title": "Presença nos restaurantes",
        "items": [
          {
            "l": "iFood",
            "v": 99.1,
            "txt": "99,1%",
            "hl": true
          },
          {
            "l": "99Food",
            "v": 23.1,
            "txt": "23,1%",
            "gold": true
          }
        ]
      },
      {
        "type": "stats",
        "items": [
          {
            "n": "80%",
            "l": "do mercado de delivery está no iFood"
          }
        ]
      }
    ],
    "text": [
      "o iFood tem presença mais ampla entre os estabelecimentos que utilizam aplicativos. A escolha entre as plataformas deve considerar também as taxas e a margem por prato.",
      "a chegada da 99Food a Belo Horizonte envolveu investimento de R$ 100 milhões na operação regional. Para o restaurante, vale comparar as condições de entrada das duas plataformas."
    ],
    "recs": [
      "Fazer a conta por prato: preço, taxa, embalagem e o que sobra.",
      "Medir pedidos e margem da 99Food num período de teste antes de decidir pelo iFood."
    ],
    "img": [
      "Abrasel",
      "Itatiaia"
    ],
    "leadSource": {
      "label": "Segundo a Abrasel (2026),",
      "url": "https://bareserestaurantes.com.br/vendas/concorrencia-apps-delivery-ifood-keeta-99food"
    },
    "paragraphSources": [
      {
        "label": "O levantamento da Abrasel aponta que",
        "url": "https://bareserestaurantes.com.br/vendas/concorrencia-apps-delivery-ifood-keeta-99food"
      },
      {
        "label": "Segundo a Itatiaia (2025),",
        "url": "https://www.itatiaia.com.br/economia/negocios/guerra-dos-deliverys-chega-em-bh-com-inicio-da-operacao-da-99food/"
      }
    ],
    "fontes": [
      {
        "n": "Abrasel — levantamento de abril de 2026, via Bares & Restaurantes",
        "url": "https://bareserestaurantes.com.br/vendas/concorrencia-apps-delivery-ifood-keeta-99food",
        "d": "99,1% iFood e 23,1% 99Food entre estabelecimentos que usam apps de entrega."
      },
      {
        "n": "Itatiaia — lançamento da 99Food em BH (2025)",
        "url": "https://www.itatiaia.com.br/economia/negocios/guerra-dos-deliverys-chega-em-bh-com-inicio-da-operacao-da-99food/",
        "d": "Investimento de R$ 100 milhões na operação na região."
      },
      {
        "n": "InvestNews — participação de mercado (2026)",
        "url": "https://investnews.com.br/negocios/ifood-estrategia-servicos/",
        "d": "Estimativa de 80% para iFood."
      }
    ]
  },
  {
    "id": "canais-proprios",
    "cat": "plataformas",
    "tags": [
      "plataformas",
      "delivery",
      "whatsapp",
      "relacionamento",
      "taxas"
    ],
    "icon": "talk",
    "tint": "a",
    "src": "Abrasel (2025)",
    "title": "Nem todo pedido precisa passar por aplicativo",
    "sub": "46% do faturamento do delivery vem de canais próprios, como WhatsApp, site, aplicativo próprio e telefone.",
    "viz": [
      {
        "type": "split",
        "title": "Faturamento do delivery por canal",
        "segs": [
          {
            "l": "Canais próprios",
            "v": 46,
            "c": 2
          },
          {
            "l": "Aplicativos",
            "v": 54,
            "c": 0
          }
        ],
        "note": "Canais próprios: WhatsApp, app/site próprio e telefone."
      }
    ],
    "text": [
      "o WhatsApp sozinho representa 26% do faturamento do delivery. O pedido direto pode reduzir a dependência das comissões dos marketplaces.",
      "o relacionamento próximo com a clientela torna o WhatsApp um canal natural para divulgar o prato do dia e receber pedidos."
    ],
    "recs": [
      "Montar uma lista de transmissão no WhatsApp com o prato do dia.",
      "Avaliar investir em anúncios no Instagram que levem ao WhatsApp, como alternativa ao aplicativo.",
      "Usar os aplicativos para trazer cliente novo e o WhatsApp para manter quem já é da casa."
    ],
    "img": [
      "Abrasel"
    ],
    "leadSource": {
      "label": "Segundo a Abrasel (2025),",
      "url": "https://rs.abrasel.com.br/noticias/noticias/whatsapp-representa-26-do-faturamento-delivery-bares-restaurantes250317091949/"
    },
    "paragraphSources": [
      {
        "label": "O levantamento da Abrasel mostra que",
        "url": "https://rs.abrasel.com.br/noticias/noticias/whatsapp-representa-26-do-faturamento-delivery-bares-restaurantes250317091949/"
      },
      {
        "label": "Para o restaurante,"
      }
    ],
    "fontes": [
      {
        "n": "Abrasel — pesquisa sobre canais de delivery (2025)",
        "url": "https://rs.abrasel.com.br/noticias/noticias/whatsapp-representa-26-do-faturamento-delivery-bares-restaurantes250317091949/",
        "d": "WhatsApp 26%, app/site próprio 12%, telefone 8% e marketplaces 54%."
      }
    ]
  },
  {
    "id": "pico-delivery",
    "cat": "operacao",
    "tags": [
      "operacao",
      "delivery",
      "tempo",
      "rh"
    ],
    "icon": "fire",
    "tint": "b",
    "src": "Abrasel / 99Food (2026)",
    "title": "Na hora do pico, o delivery é o primeiro a sofrer",
    "sub": "35% dos empresários entrevistados relatam perda de qualidade nos horários de pico e 69% não utilizam sistema de planejamento da produção do delivery.",
    "viz": [
      {
        "type": "stats",
        "items": [
          {
            "n": "35%",
            "l": "dos restaurantes perdem qualidade no horário de pico"
          },
          {
            "n": "69%",
            "l": "não usam nenhum sistema para planejar a produção do delivery"
          }
        ]
      }
    ],
    "text": [
      "a operação pode enfrentar dificuldades quando a demanda aumenta. A organização da produção ajuda a proteger a qualidade do serviço.",
      "preservar a qualidade da comida é mais importante do que aceitar todos os pedidos. Limites por horário e uma rotina de preparo podem ajudar."
    ],
    "recs": [
      "Definir um limite de pedidos de delivery por horário.",
      "Separar a produção do delivery da do salão, nem que seja em horários diferentes.",
      "Registrar o tempo de preparo."
    ],
    "img": [
      "Abrasel",
      "99Food"
    ],
    "leadSource": {
      "label": "Segundo pesquisa da Abrasel encomendada pela 99Food (2026),",
      "url": "https://pi.abrasel.com.br/noticias/noticias/aplicativos-geram-58-das-vendas-por-delivery-mas-operacao-fisica-dos-restaurantes-nao-acompanha-avanco-digital260921040142/"
    },
    "paragraphSources": [
      {
        "label": "O levantamento da Abrasel e da 99Food aponta que",
        "url": "https://pi.abrasel.com.br/noticias/noticias/aplicativos-geram-58-das-vendas-por-delivery-mas-operacao-fisica-dos-restaurantes-nao-acompanha-avanco-digital260921040142/"
      },
      {
        "label": "Para o restaurante,"
      }
    ],
    "fontes": [
      {
        "n": "Abrasel — Capacidade Operacional do Delivery (agosto de 2026), a pedido da 99Food",
        "url": "https://pi.abrasel.com.br/noticias/noticias/aplicativos-geram-58-das-vendas-por-delivery-mas-operacao-fisica-dos-restaurantes-nao-acompanha-avanco-digital260921040142/",
        "d": "35% relatam perda de qualidade no pico; 69% não utilizam sistema de planejamento. Amostra não probabilística de 1.710 empresários."
      }
    ]
  },
  {
    "id": "selic-juros",
    "cat": "economia",
    "tags": [
      "economia",
      "juros",
      "financeiro",
      "caixa"
    ],
    "icon": "percent",
    "tint": "a",
    "src": "Banco Central — Copom e Focus",
    "title": "Juros altos: o crédito vai continuar caro em 2027",
    "sub": "o Copom manteve a Selic em 13,75% ao ano em 4 de novembro, interrompendo uma sequência de cinco cortes. Entre junho de 2025 e março de 2026, a taxa ficou em 15%, o maior nível em quase 20 anos.",
    "viz": [
      {
        "type": "bars",
        "title": "Selic: de onde veio e para onde o mercado espera que vá",
        "items": [
          {
            "l": "Jun/2025 a mar/2026",
            "v": 93.8,
            "txt": "15%"
          },
          {
            "l": "Hoje (nov/2026)",
            "v": 85.9,
            "txt": "13,75%",
            "hl": true
          },
          {
            "l": "Fim de 2027 (projeção)",
            "v": 81.2,
            "txt": "13%",
            "gold": true
          },
          {
            "l": "Fim de 2028 (projeção)",
            "v": 68.8,
            "txt": "11%",
            "gold": true
          },
          {
            "l": "Fim de 2029 (projeção)",
            "v": 65.6,
            "txt": "10,5%",
            "gold": true
          }
        ],
        "note": "Projeções: mediana do Boletim Focus de 23/11/2026. Próxima reunião do Copom: 8 e 9 de dezembro."
      }
    ],
    "text": [
      "o mercado espera que a Selic termine 2027 em 13% e só volte a 11% em 2028. Na semana anterior, a aposta para o fim de 2027 era de 12,75%: a expectativa de juros subiu, não caiu.",
      "juro alto pesa duas vezes para o restaurante. Encarece qualquer empréstimo, cheque especial ou parcelamento, e faz o dinheiro guardado render mais em aplicações seguras. Depois de meses tirando dinheiro do bolso para pagar aluguel e compras, a regra é não financiar o dia a dia com crédito caro."
    ],
    "paragraphSources": [
      {
        "label": "De acordo com o Boletim Focus (23/11/2026),",
        "url": "https://exame.com/economia/boletim-focus-mercado-eleva-projecao-para-o-ipca-a-515-dolar-sobe-para-r-555/"
      },
      {
        "label": "Na prática,"
      }
    ],
    "recs": [
      "Evitar cheque especial e rotativo do cartão para cobrir aluguel e compras: são as linhas de crédito mais caras.",
      "Montar uma pequena reserva de caixa, em aplicação de liquidez diária, para as semanas mais fracas.",
      "Negociar prazo com fornecedores antes de buscar empréstimo: prazo de pagamento funciona como crédito sem juros."
    ],
    "leadSource": {
      "label": "Segundo o Banco Central (nov/2026),",
      "url": "https://amanha.com.br/economia-negocios/copom-mantem-a-taxa-selic-em-13-75-por-cento-ao-ano"
    },
    "fontes": [
      {
        "n": "Grupo Amanhã — Copom mantém a Selic em 13,75% ao ano",
        "url": "https://amanha.com.br/economia-negocios/copom-mantem-a-taxa-selic-em-13-75-por-cento-ao-ano",
        "d": "Decisão de 04/11/2026; histórico de 15% entre jun/2025 e mar/2026 e cinco cortes desde abril."
      },
      {
        "n": "Exame — Boletim Focus de 23/11/2026",
        "url": "https://exame.com/economia/boletim-focus-mercado-eleva-projecao-para-o-ipca-a-515-dolar-sobe-para-r-555/",
        "d": "Selic esperada: 13,75% (2026), 13% (2027), 11% (2028) e 10,5% (2029)."
      }
    ],
    "img": [
      "Banco Central"
    ]
  },
  {
    "id": "inflacao-insumos",
    "cat": "economia",
    "tags": [
      "economia",
      "preco",
      "custos",
      "inflacao",
      "fornecedores"
    ],
    "icon": "cart",
    "tint": "b",
    "src": "IBGE / Fundação Ipead",
    "title": "Os ingredientes sobem mais rápido que o prato",
    "sub": "a inflação oficial acumulou 4,63% em 12 meses até outubro, acima do teto da meta (4,5%). Os alimentos lideraram: a comida comprada no mercado subiu 1,31% só em outubro.",
    "viz": [
      {
        "type": "bars",
        "title": "Alta de preços acumulada em 2026 (janeiro a outubro)",
        "items": [
          {
            "l": "Alimentação no domicílio (ingredientes)",
            "v": 83,
            "txt": "5,81%",
            "hl": true
          },
          {
            "l": "Alimentação e bebidas",
            "v": 78,
            "txt": "5,46%"
          },
          {
            "l": "Alimentação fora do lar (preço do prato)",
            "v": 65.3,
            "txt": "4,57%",
            "gold": true
          },
          {
            "l": "IPCA geral",
            "v": 58.6,
            "txt": "4,10%"
          }
        ],
        "note": "A alimentação no domicílio funciona como termômetro dos insumos do restaurante; a alimentação fora do lar, como termômetro do preço do prato."
      },
      {
        "type": "stats",
        "title": "Itens da cozinha que mais subiram em outubro",
        "items": [
          {
            "n": "+19,57%",
            "l": "tomate"
          },
          {
            "n": "+11,29%",
            "l": "cebola"
          },
          {
            "n": "+4,81%",
            "l": "arroz"
          },
          {
            "n": "+2,27%",
            "l": "carnes"
          }
        ]
      }
    ],
    "text": [
      "em Belo Horizonte a inflação acumulou 4,60% em 12 meses até outubro, também acima do teto da meta.",
      "a Grande BH teve a segunda maior alta do país na prévia da inflação de outubro (0,59%, contra 0,32% na média nacional).",
      "os ingredientes que a Marilene compra estão subindo mais rápido do que o preço que os restaurantes conseguem cobrar. Com a tabela de preços ainda igual à do ponto antigo, essa diferença sai direto da margem."
    ],
    "paragraphSources": [
      {
        "label": "De acordo com a Fundação Ipead (out/2026),",
        "url": "https://diariodocomercio.com.br/economia/ipca-bh-cerveja-alimentacao/"
      },
      {
        "label": "Segundo o IBGE,",
        "url": "https://diariodocomercio.com.br/financas/previa-inflacao-bh-outubro/"
      },
      {
        "label": "Na prática,"
      }
    ],
    "recs": [
      "Atualizar a ficha técnica dos pratos fixos e do prato do dia com os preços atuais dos insumos.",
      "Preferir reajustes pequenos e planejados a um aumento grande de uma vez, sempre comunicando o valor do prato.",
      "Usar o IPCA projetado pelo Focus (5,15% em 2026 e 5,12% em 2027) como premissa de custo no Estudo Financeiro."
    ],
    "leadSource": {
      "label": "Segundo o IBGE (out/2026),",
      "url": "https://centraldovarejo.com.br/?p=47576"
    },
    "fontes": [
      {
        "n": "Central do Varejo — IPCA de outubro de 2026",
        "url": "https://centraldovarejo.com.br/?p=47576",
        "d": "IPCA de 0,14% no mês, 4,10% no ano e 4,63% em 12 meses; alimentação no domicílio +1,31%."
      },
      {
        "n": "Giro News — alimentação fora do lar no IPCA de outubro",
        "url": "https://gironews.com/tag/alimentacai-fora-do-lar/",
        "d": "Acumulado de jan–out/2026: fora do lar 4,57%, no domicílio 5,81%, alimentação e bebidas 5,46%."
      },
      {
        "n": "Diário do Comércio — IPCA-BH (Fundação Ipead)",
        "url": "https://diariodocomercio.com.br/economia/ipca-bh-cerveja-alimentacao/",
        "d": "4,05% no ano e 4,60% em 12 meses em Belo Horizonte, até outubro de 2026."
      },
      {
        "n": "Diário do Comércio — prévia da inflação na Grande BH",
        "url": "https://diariodocomercio.com.br/financas/previa-inflacao-bh-outubro/",
        "d": "IPCA-15 de outubro: 0,59% na RMBH, segunda maior alta entre 11 regiões."
      }
    ],
    "img": [
      "Fundação Ipead"
    ]
  },
  {
    "id": "endividamento-bh",
    "cat": "economia",
    "tags": [
      "economia",
      "consumo",
      "preco",
      "fidelizacao",
      "bh"
    ],
    "icon": "wallet",
    "tint": "a",
    "src": "CNC / Fecomércio MG",
    "title": "Quase 9 em cada 10 famílias de BH estão endividadas",
    "sub": "85,8% das famílias de Belo Horizonte têm dívidas, acima da média do Brasil (81,6%). Na capital, 63,4% estão com contas atrasadas.",
    "viz": [
      {
        "type": "bars",
        "title": "Famílias endividadas e com contas em atraso (outubro de 2026)",
        "items": [
          {
            "l": "BH — endividadas",
            "v": 85.8,
            "hl": true
          },
          {
            "l": "Brasil — endividadas",
            "v": 81.6,
            "gold": true
          },
          {
            "l": "BH — com contas em atraso",
            "v": 63.4,
            "hl": true
          },
          {
            "l": "Brasil — com contas em atraso",
            "v": 29.3,
            "gold": true
          }
        ],
        "note": "Pesquisa de Endividamento e Inadimplência do Consumidor (Peic), da CNC; o recorte de BH é analisado pela Fecomércio MG."
      },
      {
        "type": "stats",
        "items": [
          {
            "n": "95,8%",
            "l": "dos endividados de BH têm dívida no cartão de crédito"
          },
          {
            "n": "35,4%",
            "l": "da renda mensal vai para dívidas, em média, em BH"
          },
          {
            "n": "44,8%",
            "l": "dos endividados de BH comprometem mais da metade da renda"
          }
        ]
      }
    ],
    "text": [
      "no Brasil a inadimplência caiu para 29,3%, o menor nível do ano, mas sobe entre quem ganha até três salários mínimos (38,6%).",
      "o cliente de BH chega ao almoço com o orçamento apertado e o cartão perto do limite. Ele não deixa de comer fora, mas fica mais sensível a preço, troca o prato completo pelo mais simples e corta extras. Manter quem já vem sai mais barato do que disputar cliente novo com desconto."
    ],
    "paragraphSources": [
      {
        "label": "De acordo com a CNC (out/2026),",
        "url": "https://consumidormoderno.com.br/alivio-endividamento-base-piramide-cnc/"
      },
      {
        "label": "Na prática,"
      }
    ],
    "recs": [
      "Manter uma opção de prato com preço de entrada para o cliente que está apertando o orçamento.",
      "Evitar vender fiado ou deixar a conta pendurada, mesmo com clientes de confiança.",
      "Preferir benefícios de fidelidade simples, como cartão de carimbos, a descontos para todos.",
      "Ao testar reajuste de preço, comunicar o valor do prato antes de subir."
    ],
    "leadSource": {
      "label": "Segundo a CNC e a Fecomércio MG (out/2026),",
      "url": "https://www.em.com.br/economia/2026/11/7535156-endividamento-das-familias-de-bh-segue-nas-alturas.html"
    },
    "fontes": [
      {
        "n": "Estado de Minas — endividamento das famílias de BH (Peic/Fecomércio MG)",
        "url": "https://www.em.com.br/economia/2026/11/7535156-endividamento-das-familias-de-bh-segue-nas-alturas.html",
        "d": "Out/2026: 85,8% endividadas, 63,4% com contas em atraso, 35,4% da renda comprometida."
      },
      {
        "n": "Consumidor Moderno — Peic nacional de outubro (CNC)",
        "url": "https://consumidormoderno.com.br/alivio-endividamento-base-piramide-cnc/",
        "d": "81,6% endividadas e 29,3% com contas em atraso no Brasil."
      }
    ],
    "img": [
      "Fecomércio MG"
    ]
  },
  {
    "id": "pib-consumo",
    "cat": "economia",
    "tags": [
      "economia",
      "consumo",
      "minas",
      "financeiro"
    ],
    "icon": "trend",
    "tint": "b",
    "src": "IBGE / Fundação João Pinheiro",
    "title": "O PIB cresce, mas as famílias consomem menos",
    "sub": "o PIB cresceu 0,5% no 2º trimestre de 2026 e 2% em relação ao mesmo período de 2025. O impulso veio do agro; os serviços cresceram só 0,2% no trimestre.",
    "viz": [
      {
        "type": "bars",
        "title": "Crescimento no 2º trimestre de 2026, ante o 2º trimestre de 2025",
        "items": [
          {
            "l": "Agropecuária",
            "v": 85,
            "txt": "+6,8%"
          },
          {
            "l": "PIB do Brasil",
            "v": 25,
            "txt": "+2,0%",
            "hl": true
          },
          {
            "l": "Serviços",
            "v": 18.8,
            "txt": "+1,5%",
            "gold": true
          },
          {
            "l": "Consumo das famílias",
            "v": 6.2,
            "txt": "+0,5%"
          }
        ]
      },
      {
        "type": "stats",
        "items": [
          {
            "n": "−0,4%",
            "l": "consumo das famílias no 2º trimestre, ante o 1º"
          },
          {
            "n": "+3,9%",
            "l": "PIB de Minas no 2º trimestre, ante o mesmo período de 2025"
          },
          {
            "n": "1%",
            "l": "crescimento do PIB esperado para 2027 (Focus)"
          }
        ]
      }
    ],
    "text": [
      "o consumo das famílias recuou 0,4% no 2º trimestre em relação ao 1º, enquanto o consumo do governo subiu.",
      "o PIB de Minas cresceu 3,9% no 2º trimestre, puxado pela agropecuária (+19,1%).",
      "o mercado espera crescimento de 1,70% em 2026 e de apenas 1% em 2027.",
      "o crescimento recente vem do campo, não do bolso das famílias. Para um restaurante de bairro, o que pesa é o consumo local, e ele está mais fraco. 2027 tende a ser um ano de economia lenta, o que reforça a meta de previsibilidade antes de expansão."
    ],
    "paragraphSources": [
      {
        "label": "De acordo com o IBGE,",
        "url": "https://tribunadosertao.com.br/geral/2026/09/01/971013-pib-cresce-05-no-2o-trimestre-ante-os-3-meses-anteriores-revela-ibge"
      },
      {
        "label": "Segundo a Fundação João Pinheiro (set/2026),",
        "url": "https://diariodocomercio.com.br/economia/pib-minas-gerais-cresce/"
      },
      {
        "label": "Pelo Boletim Focus (23/11/2026),",
        "url": "https://exame.com/economia/boletim-focus-mercado-eleva-projecao-para-o-ipca-a-515-dolar-sobe-para-r-555/"
      },
      {
        "label": "Na prática,"
      }
    ],
    "recs": [
      "Planejar 2027 com demanda estável, sem contar com aumento natural do movimento.",
      "Priorizar ações que dependem do próprio restaurante, como fidelização, avaliações e delivery."
    ],
    "leadSource": {
      "label": "Segundo o IBGE (set/2026),",
      "url": "https://agenciabrasil.ebc.com.br/economia/noticia/2026-09/pib-do-brasil-cresce-05-no-segundo-trimestre-mostra-ibge"
    },
    "fontes": [
      {
        "n": "Agência Brasil — PIB do 2º trimestre de 2026",
        "url": "https://agenciabrasil.ebc.com.br/economia/noticia/2026-09/pib-do-brasil-cresce-05-no-segundo-trimestre-mostra-ibge",
        "d": "+0,5% ante o 1º trimestre e +2% ante o 2º trimestre de 2025."
      },
      {
        "n": "Tribuna do Sertão — detalhamento do PIB (IBGE)",
        "url": "https://tribunadosertao.com.br/geral/2026/09/01/971013-pib-cresce-05-no-2o-trimestre-ante-os-3-meses-anteriores-revela-ibge",
        "d": "Agro +6,8%, serviços +1,5% (anual); consumo das famílias −0,4% no trimestre."
      },
      {
        "n": "Diário do Comércio — PIB de Minas Gerais (FJP)",
        "url": "https://diariodocomercio.com.br/economia/pib-minas-gerais-cresce/",
        "d": "+3,9% no 2º trimestre de 2026, com agropecuária +19,1%."
      },
      {
        "n": "Exame — Boletim Focus de 23/11/2026",
        "url": "https://exame.com/economia/boletim-focus-mercado-eleva-projecao-para-o-ipca-a-515-dolar-sobe-para-r-555/",
        "d": "PIB esperado: 1,70% (2026) e 1% (2027)."
      }
    ],
    "img": [
      "Fundação João Pinheiro"
    ]
  },
  {
    "id": "projecoes-focus",
    "cat": "economia",
    "tags": [
      "economia",
      "financeiro",
      "inflacao",
      "juros",
      "aluguel"
    ],
    "icon": "chart",
    "tint": "a",
    "src": "Banco Central — Boletim Focus",
    "title": "O que o mercado espera para a economia até 2029",
    "sub": "a inflação deve ficar acima da meta em 2026 e 2027, os juros devem seguir altos em 2027 e o crescimento deve ser modesto até o fim da década.",
    "viz": [
      {
        "type": "table",
        "title": "Projeções do mercado (mediana)",
        "head": [
          "",
          "2026",
          "2027",
          "2028",
          "2029"
        ],
        "rows": [
          [
            "IPCA (inflação)",
            "5,15%",
            "5,12%",
            "4,00%",
            "4,00%"
          ],
          [
            "Selic (fim do ano)",
            "13,75%",
            "13,00%",
            "11,00%",
            "10,50%"
          ],
          [
            "PIB (crescimento)",
            "1,70%",
            "1,00%",
            "1,71%",
            "2,00%"
          ],
          [
            "Dólar (fim do ano)",
            "R$ 5,55",
            "R$ 5,50",
            "R$ 5,50",
            "R$ 5,55"
          ],
          [
            "IGP-M (aluguéis)",
            "6,33%",
            "4,52%",
            "4,00%",
            "3,94%"
          ]
        ],
        "note": "Boletim Focus de 23/11/2026, com expectativas coletadas até 20/11. A meta de inflação é 3%, com tolerância até 4,5%."
      }
    ],
    "text": [
      "as projeções de inflação subiram e as de crescimento caíram. O IPCA esperado para 2027 passou de 5% para 5,12%, e o PIB, de 1,02% para 1%.",
      "o cenário para os próximos dois anos é de custos subindo perto de 5% ao ano, crédito caro e economia crescendo pouco. O IGP-M, índice que costuma reajustar aluguéis, deve fechar 2026 em 6,33%, acima da inflação oficial. Como o aluguel do ponto deve subir com o tempo, vale conferir no contrato qual índice será usado."
    ],
    "paragraphSources": [
      {
        "label": "Na comparação com a semana anterior,",
        "url": "https://exame.com/economia/boletim-focus-mercado-eleva-projecao-para-o-ipca-a-515-dolar-sobe-para-r-555/"
      },
      {
        "label": "Na prática,"
      }
    ],
    "recs": [
      "Revisar as premissas a cada trimestre: o Focus é atualizado toda semana."
    ],
    "leadSource": {
      "label": "Segundo o Boletim Focus do Banco Central (23/11/2026),",
      "url": "https://exame.com/economia/boletim-focus-mercado-eleva-projecao-para-o-ipca-a-515-dolar-sobe-para-r-555/"
    },
    "fontes": [
      {
        "n": "Exame — Boletim Focus de 23/11/2026",
        "url": "https://exame.com/economia/boletim-focus-mercado-eleva-projecao-para-o-ipca-a-515-dolar-sobe-para-r-555/",
        "d": "Projeções de IPCA, Selic, PIB, câmbio e IGP-M para 2026 a 2029."
      }
    ],
    "img": [
      "Banco Central"
    ]
  },
  {
    "id": "salario-minimo-2027",
    "cat": "politica",
    "tags": [
      "politica",
      "rh",
      "custos",
      "consumo",
      "financeiro"
    ],
    "icon": "pay",
    "tint": "b",
    "src": "Ministério da Fazenda — PLOA 2027",
    "title": "Salário mínimo deve subir 7,4% em 2027",
    "sub": "o piso nacional deve passar de R$ 1.621 para R$ 1.741 em janeiro de 2027, um aumento de R$ 120 por mês. O valor final sai em dezembro, depois da inflação de novembro.",
    "viz": [
      {
        "type": "bars",
        "title": "Salário mínimo nacional",
        "items": [
          {
            "l": "2026 (vigente)",
            "v": 90.1,
            "txt": "R$ 1.621",
            "gold": true
          },
          {
            "l": "2027 (previsto no Orçamento)",
            "v": 96.7,
            "txt": "R$ 1.741",
            "hl": true
          }
        ]
      },
      {
        "type": "stats",
        "items": [
          {
            "n": "+7,4%",
            "l": "reajuste previsto para 2027"
          },
          {
            "n": "R$ 120",
            "l": "a mais por mês para quem ganha o piso"
          },
          {
            "n": "2,3%",
            "l": "de ganho real previsto, acima da inflação"
          }
        ]
      }
    ],
    "text": [
      "o reajuste soma a inflação medida pelo INPC até novembro ao crescimento do PIB de dois anos antes. Como o PIB cresceu 2,3% em 2025, esse ganho entra no cálculo de 2027.",
      "o aumento mexe nos dois lados da conta. No custo, encarece a folha de quem ganha perto do piso, inclusive as contratações planejadas para fins de semana e delivery. Na receita, aumenta a renda de trabalhadores e aposentados que recebem o mínimo, parte do público que busca comida caseira a preço justo."
    ],
    "paragraphSources": [
      {
        "label": "De acordo com o Ministério da Fazenda,",
        "url": "https://exame.com/economia/governo-anuncia-salario-minimo-de-r-1-741-para-2027/"
      },
      {
        "label": "Na prática,"
      }
    ],
    "recs": [
      "Incluir o reajuste de 7,4% na projeção de folha de 2027, nas etapas de RH e Estudo Financeiro.",
      "Planejar o reajuste do cardápio para o início do ano, junto com a alta da folha.",
      "Acompanhar o decreto de dezembro, que fixa o valor definitivo."
    ],
    "leadSource": {
      "label": "Segundo o Ministério da Fazenda (ago/2026),",
      "url": "https://agenciabrasil.ebc.com.br/economia/noticia/2026-08/salario-minimo-devera-subir-para-r-1741-em-2027"
    },
    "fontes": [
      {
        "n": "Agência Brasil — salário mínimo deverá subir para R$ 1.741 em 2027",
        "url": "https://agenciabrasil.ebc.com.br/economia/noticia/2026-08/salario-minimo-devera-subir-para-r-1741-em-2027",
        "d": "Valor previsto no PLOA 2027; definitivo após o INPC de novembro."
      },
      {
        "n": "Exame — governo anuncia salário mínimo de R$ 1.741 para 2027",
        "url": "https://exame.com/economia/governo-anuncia-salario-minimo-de-r-1-741-para-2027/",
        "d": "Alta de R$ 120 (7,4%), ganho real de 2,3% e regra de cálculo (INPC + PIB de dois anos antes)."
      }
    ],
    "img": [
      "Ministério da Fazenda"
    ]
  },
  {
    "id": "fim-escala-6x1",
    "cat": "politica",
    "tags": [
      "politica",
      "rh",
      "custos",
      "operacao",
      "financeiro",
      "preco",
      "delivery"
    ],
    "icon": "law",
    "tint": "b",
    "src": "Congresso Nacional / Abrasel / STF",
    "title": "Fim da escala 6x1: o que muda para quem contrata",
    "sub": "a Emenda Constitucional 141/2026 estabelece a redução gradual da jornada para 40 horas semanais e dois descansos remunerados, sem diminuição salarial. A primeira etapa começa em 16 de dezembro de 2026.",
    "leadSource": {
      "label": "Segundo o Congresso Nacional,",
      "url": "https://www.camara.leg.br/noticias/1311742-congresso-promulga-o-fim-da-escala-6x1-e-aposentadoria-especial-para-agentes-de-saude"
    },
    "img": [
      "Congresso Nacional"
    ],
    "viz": [
      {
        "type": "table",
        "title": "Calendário de transição e impacto no salário-hora",
        "head": [
          "Período",
          "Jornada máxima",
          "Folgas",
          "Divisor"
        ],
        "rows": [
          [
            "Antes da transição",
            "44 h/sem.",
            "1 dia (mín.)",
            "220"
          ],
          [
            "16/12/2026",
            "42 h/sem.",
            "2 dias",
            "210"
          ],
          [
            "16/12/2027",
            "40 h/sem.",
            "2 dias",
            "200"
          ]
        ],
        "note": "Regra geral da EC 141/2026; calendário conforme a decisão do STF de 12/11/2026 e divisores do Decreto 13.173/2026."
      },
      {
        "type": "stats",
        "title": "Indicadores para planejar a operação",
        "items": [
          {
            "n": "94%",
            "l": "dos estabelecimentos pesquisados com empregados CLT usavam folga semanal única"
          },
          {
            "n": "+4,8%",
            "l": "na hora de quem passa do divisor 220 para 210"
          },
          {
            "n": "+10%",
            "l": "na hora de quem passa do divisor 220 para 200"
          },
          {
            "n": "Até 20%",
            "l": "de aumento projetado no custo com pessoal pelo levantamento setorial"
          }
        ],
        "note": "Abrasel e cálculos a salário mensal constante. O aumento da folha é estimativa setorial."
      }
    ],
    "text": [
      "Até 2026, a lei permitia jornadas de até 44 horas semanais, e a escala 6x1 (seis dias de trabalho para um de descanso) é a regra no setor de alimentação. <a class=\"source-inline\" href=\"https://cacoal.abrasel.com.br/noticias/noticias/fim-da-escala-6x1-vai-tirar-5-9-milhoes-de-horas-semanais-de-trabalho-de-bares-e-restaurantes/\" target=\"_blank\" rel=\"noopener noreferrer\">Segundo a Abrasel</a>, 94% dos bares e restaurantes com empregados registrados usam folga semanal única.",
      "Em 16/10/2026, o Congresso promulgou a <a class=\"source-inline\" href=\"https://legis.senado.leg.br/norma/44184944/publicacao/44189027\" target=\"_blank\" rel=\"noopener noreferrer\">Emenda Constitucional 141</a>, aprovada no Senado por 75 votos a 1. Ela acaba com a escala 6x1, garante duas folgas remuneradas por semana e reduz a jornada máxima de 44 para 40 horas. O limite de 8 horas por dia continua, e o salário não pode ser reduzido.",
      "A transição tem duas etapas:",
      "Com menos horas pelo mesmo salário, cada hora fica mais cara. O <a class=\"source-inline\" href=\"https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/d13173.htm\" target=\"_blank\" rel=\"noopener noreferrer\">Decreto 13.173</a> mudou o cálculo do salário-hora de 220 para 200 horas, o que deixa a hora normal e a hora extra cerca de 10% mais caras (estimativa da equipe: 220 ÷ 200 = 1,10).",
      "O tema ainda está no <a class=\"source-inline\" href=\"https://noticias.stf.jus.br/postsnoticias/stf-mantem-regra-de-transicao-para-implementacao-da-jornada-5x2/\" target=\"_blank\" rel=\"noopener noreferrer\">STF</a>. Confederações empresariais pediram o adiamento, mas em 12/11 o ministro Flávio Dino manteve a data de 16/12. Ele autorizou ajustes na transição: jornadas de até 8h24 em cinco dias sem hora extra, 90 dias para renegociar acordos e folgas negociáveis em acordo coletivo. O julgamento final no plenário ainda não tem data, e até lá o calendário continua valendo.",
      "O restaurante funciona de segunda a sexta, só no almoço, com uma atendente registrada, um formato que já se aproxima da escala 5x2. O ponto a verificar agora é a carga horária semanal dela. Até 42 horas, nada muda em dezembro. Acima disso (por exemplo, 9 horas por dia somam 45 horas), a escala precisa ser ajustada até 16/12. Esse dado precisa ser confirmado com o Pedro.",
      "O impacto real aparece nos planos de crescimento: abrir aos sábados ou domingos e criar o delivery de massas, inclusive à noite. Com duas folgas obrigatórias, a mesma funcionária não pode cobrir esses turnos depois dos cinco dias de trabalho, e a hora extra ficou mais cara. Cada nova frente vai exigir contratação ou uma escala de revezamento.",
      "<a class=\"source-inline\" href=\"https://go.abrasel.com.br/noticias/noticias/abrasel-lanca-guia-para-orientar-empresas-sobre-o-fim-da-escala-6x1261015061235/\" target=\"_blank\" rel=\"noopener noreferrer\">A Abrasel</a> estima que, para quem funciona seis dias por semana, o gasto com pessoal pode subir até 20%, e projeta alta de mais de 10% nos cardápios do setor. São estimativas da entidade, ainda não medidas na prática, mas mostram que a decisão de expandir precisa considerar o custo da equipe, e não só a demanda. Esse ponto liga a análise à etapa de Viabilidade de RH.",
      "Janeiro de 2027 concentra três mudanças de custo:",
      "Tudo isso chega a um restaurante que mantém os preços do ponto antigo e que precisou de aportes da proprietária nos primeiros meses no espaço novo. Sem ajustes, janeiro tende a exigir dinheiro do próprio bolso de novo.",
      "As três frentes de ação são:",
      "O próximo passo é levantar com o Pedro, ainda em dezembro, a jornada e o salário da atendente e os preços atuais dos insumos."
    ],
    "paragraphSources": [
      {
        "label": ""
      },
      {
        "label": ""
      },
      {
        "label": ""
      },
      {
        "label": ""
      },
      {
        "label": ""
      },
      {
        "label": ""
      },
      {
        "label": ""
      },
      {
        "label": ""
      },
      {
        "label": ""
      },
      {
        "label": ""
      },
      {
        "label": ""
      },
      {
        "label": ""
      }
    ],
    "sectionHeadings": {
      "0": "1. O fim da escala 6x1 já é lei",
      "5": "2. Hoje o restaurante é pouco afetado, mas a expansão vai exigir contratação",
      "8": "3. Ajustar preços, escala e caixa antes da virada do ano"
    },
    "recs": [],
    "fontes": [
      {
        "n": "Congresso Nacional — Emenda Constitucional 141/2026",
        "url": "https://legis.senado.leg.br/norma/44184944/publicacao/44189027",
        "d": "Texto oficial, promulgado em 16/10/2026."
      },
      {
        "n": "Agência Senado — dois dias de descanso semanal",
        "url": "https://www12.senado.leg.br/noticias/materias/2026/11/13/senado-aprova-fim-da-6x1-e-garante-dois-dias-de-descanso-semanal",
        "d": "Aprovação, votação e promulgação."
      },
      {
        "n": "Câmara dos Deputados — promulgação",
        "url": "https://www.camara.leg.br/noticias/1311742-congresso-promulga-o-fim-da-escala-6x1-e-aposentadoria-especial-para-agentes-de-saude",
        "d": "Regras constitucionais e redução da jornada."
      },
      {
        "n": "Presidência da República — Decreto 13.173/2026",
        "url": "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/d13173.htm",
        "d": "Divisores 210 e 200 para o salário-hora."
      },
      {
        "n": "Supremo Tribunal Federal — decisão de 12/11/2026",
        "url": "https://noticias.stf.jus.br/postsnoticias/stf-mantem-regra-de-transicao-para-implementacao-da-jornada-5x2/",
        "d": "Parâmetros da transição e negociação coletiva."
      },
      {
        "n": "Congresso em Foco — julgamento presencial",
        "url": "https://www.congressoemfoco.com.br/noticia/131647/flavio-dino-leva-discussao-sobre-fim-da-escala-6x1-ao-plenario-do-stft",
        "d": "Encaminhamento das ações ao plenário em novembro."
      },
      {
        "n": "Revista Terra de Santa Cruz — situação em 30/11/2026",
        "url": "https://revistasantacruz.com/familia/stf-ainda-nao-tem-data-para-retomar-julgamento-do-fim-da-6x1/",
        "d": "Calendário mantido e julgamento sem data anunciada."
      },
      {
        "n": "Abrasel — levantamento nacional",
        "url": "https://cacoal.abrasel.com.br/noticias/noticias/fim-da-escala-6x1-vai-tirar-5-9-milhoes-de-horas-semanais-de-trabalho-de-bares-e-restaurantes/",
        "d": "Pesquisa de fevereiro de 2026 com 1.838 empresários."
      },
      {
        "n": "Abrasel — guia sobre a escala 6x1",
        "url": "https://go.abrasel.com.br/noticias/noticias/abrasel-lanca-guia-para-orientar-empresas-sobre-o-fim-da-escala-6x1261015061235/",
        "d": "Projeção de custo com pessoal."
      },
      {
        "n": "Abrasel — impacto sobre preços",
        "url": "https://cacoal.abrasel.com.br/noticias/noticias/abrasel-critica-decreto-da-6x1-e-alerta-para-alta-de-precos-em-bares-e-restaurantes/",
        "d": "Estimativa de reajustes superiores a 10%."
      },
      {
        "n": "Agência Senado — PLOA 2027",
        "url": "https://www12.senado.leg.br/noticias/materias/2026/09/08/consultorias-de-senado-e-camara-lancam-informativo-sobre-proposta-orcamentaria",
        "d": "Previsão de salário mínimo e reajuste."
      },
      {
        "n": "Receita Federal — Simples Nacional 2027",
        "url": "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/setembro/simples-nacional-2027-entenda-os-novos-prazos-e-faca-sua-escolha-com-consciencia-e-tranquilidade",
        "d": "Adequação à reforma tributária."
      }
    ],
    "paragraphLists": {
      "2": [
        "<strong>16/12/2026:</strong> jornada máxima de 42 horas e duas folgas semanais, uma preferencialmente no domingo.",
        "<strong>16/12/2027:</strong> jornada máxima de 40 horas."
      ],
      "8": [
        "o novo salário mínimo, previsto em R$ 1.741 (alta de 7,4%);",
        "a primeira etapa da reforma tributária, com novos campos de CBS e IBS na nota fiscal;",
        "a nova jornada de trabalho, em vigor desde 16/12."
      ],
      "10": [
        "<strong>Cardápio:</strong> calcular o reajuste já considerando a folha de 2027, na etapa de Preço.",
        "<strong>Escala e RH:</strong> ajustar a jornada da atendente até 16/12, se necessário, e planejar a contratação antes de abrir no fim de semana ou criar o delivery.",
        "<strong>Notas e insumos:</strong> atualizar o emissor de notas com o contador e registrar os preços atuais dos principais insumos para comparar em 2027."
      ]
    },
    "sourcesSummary": "Câmara dos Deputados e Agência Senado (promulgação da EC 141, 16/10/2026); Campo Grande News, Conjur e TVT News (decisão de Flávio Dino e andamento no STF, novembro de 2026); Perfil News e Mix Vale (Decreto 13.173); Abrasel (impacto no setor); Exame e Metrópoles (salário mínimo de 2027); reunião de kick-off (operação do restaurante)."
  }
];

const SOON = [];
