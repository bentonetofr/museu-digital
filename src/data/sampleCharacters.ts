import type { Character } from "@/types";

export const SAMPLE_CHARACTERS: Character[] = [
  {
    id: "kaelen-001",
    slug: "kaelen-veyr",
    createdAt: "2024-01-15T00:00:00Z",
    updatedAt: "2024-06-10T00:00:00Z",
    name: "Kaelen Veyr",
    title: "O Último Guardião das Cinzas",
    archetype: "Antigo Protetor",
    universe: "Alhterium — A Era do Véu Partido",
    characterClass: "Paladino das Sombras",
    race: "Meio-elfo Cinzento",
    age: "312 anos",
    status: "Vivo",
    imageUrl: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&q=80",
    accentColor: "#c9a96e",
    tagline: "Não sou o herói que sobreviveu. Sou o erro que o mundo não corrigiu.",
    summary:
      "Outrora o mais jovem dos Guardiões do Véu, Kaelen assistiu à queda de sua Ordem inteira durante o Colapso de Midfold. Sobreviveu não por ser o mais forte, mas por ter falhado em morrer. Desde então, caminha entre os mortais como uma memória ambulante de um mundo que não existe mais.",
    history: `A Ordem dos Guardiões do Véu foi fundada há mais de mil anos para vigiar as rachaduras entre o plano material e o Além-Sombra. Kaelen Veyr nasceu fora da Ordem, filho de um elfo errante e uma humana de vilarejo, e foi recrutado ainda jovem quando seus poderes de percepção etérea se manifestaram de forma incontrolável.

Por dois séculos, Kaelen serviu fielmente. Era reconhecido por sua capacidade única de sentir a dor alheia — não metaforicamente, mas de forma física e literal. Cada ferimento de um companheiro ecoava em seu corpo. Cada morte de um inocente deixava marcas que não cicatrizavam normalmente.

O Colapso de Midfold aconteceu numa noite sem lua. Uma entidade conhecida apenas como O Sem-Nome atravessou seis Véus simultaneamente. Kaelen estava em missão solitária a três dias de distância. Sentiu cada um dos trinta e dois Guardiões morrer. Um por um. Passou três dias em coma enquanto seus companheiros eram consumidos.

Quando acordou, a Ordem não existia mais. A região de Midfold era uma cicatriz no mapa. E Kaelen carregava no peito uma marca que queima sempre que um Véu se aproxima de romper — o único sistema de alerta que restou.

Desde então, ele vaga. Não por escolha, mas porque parar significa sentir o peso de trezentos anos de luto concentrado num único lugar. Movimento é anestesia.`,
    personality:
      "Kaelen fala pouco e observa muito. Possui um senso de humor seco e amargo que aparece nos momentos errados. É incapaz de assistir sofrimento sem agir, mesmo quando seria mais sábio não fazê-lo. Desconfia de quem sorri fácil demais. Tem dificuldade genuína com gratidão — receber cuidado o desconforta mais do que receber violência.",
    objective:
      "Encontrar e fechar o Véu Primordial antes que O Sem-Nome complete sua travessia para o plano material. Sabe que provavelmente não sobreviverá ao processo.",
    fears: [
      "Sentir outra morte em massa e ser, novamente, o único que continua",
      "Descobrir que O Sem-Nome era algo que ele poderia ter parado séculos atrás",
      "Criar vínculos que serão forçado a ver morrer",
    ],
    weaknesses: [
      "A empatia física o debilita em campos de batalha com muitas baixas",
      "Não consegue ferir quem demonstra medo genuíno",
      "A marca no peito causa agonia crescente conforme os Véus enfraquecem",
    ],
    tags: ["paladino", "guardião", "sombra", "véu", "Midfold", "antigo"],
    powers: [
      {
        id: "p1",
        name: "Percepção Etérea",
        description:
          "Sente presenças além do plano material num raio de 300 metros. Em Véus próximos, o alcance dobra — mas a dor também.",
        level: 5,
      },
      {
        id: "p2",
        name: "Empatia Física",
        description:
          "Sente fisicamente as feridas de quem está a até 30 metros. Pode, voluntariamente, absorver parte do dano de um aliado para si.",
        level: 4,
      },
      {
        id: "p3",
        name: "Selo do Véu",
        description:
          "Pode temporariamente selar uma rachadura etérea pequena. O processo leva minutos e o deixa exausto por horas.",
        level: 3,
      },
      {
        id: "p4",
        name: "Memória de Cinzas",
        description:
          "Tocando objetos ou locais, acessa ecos do passado — memórias de quem esteve ali. Não controla o que vê.",
        level: 3,
      },
    ],
    inventory: [
      {
        id: "i1",
        name: "Lâmina de Eco",
        description:
          "Uma espada longa que absorve magia etérea. Brilha faintly quando Véus se aproximam. Pertencia ao Mestre Gardor.",
        rarity: "lendário",
        isKeyItem: true,
      },
      {
        id: "i2",
        name: "Manto dos Guardiões",
        description:
          "Tudo que resta do uniforme da Ordem. Rasgado, remendado, mas ainda carrega o encantamento de proteção etérea.",
        rarity: "épico",
        isKeyItem: true,
      },
      {
        id: "i3",
        name: "Diário Cifrado de Gardor",
        description:
          "Escrito em código da Ordem. Kaelen o leu trezentas vezes. Ainda há páginas que não consegue decifrar.",
        rarity: "raro",
        isKeyItem: true,
      },
      {
        id: "i4",
        name: "Frascos de Éter Condensado",
        description: "Usados para estabilizar Véus instáveis. Tem apenas três restantes.",
        rarity: "incomum",
      },
    ],
    allies: ["Lyra Nocthar", "A Orácula Sem Nome de Brenveld"],
    enemies: ["O Sem-Nome", "A Seita do Véu Aberto"],
    relations: [
      {
        id: "r1",
        characterName: "Lyra Nocthar",
        characterSlug: "lyra-nocthar",
        type: "aliado",
        intensity: 4,
        description:
          "Encontrou-a ainda jovem, perseguida por caçadores. Salvou-a sem saber que ela carregava um fragmento do Véu dentro de si. Agora a protege e a teme em igual medida.",
      },
      {
        id: "r2",
        characterName: "Dorian Ashborn",
        characterSlug: "dorian-ashborn",
        type: "rival",
        intensity: 3,
        description:
          "Um antigo aliado que escolheu um caminho diferente após o Colapso. Kaelen não o odeia. Mas não o perdoa.",
      },
      {
        id: "r3",
        characterName: "O Sem-Nome",
        type: "inimigo",
        intensity: 5,
        description:
          "A entidade que destruiu a Ordem. Kaelen sente sua presença como um vento gelado no peito. Não o compreende. Precisa pará-lo.",
      },
      {
        id: "r4",
        characterName: "Mestre Gardor (in memoriam)",
        type: "mentor",
        intensity: 5,
        description:
          "O homem que o treinou. Morreu no Colapso. Kaelen ainda conversa com ele em sonhos — não sabe se são memórias ou algo mais.",
      },
    ],
    gallery: [
      {
        id: "g1",
        url: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1200&q=80",
        title: "Retrato Oficial",
        description: "Como os artistas o retratavam antes do Colapso.",
      },
      {
        id: "g2",
        url: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200&q=80",
        title: "A Marca no Peito",
        description: "Esboço feito por um curandeiro curioso. Kaelen não sabe que existe.",
      },
      {
        id: "g3",
        url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80",
        title: "Midfold em Ruínas",
        description: "Tudo que restou depois do Colapso.",
      },
    ],
    timeline: [
      {
        id: "t1",
        era: "Ano 0 — Era do Véu Estável",
        title: "Nascimento em Brenveld",
        description:
          "Nasce numa aldeia pequena. Desde criança, chora quando estranhos se machucam por perto. Sua mãe pensa que é sensibilidade comum.",
        type: "nascimento",
        order: 1,
      },
      {
        id: "t2",
        era: "Ano 14 — Era do Véu Estável",
        title: "Recrutamento pela Ordem",
        description:
          "O Mestre Gardor visita Brenveld investigando anomalias etéreas. Descobre que a fonte é Kaelen. Leva-o para treinamento.",
        type: "transformação",
        order: 2,
      },
      {
        id: "t3",
        era: "Ano 67 — Era do Véu Estável",
        title: "Primeira Selagem Bem-Sucedida",
        description:
          "Kalen sela sozinho seu primeiro Véu. Leva três dias acamado depois. Gardor diz que foi impressionante. Kaelen não acredita.",
        type: "conquista",
        order: 3,
      },
      {
        id: "t4",
        era: "Ano 289 — Era das Primeiras Rachaduras",
        title: "O Colapso de Midfold",
        description:
          "Em missão solitária, Kaelen sente trinta e dois Guardiões morrerem em sequência. Passa três dias inconsciente. Acorda como único sobrevivente da Ordem.",
        type: "trauma",
        order: 4,
      },
      {
        id: "t5",
        era: "Ano 290 — Era do Silêncio",
        title: "O Exílio Voluntário",
        description:
          "Recusa qualquer tentativa de reconstruir a Ordem. Começa a vagar pelos reinos. Não tem destino. Não quer ter.",
        type: "perda",
        order: 5,
      },
      {
        id: "t6",
        era: "Ano 312 — Era do Retorno",
        title: "Encontra Lyra Nocthar",
        description:
          "Salva uma jovem de caçadores. Descobre que ela carrega algo impossível dentro de si. Pela primeira vez em décadas, tem um motivo para ficar num lugar.",
        type: "outro",
        order: 6,
      },
    ],
    quotes: [
      {
        id: "q1",
        text: "Não sou o herói que sobreviveu. Sou o erro que o mundo não corrigiu.",
        context: "Ao ser chamado de herói pela primeira vez após o Colapso",
      },
      {
        id: "q2",
        text: "Trezentos anos me ensinaram uma coisa: o que você escolhe não sentir volta mais forte.",
        context: "Conversando com Lyra sobre controle emocional",
      },
      {
        id: "q3",
        text: "Gardor dizia que a dor de um Guardião é sagrada. Eu acho que ele diria qualquer coisa para me fazer parar de reclamar.",
        context: "Após um ritual de selagem particularmente doloroso",
      },
    ],
    soundtrackUrl: "https://www.youtube.com/watch?v=example",
    authorNotes:
      "Kaelen surgiu da pergunta: como é carregar a empatia como um poder e não como uma virtude? Ele não escolhe sentir a dor dos outros — está condenado a isso. O heroísmo dele não vem da coragem, mas da incapacidade de ignorar.",
    importanceLevel: 5,
  },

  // ─── Lyra Nocthar ────────────────────────────────────────────────────────
  {
    id: "lyra-002",
    slug: "lyra-nocthar",
    createdAt: "2024-02-01T00:00:00Z",
    updatedAt: "2024-06-12T00:00:00Z",
    name: "Lyra Nocthar",
    title: "A Portadora do Fragmento",
    archetype: "Recipiente Involuntário",
    universe: "Alhterium — A Era do Véu Partido",
    characterClass: "Feiticeira do Caos",
    race: "Humana (alterada pelo Fragmento)",
    age: "23 anos",
    status: "Vivo",
    imageUrl: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&q=80",
    accentColor: "#6b4fa0",
    tagline: "Não escolhi carregar isso. Mas escolho o que fazer com ele.",
    summary:
      "Lyra nasceu comum. Numa noite que não consegue lembrar completamente, um fragmento do Véu Primordial se fundiu com ela enquanto dormia. Agora a magia caótica pulsa por seu sangue, manifestando-se de formas que ela não controla e não compreende. Kaelen a encontrou sendo caçada. Agora são aliados — ela o desafia, ele a ancora.",
    history: `Lyra cresceu em Esterfall, uma cidade portuária onde magia era prática, não mística. Seu pai era ferreiro, sua mãe contabilista. O mais próximo de extraordinário que havia em sua vida era sua memória excepcional para números e padrões.

Aos vinte anos, acordou com as mãos em chamas violetas. Não queimavam — mas tudo que tocava ardia. A casa dos pais sobreviveu. A memória da expressão do pai ao vê-la não sobreviverá.

Fugiu antes que pudessem chamá-la de monstro. Passou três anos aprendendo que sua magia não seguia regras conhecidas porque não era magia — era o Fragmento do Véu, um pedaço de outro plano que escolhera ela como recipiente por razões que ninguém ainda explicou satisfatoriamente.

Os caçadores da Seita do Véu Aberto a encontraram em Grenfall. Queriam o Fragmento. Não se importavam que ele não podia ser removido sem matar o hospedeiro.

Kaelen os interrompeu. Não por heroísmo — ele sentiu a dor dela a duzentos metros de distância e agiu por instinto.

Desde então, viajam juntos. Lyra desafia cada decisão de Kaelen. Kaelen suporta cada um dos surtos imprevisíveis de Lyra. Ela suspeita que, no fundo, ele a protege porque a culpa por não ter salvo sua Ordem precisa de algum lugar para ir. Ele nunca confirmou nem negou.`,
    personality:
      "Curiosa com intensidade perturbadora — especialmente sobre coisas que deveriam assustá-la. Tende ao sarcasmo quando está nervosa (o que é sempre). Coleciona informações sobre tudo que encontra; sua memória para padrões é excepcional. Tem dificuldade com silêncio e preenche com perguntas. No fundo, aterroriza-a a ideia de que o Fragmento vai eventualmente consumi-la completamente.",
    objective:
      "Entender o que o Fragmento quer com ela antes que ele decida por conta própria. Preferencialmente sem morrer no processo.",
    fears: [
      "Perder a si mesma para o Fragmento",
      "Machucar Kaelen num surto descontrolado",
      "Descobrir que o Fragmento a escolheu por alguma qualidade que ela preferia não ter",
    ],
    weaknesses: [
      "Magia instável — surtos em momentos de emoção intensa",
      "O Fragmento atrai entidades do Além-Sombra",
      "Não consegue mentir convincentemente para pessoas que admira",
    ],
    tags: ["fragmento", "caos", "véu", "feiticeira", "portadora", "Alhterium"],
    powers: [
      {
        id: "p1",
        name: "Chamas do Véu",
        description:
          "Fogo violeta que queima matéria etérea e física simultaneamente. Intensidade proporcional ao estado emocional. Não é totalmente controlável.",
        level: 4,
      },
      {
        id: "p2",
        name: "Leitura de Padrões",
        description:
          "Vê estruturas subjacentes em magia, texto, arquitetura e comportamento humano. Frequentemente não entende o que está vendo até muito depois.",
        level: 4,
      },
      {
        id: "p3",
        name: "Eco do Fragmento",
        description:
          "Em momentos de extremo perigo, o Fragmento age de forma autônoma para protegê-la. O que exatamente faz é imprevisível.",
        level: 5,
      },
      {
        id: "p4",
        name: "Toque do Caos",
        description:
          "Pode desfazer encantamentos e wards tocando-os. Às vezes também desfaz coisas que não deveria. Está aprendendo a controlar.",
        level: 3,
      },
    ],
    inventory: [
      {
        id: "i1",
        name: "Diário de Padrões",
        description:
          "Cobre denso de registros de padrões que observou. Escritos em seu próprio código abreviado. Nem ela lembra o que significam todos.",
        rarity: "raro",
        isKeyItem: true,
      },
      {
        id: "i2",
        name: "Luvas de Contenção",
        description:
          "Feitas por um ferreiro-mago de Grenfall. Reduzem os surtos espontâneos mas limitam o controle intencional. Dilema permanente.",
        rarity: "épico",
        isKeyItem: true,
      },
      {
        id: "i3",
        name: "Bússola Etérea Quebrada",
        description:
          "Aponta para o Fragmento dentro dela. Sempre. Comprou por piada. Não acha mais graça.",
        rarity: "incomum",
      },
    ],
    allies: ["Kaelen Veyr"],
    enemies: ["A Seita do Véu Aberto"],
    relations: [
      {
        id: "r1",
        characterName: "Kaelen Veyr",
        characterSlug: "kaelen-veyr",
        type: "aliado",
        intensity: 4,
        description:
          "Protege-a. Ela desconfia das razões. Ele é terrivelmente honesto sobre quase tudo exceto sobre por que ficou. Ela aprecia isso de um jeito que nunca verbalizou.",
      },
      {
        id: "r2",
        characterName: "Dorian Ashborn",
        characterSlug: "dorian-ashborn",
        type: "desconhecido",
        intensity: 2,
        description:
          "Conheceu-o brevemente. Algo nele a inquieta. Não consegue decidir se é ameaça ou apenas alguém também carregando coisas demais.",
      },
    ],
    gallery: [
      {
        id: "g1",
        url: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=1200&q=80",
        title: "Retrato em Grenfall",
        description: "Desenhado por um artista de rua dois dias antes dos caçadores chegarem.",
      },
      {
        id: "g2",
        url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&q=80",
        title: "O Primeiro Surto",
        description: "Reconstrução baseada em relatos de testemunhas. Ela não gosta de olhar.",
      },
    ],
    timeline: [
      {
        id: "t1",
        era: "Ano 0",
        title: "Nascida em Esterfall",
        description: "Família comum. Nenhum sinal de magia. Uma vida destinada ao ordinário.",
        type: "nascimento",
        order: 1,
      },
      {
        id: "t2",
        era: "Ano 20",
        title: "A Noite do Fragmento",
        description:
          "Acorda com as mãos em chamas violetas. Não sabe como. Não sabe por quê. Nunca vai saber completamente.",
        type: "transformação",
        order: 2,
      },
      {
        id: "t3",
        era: "Ano 20 — dias depois",
        title: "A Fuga de Esterfall",
        description:
          "Antes que pudesse ser chamada de monstro. Ou pior: antes de machucar alguém que amava.",
        type: "perda",
        order: 3,
      },
      {
        id: "t4",
        era: "Ano 23",
        title: "Os Caçadores em Grenfall",
        description:
          "A Seita do Véu Aberto a encontra. Quer o Fragmento. Kaelen a salva antes que ela precisasse descobrir o que teria feito sozinha.",
        type: "trauma",
        order: 4,
      },
      {
        id: "t5",
        era: "Ano 23 — presente",
        title: "Viagem com Kaelen",
        description:
          "Pela primeira vez em três anos, não está fugindo. Está indo em direção a algo. Ainda não sabe se é melhor.",
        type: "outro",
        order: 5,
      },
    ],
    quotes: [
      {
        id: "q1",
        text: "Não escolhi carregar isso. Mas escolho o que fazer com ele.",
        context: "Ao ser chamada de arma por um membro da Seita",
      },
      {
        id: "q2",
        text: "Você sente a dor de todo mundo. Eu incendio tudo quando fico com raiva. Somos literalmente o par mais funcional que existe.",
        context: "Tentando convencer Kaelen de que faz sentido ficarem juntos",
      },
      {
        id: "q3",
        text: "O Fragmento não me fala. Só... age. Como se soubesse mais sobre o que preciso do que eu.",
        context: "Num momento raro de vulnerabilidade",
      },
    ],
    authorNotes:
      "Lyra surgiu como contrapeso a Kaelen. Ele carrega séculos de peso. Ela carrega potencial que assusta. A dinâmica entre os dois é sobre âncoras — ele a ancora no presente; ela o força a se importar com o futuro.",
    importanceLevel: 5,
  },

  // ─── Dorian Ashborn ──────────────────────────────────────────────────────
  {
    id: "dorian-003",
    slug: "dorian-ashborn",
    createdAt: "2024-03-10T00:00:00Z",
    updatedAt: "2024-06-08T00:00:00Z",
    name: "Dorian Ashborn",
    title: "O Arquiteto da Necessidade",
    archetype: "O Pragmatista Sombrio",
    universe: "Alhterium — A Era do Véu Partido",
    characterClass: "Estrategista / Mago da Ligação",
    race: "Humano",
    age: "51 anos",
    status: "Vivo",
    imageUrl: "https://images.unsplash.com/photo-1500048993953-d23a436266cf?w=800&q=80",
    accentColor: "#9b1a2a",
    tagline: "O bem maior quase sempre exige fazer o mal menor. Aprendi a parar de me desculpar por isso.",
    summary:
      "Dorian foi aliado de Kaelen na Ordem dos Guardiões do Véu. Após o Colapso de Midfold, chegou a conclusões radicalmente diferentes sobre como proteger o mundo. Agora lidera uma organização que usa métodos que Kaelen não consegue aceitar — e resultados que não consegue ignorar.",
    history: `Dorian Ashborn não nasceu com poderes. Entrou para os Guardiões pela competência pura — estratégia militar, linguística aplicada, e uma capacidade de ver padrões em sistemas caóticos que os magatos levavam décadas para desenvolver.

Por vinte anos, foi o planejador das operações mais complexas da Ordem. Enquanto Kaelen selava Véus, Dorian coordenava quem estaria onde, quando, e com quê. Eram complementares. Eram amigos.

O Colapso de Midfold mudou isso.

Dorian não estava em missão quando aconteceu. Estava em Greyvast, fazendo acordos diplomáticos que nunca seriam usados. Sobreviveu por completo acidente de localização geográfica.

Mas onde Kaelen concluiu que nada podia ser feito sem a Ordem, Dorian concluiu que a Ordem tinha sido o problema. Muito sagrada. Muito restrita. Regras que existiam por tradição, não por eficácia.

Fundou a Companhia da Corrente — uma organização que usa qualquer método necessário para conter ameaças etéreas. Faz acordos com entidades que os Guardiões nunca tocariam. Emprega pessoas que seriam rejeitadas por código moral. Tem resultados.

Acredita genuinamente que está fazendo o que Kaelen é incapaz de fazer: o trabalho real.

Kaelen acha que ele se perdeu. Dorian acha que Kaelen nunca encontrou o que precisava perder.`,
    personality:
      "Preciso e educado até quando está sendo cruel. Raro demonstrar emoção não calculada. Tem sentido de humor intelectual que poucos percebem como tal. É capaz de cuidado genuíno — age com frequência por pessoas específicas mesmo quando nega agir por princípios. O maior paradoxo de Dorian é que ele é movido por afeto enquanto justifica tudo com lógica.",
    objective:
      "Construir uma infraestrutura de contenção etérea que sobreviva sem depender de indivíduos excepcionais. O sistema tem que funcionar mesmo sem Kaelens ou Lyras.",
    fears: [
      "Que seus métodos criem algo pior do que o que está combatendo",
      "Que Kaelen esteja certo sobre ele",
      "Morrer antes de o sistema estar completo o suficiente para continuar sem ele",
    ],
    weaknesses: [
      "Subestima o fator humano nos sistemas que cria",
      "Acredita sinceramente que pode controlar o que usa — incluindo entidades do Além-Sombra",
      "A frieza calculada desmorona em situações que envolvem as pessoas pelas quais ainda se importa",
    ],
    tags: ["estrategista", "mago", "pragmatista", "ambíguo", "Companhia", "Alhterium"],
    powers: [
      {
        id: "p1",
        name: "Visão de Nexo",
        description:
          "Percebe conexões causais em sistemas complexos. Vê probabilidades como sobreposições visuais. Não é infalível — mas raramente está muito errado.",
        level: 5,
      },
      {
        id: "p2",
        name: "Ligação Forçada",
        description:
          "Pode criar vínculos mágicos entre entidades. Usado para 'contratar' criaturas etéreas. Eticamente problemático. Estrategicamente eficaz.",
        level: 4,
      },
      {
        id: "p3",
        name: "Memória Arquitetônica",
        description:
          "Lembra com precisão perfeita qualquer coisa que tenha lido, ouvido ou visto. Processa e recupera como um arquivo organizado.",
        level: 4,
      },
      {
        id: "p4",
        name: "Supressão de Aura",
        description:
          "Pode ocultar sua presença mágica completamente. Torna-se invisível para percepção etérea — incluindo a de Kaelen.",
        level: 3,
      },
    ],
    inventory: [
      {
        id: "i1",
        name: "Livro da Corrente",
        description:
          "Registros de todos os acordos da Companhia. Encriptado com magia de ligação. Morre com ele caso seja roubado.",
        rarity: "lendário",
        isKeyItem: true,
      },
      {
        id: "i2",
        name: "Anéis de Ligação (x7)",
        description:
          "Cada um vinculado a uma entidade diferente sob contrato. Ele sabe exactamente o custo de cada vínculo.",
        rarity: "épico",
        isKeyItem: true,
      },
      {
        id: "i3",
        name: "Relatórios Cifrados da Companhia",
        description:
          "Cópias de todas as operações ativas. Leva consigo por segurança e por obsessão de controle.",
        rarity: "raro",
      },
      {
        id: "i4",
        name: "Carta de Kaelen — Nunca Enviada",
        description:
          "Escrita no décimo aniversário do Colapso. Uma tentativa de explicação. Decidiu que Kaelen não precisava ler. Guardou assim mesmo.",
        rarity: "comum",
        isKeyItem: true,
      },
    ],
    allies: ["A Companhia da Corrente", "Agentes em seis reinos"],
    enemies: ["A Seita do Véu Aberto (por interesse conflitante, não moralidade)"],
    relations: [
      {
        id: "r1",
        characterName: "Kaelen Veyr",
        characterSlug: "kaelen-veyr",
        type: "rival",
        intensity: 5,
        description:
          "Foram amigos. Talvez ainda sejam, numa definição que nenhum dos dois aceita verbalmente. Discordam de tudo exceto de que O Sem-Nome precisa ser parado.",
      },
      {
        id: "r2",
        characterName: "Lyra Nocthar",
        characterSlug: "lyra-nocthar",
        type: "desconhecido",
        intensity: 3,
        description:
          "O Fragmento dentro dela é de interesse estratégico considerável. Ele ainda está decidindo o que fazer com essa informação.",
      },
      {
        id: "r3",
        characterName: "Vashen, Entidade da Corrente",
        type: "dívida",
        intensity: 4,
        description:
          "A entidade mais poderosa sob contrato com a Companhia. Os termos da ligação são desconfortáveis. Dorian não discute detalhes.",
      },
    ],
    gallery: [
      {
        id: "g1",
        url: "https://images.unsplash.com/photo-1500048993953-d23a436266cf?w=1200&q=80",
        title: "Retrato Oficial da Companhia",
        description: "Encomendado por ele mesmo. É o único retrato onde sorri.",
      },
      {
        id: "g2",
        url: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=1200&q=80",
        title: "Em Greyvast, Antes do Colapso",
        description: "Recuperado de arquivos. Ele tem 28 anos aqui.",
      },
    ],
    timeline: [
      {
        id: "t1",
        era: "Ano 0",
        title: "Nascido em Greyvast",
        description: "Família comerciante. Memória excepcional descoberta aos 5 anos. Tratada como curiosidade, não como poder.",
        type: "nascimento",
        order: 1,
      },
      {
        id: "t2",
        era: "Ano 22",
        title: "Ingresso nos Guardiões",
        description: "Sem habilidades mágicas naturais. Entrou pela estratégia. Foi rejeitado duas vezes antes de ser aceito.",
        type: "conquista",
        order: 2,
      },
      {
        id: "t3",
        era: "Ano 30",
        title: "Primeiro Encontro com Kaelen",
        description:
          "Planejam juntos a operação de Forval. Funcionou. Kaelen fez o trabalho. Dorian fez funcionar. Parceria natural.",
        type: "outro",
        order: 3,
      },
      {
        id: "t4",
        era: "Ano 51 — O Colapso",
        title: "Sobrevivência em Greyvast",
        description:
          "Em negociações diplomáticas quando Midfold caiu. Sentiu a distância. Chegou dois dias depois. O que encontrou o mudou permanentemente.",
        type: "trauma",
        order: 4,
      },
      {
        id: "t5",
        era: "Ano 51 — seis meses depois",
        title: "Fundação da Companhia da Corrente",
        description:
          "Com os recursos que sobrariam para reconstruir a Ordem, fez algo diferente. Sem código. Sem ritual. Só resultados.",
        type: "transformação",
        order: 5,
      },
      {
        id: "t6",
        era: "Ano 51 — presente",
        title: "A Divergência com Kaelen",
        description:
          "Reencontro depois do Colapso. Kaelen não aprovou os métodos. Dorian não esperava que aprovasse. Separaram-se sem violência. Com distância.",
        type: "perda",
        order: 6,
      },
    ],
    quotes: [
      {
        id: "q1",
        text: "O bem maior quase sempre exige fazer o mal menor. Aprendi a parar de me desculpar por isso.",
        context: "Em resposta a uma crítica de um ex-membro da Companhia",
      },
      {
        id: "q2",
        text: "Kaelen acredita que existe uma forma certa de fazer as coisas. Respeito isso. E por isso ele vai sempre ser mais lento do que precisa ser.",
        context: "Em conversa com um agente da Companhia sobre Kaelen",
      },
      {
        id: "q3",
        text: "Escrevi uma carta para ele uma vez. Expliquei tudo. Não enviei porque percebi que não era para ele — era para mim.",
        context: "Num raro momento de honestidade",
      },
    ],
    soundtrackUrl: "",
    authorNotes:
      "Dorian é o que acontece quando alguém absolutamente racional encontra uma tragédia absolutamente irracional. Ele não virou vilão — ele virou alguém que removeu o conceito de 'vilão' do vocabulário por ser ineficiente. O verdadeiro horror do personagem é que seus argumentos frequentemente fazem sentido.",
    importanceLevel: 4,
  },
];
