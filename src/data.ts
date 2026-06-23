import { Product, HeroSlide } from './types';

export const CATEGORIES = [
  { id: 'Skin Care', label: 'SKIN CARE', icon: 'Sparkles', count: 12, image: '/assets/categories/skincare.png' },
  { id: 'Maquiagem', label: 'MAQUIAGEM', icon: 'Smile', count: 18, image: '/assets/categories/makeup.png' },
  { id: 'Cremes', label: 'CREMES', icon: 'Sparkles', count: 14, image: '/assets/categories/creams.png' },
  { id: 'Perfumaria', label: 'PERFUMARIA', icon: 'Flame', count: 9, image: '/assets/categories/perfumery.png' },
  { id: 'Roupas', label: 'ROUPAS', icon: 'Heart', count: 15, image: '/assets/categories/clothing.png' },
  { id: 'Joias', label: 'JOIAS', icon: 'Activity', count: 8, image: '/assets/categories/jewelry.png' }
] as const;

export const PRODUCTS: Product[] = [
  {
    id: 'prod-atplay-liquid-lipstick',
    name: 'Batom Líquido Matte Manteiga de Karité Vitamina E Mary Kay At Play® 6,5g',
    category: 'Maquiagem',
    price: 49.9,
    rating: 5,
    reviewsCount: 124,
    shortDescription: 'Alta pigmentação, acabamento matte aveludado e hidratação intensa com Manteiga de Karité e Vitamina E.',
    fullDescription: 'O Batom Líquido Matte At Play™ 6,5g foi desenvolvido para durar o dia todo. Entrega cores intensas com alta pigmentação e alta cobertura na primeira aplicação, além de ajudar na hidratação dos lábios graças à Manteiga de Karité e Vitamina E presentes na fórmula. Possui acabamento matte aveludado e textura confortável.',
    volumeOrWeight: '6,5g',
    image: 'https://marykay.vteximg.com.br/arquivos/ids/157165/CallMeRose-Batom-Liquido-Matte-com-Manteiga-de-Karite-e-Vitamina-E-At-Play.jpg.jpg?v=639107335994500000',
    additionalImages: [],
    colors: [
      {
        name: 'Call Me Rose',
        code: 'call-me-rose',
        hex: '#c27a85',
        image: 'https://marykay.vteximg.com.br/arquivos/ids/157165/CallMeRose-Batom-Liquido-Matte-com-Manteiga-de-Karite-e-Vitamina-E-At-Play.jpg.jpg?v=639107335994500000',
        additionalImages: []
      },
      {
        name: 'Almost Pink',
        code: 'almost-pink',
        hex: '#db90a3',
        image: 'https://marykay.vteximg.com.br/arquivos/ids/157168/AlmostPink-Batom-Liquido-Matte-com-Manteiga-de-Karite-e-Vitamina-E-At-Play.jpg.jpg?v=638797160837930000',
        additionalImages: []
      },
      {
        name: 'Peach Party',
        code: 'peach-party',
        hex: '#d98a73',
        image: 'https://marykay.vteximg.com.br/arquivos/ids/157177/PeachParty-Batom-Liquido-Matte-com-Manteiga-de-Karite-e-Vitamina-E-At-Play.jpg.jpg?v=638797162418900000',
        additionalImages: []
      },
      {
        name: 'Red My Mind',
        code: 'red-my-mind',
        hex: '#b81422',
        image: 'https://marykay.vteximg.com.br/arquivos/ids/157180/RedMyMind-Batom-Liquido-Matte-com-Manteiga-de-Karite-e-Vitamina-E-At-Play.jpg.jpg?v=638797162583570000',
        additionalImages: []
      },
      {
        name: 'Red Alert',
        code: 'red-alert',
        hex: '#d62229',
        image: 'https://marykay.vteximg.com.br/arquivos/ids/157184/RedAlert-Batom-Liquido-Matte-com-Manteiga-de-Karite-e-Vitamina-E-At-Play.jpg.jpg?v=638797163070700000',
        additionalImages: []
      },
      {
        name: 'Berry Strong',
        code: 'berry-strong',
        hex: '#6b1d43',
        image: 'https://marykay.vteximg.com.br/arquivos/ids/157187/BerryStrong-Batom-Liquido-Matte-com-Manteiga-de-Karite-e-Vitamina-E-At-Play.jpg.jpg?v=638797163369400000',
        additionalImages: []
      },
      {
        name: 'I <3 Lilac',
        code: 'i-3-lilac',
        hex: '#bfa3cc',
        image: 'https://marykay.vteximg.com.br/arquivos/ids/157190/I_3Lilac-Batom-Liquido-Matte-com-Manteiga-de-Karite-e-Vitamina-E-At-Play.jpg.jpg?v=638797164019770000',
        additionalImages: []
      },
      {
        name: 'Raspberry Kiss',
        code: 'raspberry-kiss',
        hex: '#a8285c',
        image: 'https://marykay.vteximg.com.br/arquivos/ids/157193/RaspberryKiss-Batom-Liquido-Matte-com-Manteiga-de-Karite-e-Vitamina-E-At-Play.jpg.jpg?v=638797164265800000',
        additionalImages: []
      },
      {
        name: 'Brick my Heart',
        code: 'brick-my-heart',
        hex: '#943029',
        image: 'https://marykay.vteximg.com.br/arquivos/ids/157196/BrickMyHeart-Batom-Liquido-Matte-com-Manteiga-de-Karite-e-Vitamina-E-At-Play.jpg.jpg?v=638797164450770000',
        additionalImages: []
      },
      {
        name: 'Desert Sunset',
        code: 'desert-sunset',
        hex: '#a65f46',
        image: 'https://marykay.vteximg.com.br/arquivos/ids/157199/DesertSunset-Batom-Liquido-Matte-com-Manteiga-de-Karite-e-Vitamina-E-At-Play.jpg.jpg?v=638797165121530000',
        additionalImages: []
      },
      {
        name: 'Chai Adore You',
        code: 'chai-adore-you',
        hex: '#8a5e4d',
        image: 'https://marykay.vteximg.com.br/arquivos/ids/157202/ChaiAdoreYou-Batom-Liquido-Matte-com-Manteiga-de-Karite-e-Vitamina-E-At-Play.jpg.jpg?v=638797165326000000',
        additionalImages: []
      },
      {
        name: 'Taupe that',
        code: 'taupe-that',
        hex: '#8c6e64',
        image: 'https://marykay.vteximg.com.br/arquivos/ids/157205/TaupeThat-Batom-Liquido-Matte-com-Manteiga-de-Karite-e-Vitamina-E-At-Play.jpg.jpg?v=638797165507470000',
        additionalImages: []
      }
    ],
    benefits: [
      'Fórmula hidratante enriquecida com Manteiga de Karité e Vitamina E.',
      'Alta pigmentação com cobertura total já na primeira aplicação.',
      'Acabamento matte aveludado que dura o dia todo sem craquelar.',
      'Textura líquida fluida e extremamente confortável nos lábios.'
    ],
    howToUse: 'Com os lábios previamente hidratados, utilize a ponta mais fina do aplicador para fazer o contorno da boca e depois preencha o restante. Espere alguns segundos até que o batom esteja totalmente seco. Evite friccionar os lábios um contra o outro enquanto seca para garantir uma cobertura perfeitamente uniforme.'
  },
  {
    id: 'prod-lipstick-creamy',
    name: 'Batom Cremoso Mary Kay® 3,6g',
    category: 'Maquiagem',
    price: 54.9,
    listPrice: 54.9,
    rating: 5,
    reviewsCount: 245,
    shortDescription: 'Fórmula leve e cremosa que desliza suavemente nos lábios, proporcionando cor intensa e hidratação de longa duração.',
    fullDescription: 'O Batom Cremoso Mary Kay® combina pigmentação intensa com textura aveludada extremamente confortável. Sua fórmula desliza suavemente sobre os lábios, fornecendo cobertura completa com acabamento luminoso natural. Enriquecido com derivados de Vitamina E e agentes condicionantes, ele ajuda a proteger contra radicais livres enquanto mantém os lábios macios, hidratados e nutridos por horas.',
    volumeOrWeight: '3,6g',
    isBestSeller: true,
    image: 'https://marykay.vteximg.com.br/arquivos/ids/157117/Batom-Cremoso-SHELL.jpg.jpg?v=639107336248800000',
    additionalImages: [
      'https://marykay.vteximg.com.br/arquivos/ids/157118/Mary-Kay-Cremoso1408_SHELL.png?v=638797146040500000'
    ],
    colors: [
      {
        name: 'Batom Shell',
        code: 'shell',
        hex: '#C39A86',
        image: 'https://marykay.vteximg.com.br/arquivos/ids/157117/Batom-Cremoso-SHELL.jpg.jpg?v=639107336248800000',
        additionalImages: [
          'https://marykay.vteximg.com.br/arquivos/ids/157118/Mary-Kay-Cremoso1408_SHELL.png?v=638797146040500000'
        ]
      },
      {
        name: 'Batom Toffee',
        code: 'toffee',
        hex: '#AC7761',
        image: 'https://marykay.vteximg.com.br/arquivos/ids/157119/Batom-Cremoso-Toffee.jpg.jpg?v=638797148015370000',
        additionalImages: [
          'https://marykay.vteximg.com.br/arquivos/ids/157120/Mary-Kay-Cremoso1408_TOFFEE.png?v=638797148015670000'
        ]
      },
      {
        name: 'Batom Pink Passion',
        code: 'pink-passion',
        hex: '#E8668C',
        image: 'https://marykay.vteximg.com.br/arquivos/ids/157121/Batom-Cremoso-PINKPASSION.jpg.jpg?v=638797148432000000',
        additionalImages: [
          'https://marykay.vteximg.com.br/arquivos/ids/157122/Mary-Kay-Cremoso1408_PINKPASSION.png?v=638797148432170000'
        ]
      },
      {
        name: 'Batom Hibiscus',
        code: 'hibiscus',
        hex: '#CE4F62',
        image: 'https://marykay.vteximg.com.br/arquivos/ids/157123/Batom-Cremoso-HIBISCUS.jpg.jpg?v=638797149616300000',
        additionalImages: [
          'https://marykay.vteximg.com.br/arquivos/ids/157124/Mary-Kay-Cremoso1408_HIBISCUS.png?v=638797149616470000'
        ]
      },
      {
        name: 'Batom Frosted Rose',
        code: 'frosted-rose',
        hex: '#D2919F',
        image: 'https://marykay.vteximg.com.br/arquivos/ids/155570/Batom-Cremoso-FROSTEDROSE_.jpg?v=638230401798770000',
        additionalImages: [
          'https://marykay.vteximg.com.br/arquivos/ids/156685/Mary-Kay-Cremoso1519_FROSTEDROSE.png?v=638797146041430000'
        ]
      },
      {
        name: 'Batom Dusty Rose',
        code: 'dusty-rose',
        hex: '#A2626E',
        image: 'https://marykay.vteximg.com.br/arquivos/ids/157125/Batom-Cremoso-DUSTYROSE.jpg.jpg?v=638797149840800000',
        additionalImages: [
          'https://marykay.vteximg.com.br/arquivos/ids/157126/Mary-Kay-Cremoso1408_DUSTYROSE.png?v=638797149840970000'
        ]
      },
      {
        name: 'Batom Amber Suede',
        code: 'amber-suede',
        hex: '#986B62',
        image: 'https://marykay.vteximg.com.br/arquivos/ids/157127/Batom-Cremoso-Mary-Kay-Amber-Suede.jpg.jpg?v=638797150061170000',
        additionalImages: [
          'https://marykay.vteximg.com.br/arquivos/ids/157128/Mary-Kay-Cremoso1408_AMBERSUEDE.png?v=638797150061470000'
        ]
      },
      {
        name: 'Batom Red',
        code: 'red',
        hex: '#B21A2D',
        image: 'https://marykay.vteximg.com.br/arquivos/ids/155999/4ceda8afe84c67872fab11593f43c21c.jpg?v=638797146042030000',
        additionalImages: [
          'https://marykay.vteximg.com.br/arquivos/ids/156688/Mary-Kay-Cremoso1519_RED.png?v=638797146042030000'
        ]
      },
      {
        name: 'Batom Fuchsia',
        code: 'fuchsia',
        hex: '#C61E63',
        image: 'https://marykay.vteximg.com.br/arquivos/ids/157129/Batom-Cremoso-FUCHSIA.jpg.jpg?v=638797150279470000',
        additionalImages: [
          'https://marykay.vteximg.com.br/arquivos/ids/157130/Mary-Kay-Cremoso1408_FUSCHIA_v1.png?v=638797150279600000'
        ]
      },
      {
        name: 'Batom Gingerbread',
        code: 'gingerbread',
        hex: '#A06757',
        image: 'https://marykay.vteximg.com.br/arquivos/ids/157131/Batom-Cremoso-GINGERBREAD.jpg.jpg?v=638797150765600000',
        additionalImages: [
          'https://marykay.vteximg.com.br/arquivos/ids/157132/Mary-Kay-Cremoso1519_GINGERBREAD.png?v=638797150765630000'
        ]
      },
      {
        name: 'Batom Apple Berry',
        code: 'apple-berry',
        hex: '#782C40',
        image: 'https://marykay.vteximg.com.br/arquivos/ids/157133/Batom-Cremoso-APPLEBERRY.jpg.jpg?v=638797150910330000',
        additionalImages: [
          'https://marykay.vteximg.com.br/arquivos/ids/157134/Mary-Kay-Cremoso1519_APPLEBERRY.png?v=638797150910330000'
        ]
      },
      {
        name: 'Batom Icy Peach',
        code: 'icy-peach',
        hex: '#E0998B',
        image: 'https://marykay.vteximg.com.br/arquivos/ids/157135/Batom-Cremoso-ICYPEACH.jpg.jpg?v=638797151211670000',
        additionalImages: [
          'https://marykay.vteximg.com.br/arquivos/ids/157136/Mary-Kay-Cremoso1519_ICYPEACH.png?v=638797151211670000'
        ]
      },
      {
        name: 'Batom Tanned',
        code: 'tanned',
        hex: '#A57366',
        image: 'https://marykay.vteximg.com.br/arquivos/ids/157137/Batom-Cremoso-TANNED.jpg.jpg?v=638797151438500000',
        additionalImages: [
          'https://marykay.vteximg.com.br/arquivos/ids/157138/Mary-Kay-Cremoso1519_TANNED.png?v=638797151438670000'
        ]
      }
    ],
    benefits: [
      'Textura leve e cremosa de fácil deslizamento.',
      'Proporciona cor intensa e uniforme desde a primeira aplicação.',
      'Enriquecido com Vitamina E para proteger e hidratar os lábios.',
      'Acabamento luminoso natural e de longa duração.',
      'Livre de fragrâncias artificiais e dermatologicamente testado.'
    ],
    howToUse: 'Aplique o batom diretamente sobre os lábios limpos e secos. Para maior definição e durabilidade, contorne os lábios com o Lápis de Lábios Mary Kay antes da aplicação do batom.'
  },
  {
    id: 'prod-atplay-multifunctional-powder',
    name: 'Mary Kay At Play® Pó Facial Multifuncional - 10g',
    category: 'Maquiagem',
    price: 75.9,
    listPrice: 75.9,
    rating: 5,
    reviewsCount: 86,
    shortDescription: 'Bronzeador, blush, contorno e iluminador em um único produto! O 4 em 1 multifuncional garante um look radiante.',
    fullDescription: 'Conquiste um look natural e iluminado com o Mary Kay At Play® Pó Facial Multifuncional, que traz tons de iluminador, contorno, blush e bronzer. Enriquecido com manteiga de karité e vitamina E, ele realça seus traços com um toque natural, como se tivesse acabado de voltar das férias. Formulado com ingredientes para aumentar a durabilidade, contém manteiga de karité e vitamina E, ingredientes conhecidos por seus benefícios de hidratação. Alta pigmentação, dermatologicamente testado e testado para peles sensíveis.',
    volumeOrWeight: '10g',
    image: 'https://marykay.vteximg.com.br/arquivos/ids/157424/Mary-Kay-At-Play-Po-Facial-Multifuncional.jpg.jpg?v=638816678065700000',
    additionalImages: [
      'https://marykay.vteximg.com.br/arquivos/ids/157423/Mary-Kay-At-Play-Po-Facial-Multifuncional-2.jpg.jpg?v=638816678064770000'
    ],
    benefits: [
      'Bronzeador, blush, contorno e iluminador em um único produto.',
      'Garante um look radiante de férias com acabamento natural e iluminado.',
      'Contém manteiga de karité e vitamina E para hidratação.',
      'Alta pigmentação e maior durabilidade.',
      'Dermatologicamente testado e testado para peles sensíveis.'
    ],
    howToUse: 'Com o auxílio de um pincel apropriado, aplique as tonalidades do Pó Facial Multifuncional individualmente para contornar, colorir ou iluminar o rosto, ou misture os tons para um efeito bronzeado e radiante em todo o rosto.'
  },
  {
    id: 'prod-facial-mask-brush',
    name: 'Pincel Aplicador de Máscara Facial Mary Kay®',
    category: 'Maquiagem',
    price: 39.9,
    listPrice: 49.9,
    rating: 5,
    reviewsCount: 48,
    shortDescription: 'Aplicação precisa, uniforme e sem desperdício de máscaras faciais. Cerdas de silicone fáceis de limpar.',
    fullDescription: 'O Pincel Aplicador de Máscara Facial Mary Kay® foi desenvolvido para proporcionar uma aplicação precisa, uniforme e extremamente higiênica de suas máscaras faciais favoritas. Com ponta de silicone macia e flexível, ele desliza suavemente pelos contornos do rosto, alcançando áreas difíceis como ao redor do nariz e dos olhos, sem desperdiçar produto. Ideal para uso com máscaras de argila, gel ou creme, e super prático de limpar após o uso.',
    isBestSeller: true,
    image: 'https://marykay.vteximg.com.br/arquivos/ids/155866/10135951.jpg?v=639107300400300000',
    additionalImages: [],
    benefits: [
      'Aplicação uniforme e higiênica sem sujar as mãos.',
      'Ponta de silicone macia que se adapta aos contornos do rosto.',
      'Evita o desperdício de produto.',
      'Super fácil e rápido de limpar com água morna e sabão neutro.',
      'Adequado para todos os tipos de máscaras faciais (argila, gel, creme).'
    ],
    howToUse: 'Deposite uma pequena quantidade de máscara facial na ponta de silicone do pincel ou diretamente no rosto. Utilize o pincel para espalhar o produto de maneira uniforme, fazendo movimentos suaves do centro do rosto para fora. Após o uso, lave a ponta de silicone com água e sabão neutro e seque com uma toalha limpa.'
  },
  {
    id: 'prod-silky-setting-powder',
    name: 'Pó Finalizador Acabamento Acetinado Mary Kay® 8g',
    category: 'Maquiagem',
    price: 85.9,
    listPrice: 85.9,
    rating: 4.6,
    reviewsCount: 28,
    shortDescription: 'Fórmula ultra sedosa com acabamento matte aveludado e Efeito Blur que disfarça poros e imperfeições.',
    fullDescription: 'A finalização perfeita do seu make é completa com o Pó Finalizador Acabamento Acetinado Mary Kay®. Com sua fórmula ultra sedosa e acabamento matte aveludado, ele prolonga a duração da maquiagem, uniformiza o tom da pele e disfarça imperfeições com seu exclusivo Efeito Blur. Desenvolvido com tecnologia de micropartículas que não marcam as linhas de expressão, controla o excesso de oleosidade e mantém a pele com aspecto natural por muito mais tempo. Livre de óleo, adequado para pele sensível e dermatologicamente testado.',
    volumeOrWeight: '8g',
    image: 'https://marykay.vteximg.com.br/arquivos/ids/157909/Po-Finalizador-Acabamento-Acetinado.jpg?v=639077063290870000',
    additionalImages: [
      'https://marykay.vteximg.com.br/arquivos/ids/157910/2--1-.jpg?v=639077063291330000'
    ],
    colors: [
      {
        name: 'Light Ivory',
        code: 'light-ivory',
        hex: '#f5dcd0',
        image: 'https://marykay.vteximg.com.br/arquivos/ids/157909/Po-Finalizador-Acabamento-Acetinado.jpg?v=639077063290870000',
        additionalImages: [
          'https://marykay.vteximg.com.br/arquivos/ids/157910/2--1-.jpg?v=639077063291330000'
        ]
      },
      {
        name: 'Light Medium Ivory',
        code: 'light-medium-ivory',
        hex: '#eccdbe',
        image: 'https://marykay.vteximg.com.br/arquivos/ids/157911/Po-Finalizador-Acabamento-Acetinado.jpg?v=639077074684900000',
        additionalImages: [
          'https://marykay.vteximg.com.br/arquivos/ids/157912/2--1-.jpg?v=639077074685230000'
        ]
      },
      {
        name: 'Medium Ivory',
        code: 'medium-ivory',
        hex: '#e5c2b2',
        image: 'https://marykay.vteximg.com.br/arquivos/ids/157913/Po-Finalizador-Acabamento-Acetinado.jpg?v=639077074685530000',
        additionalImages: [
          'https://marykay.vteximg.com.br/arquivos/ids/157914/2--1-.jpg?v=639077074685530000'
        ]
      },
      {
        name: 'Deep Ivory',
        code: 'deep-ivory',
        hex: '#dbb19c',
        image: 'https://marykay.vteximg.com.br/arquivos/ids/157915/Po-Finalizador-Acabamento-Acetinado.jpg?v=639077075726830000',
        additionalImages: [
          'https://marykay.vteximg.com.br/arquivos/ids/157916/2--1-.jpg?v=639077075726830000'
        ]
      },
      {
        name: 'Light Beige',
        code: 'light-beige',
        hex: '#d6ae98',
        image: 'https://marykay.vteximg.com.br/arquivos/ids/157917/Po-Finalizador-Acabamento-Acetinado.jpg?v=639077077036900000',
        additionalImages: [
          'https://marykay.vteximg.com.br/arquivos/ids/157918/2--1-.jpg?v=639077077037070000'
        ]
      },
      {
        name: 'Light Medium Beige',
        code: 'light-medium-beige',
        hex: '#cca48b',
        image: 'https://marykay.vteximg.com.br/arquivos/ids/157919/Po-Finalizador-Acabamento-Acetinado.jpg?v=639077079901670000',
        additionalImages: [
          'https://marykay.vteximg.com.br/arquivos/ids/157920/2--1-.jpg?v=639077079902000000'
        ]
      },
      {
        name: 'Medium Beige',
        code: 'medium-beige',
        hex: '#c49c83',
        image: 'https://marykay.vteximg.com.br/arquivos/ids/157921/Po-Finalizador-Acabamento-Acetinado.jpg?v=639077080574370000',
        additionalImages: [
          'https://marykay.vteximg.com.br/arquivos/ids/157922/2--1-.jpg?v=639077080574670000'
        ]
      },
      {
        name: 'Deep Beige',
        code: 'deep-beige',
        hex: '#ba9077',
        image: 'https://marykay.vteximg.com.br/arquivos/ids/157923/Po-Finalizador-Acabamento-Acetinado.jpg?v=639077081252870000',
        additionalImages: [
          'https://marykay.vteximg.com.br/arquivos/ids/157924/2--1-.jpg?v=639077081253230000'
        ]
      },
      {
        name: 'Light Bronze',
        code: 'light-bronze',
        hex: '#b18870',
        image: 'https://marykay.vteximg.com.br/arquivos/ids/157925/Po-Finalizador-Acabamento-Acetinado.jpg?v=639077082360870000',
        additionalImages: [
          'https://marykay.vteximg.com.br/arquivos/ids/157926/2--1-.jpg?v=639077082361030000'
        ]
      },
      {
        name: 'Light Medium Bronze',
        code: 'light-medium-bronze',
        hex: '#a67c66',
        image: 'https://marykay.vteximg.com.br/arquivos/ids/157927/Po-Finalizador-Acabamento-Acetinado.jpg?v=639077083424900000',
        additionalImages: [
          'https://marykay.vteximg.com.br/arquivos/ids/157928/2--1-.jpg?v=639077083425200000'
        ]
      },
      {
        name: 'Medium Bronze',
        code: 'medium-bronze',
        hex: '#9c725c',
        image: 'https://marykay.vteximg.com.br/arquivos/ids/157929/Po-Finalizador-Acabamento-Acetinado.jpg?v=639077083995430000',
        additionalImages: [
          'https://marykay.vteximg.com.br/arquivos/ids/157930/2--1-.jpg?v=639077083995600000'
        ]
      }
    ],
    benefits: [
      'Exclusivo Efeito Blur que disfarça imperfeições e poros dilatados.',
      'Acabamento matte aveludado sem pesar ou marcar linhas de expressão.',
      'Controla o excesso de brilho e oleosidade ao longo do dia.',
      'Fórmula ultra sedosa de textura leve e confortável.',
      'Livre de óleo, não comedogênico e testado dermatologicamente.'
    ],
    howToUse: 'Com o auxílio de um pincel para pó ou esponja, aplique uma pequena quantidade do Pó Finalizador sobre a zona T (testa, nariz e queixo) ou em todo o rosto para selar a base e o corretivo. Esfume bem para garantir um acabamento natural.'
  },
  {
    id: 'prod-2',
    name: 'Base Fluida Glow Segunda Pele SPF 25',
    category: 'Maquiagem',
    price: 115,
    rating: 5,
    reviewsCount: 92,
    shortDescription: 'Acabamento natural luminoso com cobertura construível. Hidratação por até 24 horas.',
    fullDescription: 'Uma base inteligente que se funde perfeitamente com a pele, criando uma camada sedosa e imperceptível. Formulada com esqualano vegetal e extrato de chá verde, protege contra os radicais livres e a luz azul enquanto uniformiza o tom da pele. Oferece proteção solar física contra raios UVA/UVB.',
    volumeOrWeight: '35ml',
    isNew: true,
    additionalImages: [],
  },
  {
    id: 'prod-5',
    name: 'Mousse Blush Velvet Rosa Radiante',
    category: 'Maquiagem',
    price: 68,
    rating: 5,
    reviewsCount: 47,
    shortDescription: 'Textura mousse inovadora com acabamento aveludado soft-focus. Fácil aplicação.',
    fullDescription: 'O Mousse Blush Velvet desliza na pele promovendo um acabamento suave e natural de "saúde radiante". Com pigmentos micronizados de alta aderência, permite construir camadas de intensidade facilmente sem carregar. Formulado com vitamina E para hidratar as maçãs do rosto.',
    volumeOrWeight: '8g',
    additionalImages: [],
  },
  {
    id: 'prod-eyeliner',
    name: 'Lápis Retrátil para os Olhos à Prova D\'Água Mary Kay - 0,28g',
    category: 'Maquiagem',
    price: 44.7,
    listPrice: 55.9,
    rating: 3.7,
    reviewsCount: 18,
    shortDescription: 'Textura ultramacia que desliza facilmente. À prova d\'água, não borra e acompanha apontador exclusivo.',
    fullDescription: 'O Lápis Retrátil para os Olhos à Prova D\'Água Mary Kay combina a praticidade do formato retrátil com uma fórmula ultracremosa e intensamente pigmentada. Desliza suavemente, permitindo traços precisos e de alta durabilidade que resistem à água, suor e borrões. Inclui um apontador exclusivo embutido na tampa para manter a ponta sempre perfeita. Ideal para delinear, usar na linha d\'água ou esfumar.',
    volumeOrWeight: '0,28g',
    isNew: true,
    image: 'https://pimg.eur.marykaycdn.com/HeroZoom/10004/J2008051-UNL-GB-047-Waterproof-Eye-Liner-Black-WT.jpg',
    additionalImages: [
      'https://pimg.eur.marykaycdn.com/HeroZoom/10004/J2007085-UNL-GB-225-Waterproof-EyeLiners-Arm-Swatch-WT.jpg',
      'https://pimg.eur.marykaycdn.com/HeroZoom/10004/J2007085-UNL-GB-272-Waterproof-EyeLiners-Arm-Swatch-Water-WT.jpg'
    ],
    colors: [
      {
        name: 'Lápis Emerald',
        code: 'emerald',
        hex: '#007D4A',
        image: 'https://pimg.eur.marykaycdn.com/HeroZoom/10004/J2008051-UNL-GB-048-Waterproof-Eye-Liner-Blue-WT.jpg',
        additionalImages: [
          'https://pimg.eur.marykaycdn.com/HeroZoom/10004/J2007085-UNL-GB-272-Waterproof-EyeLiners-Arm-Swatch-Water-WT.jpg'
        ]
      },
      {
        name: 'Lápis Preto',
        code: 'black',
        hex: '#000000',
        image: 'https://pimg.eur.marykaycdn.com/HeroZoom/10004/J2008051-UNL-GB-047-Waterproof-Eye-Liner-Black-WT.jpg',
        additionalImages: [
          'https://pimg.eur.marykaycdn.com/HeroZoom/10004/J2008051-UNL-GB-060-Waterproof-Eye-Liner-Black-WT.jpg',
          'https://pimg.eur.marykaycdn.com/HeroZoom/10004/J2007085-UNL-GB-225-Waterproof-EyeLiners-Arm-Swatch-WT.jpg'
        ]
      },
      {
        name: 'Lápis Azul',
        code: 'blue',
        hex: '#2A3B90',
        image: 'https://pimg.eur.marykaycdn.com/HeroZoom/10004/J2008051-UNL-GB-048-Waterproof-Eye-Liner-Blue-WT.jpg',
        additionalImages: [
          'https://pimg.eur.marykaycdn.com/HeroZoom/10004/J2008051-UNL-GB-063-Waterproof-Eye-Liner-Blue-WT.jpg'
        ]
      },
      {
        name: 'Lápis Marrom',
        code: 'brown',
        hex: '#6B4C35',
        image: 'https://pimg.eur.marykaycdn.com/HeroZoom/10004/J2008051-UNL-GB-049-Waterproof-Eye-Liner-Brown-WT.jpg',
        additionalImages: [
          'https://pimg.eur.marykaycdn.com/HeroZoom/10004/J2008051-UNL-GB-064-Waterproof-Eye-Liner-Brown-WT.jpg'
        ]
      },
      {
        name: 'Lápis Bronze',
        code: 'bronze',
        hex: '#A36243',
        image: 'https://pimg.eur.marykaycdn.com/HeroZoom/10004/J2008051-UNL-GB-049-Waterproof-Eye-Liner-Brown-WT.jpg',
        additionalImages: []
      },
      {
        name: 'Lápis Roxo',
        code: 'purple',
        hex: '#6F4A85',
        image: 'https://pimg.eur.marykaycdn.com/HeroZoom/10004/J2008051-UNL-GB-047-Waterproof-Eye-Liner-Black-WT.jpg',
        additionalImages: []
      }
    ],
    benefits: [
      'Fórmula à prova d\'água de altíssima fixação.',
      'Textura ultracremosa que desliza suavemente sem agredir os olhos.',
      'Formato retrátil prático com apontador embutido na base.',
      'Livre de óleo, oftalmologicamente testado e seguro para olhos sensíveis.'
    ],
  },
  {
    id: 'prod-mary-kay-facial-system',
    name: 'Sistema Facial Mary Kay',
    category: 'Skin Care',
    price: 153.2,
    listPrice: 160.7,
    rating: 5,
    reviewsCount: 135,
    shortDescription: 'Rotina completa de cuidados para pele mista a oleosa. Contém Gel de Limpeza, Tônico Facial e Hidratante Matificante.',
    fullDescription: 'Transforme sua rotina de cuidados com a nossa linha Mary Kay Cuidados Faciais®, uma solução completa para pele com tendência a oleosidade. Este kit contém produtos essenciais para uma pele limpa, equilibrada e matte: Gel de Limpeza Facial Matificante, Tônico Facial e Hidratante Facial Matificante. Ideal para quem busca uma rotina prática e eficaz para combater a oleosidade e manter a pele fresca e revitalizada.',
    volumeOrWeight: '3 produtos',
    image: 'https://marykay.vteximg.com.br/arquivos/ids/156672/basic.jpg?v=638663219524230000',
    additionalImages: [
      'https://marykay.vteximg.com.br/arquivos/ids/156931/gel-limpeza-facial-matificante.jpg.jpg?v=638786082102600000',
      'https://marykay.vteximg.com.br/arquivos/ids/156932/hidratante-facial-matificante.jpg.jpg?v=638786082104830000',
      'https://marykay.vteximg.com.br/arquivos/ids/156933/tonico-facial.jpg.jpg?v=638786082105000000'
    ],
    benefits: [
      'Gel de Limpeza: Promove limpeza suave e remove impurezas sem ressecar.',
      'Tônico Facial: Remove impurezas resistentes e equilibra a pele.',
      'Hidratante Matificante: Hidratação diária não-oleosa com efeito matte.',
      'Controla o excesso de brilho e oleosidade ao longo do dia.',
      'Ideal para pele mista a oleosa e dermatologicamente testado.'
    ],
    howToUse: 'Passo 1: Aplique o Gel de Limpeza no rosto úmido, massageie suavemente e enxágue. Passo 2: Umedeça um algodão com o Tônico Facial e passe no rosto limpo e seco. Passo 3: Aplique o Hidratante Facial Matificante massageando suavemente até completa absorção.'
  },
  {
    id: 'prod-clearproof-cleansing-gel',
    name: 'Gel de Limpeza Para Pele Com Tendência À Acne Clear Proof® 127g',
    category: 'Skin Care',
    price: 75.9,
    listPrice: 75.9,
    rating: 0,
    reviewsCount: 0,
    shortDescription: 'Promove limpeza profunda, desobstrução dos poros e controle da oleosidade com 2% de ácido salicílico.',
    fullDescription: 'O Gel de Limpeza para Pele com Tendência à Acne Clear Proof® da Mary Kay é formulado com 2% de ácido salicílico. Promove uma limpeza profunda e desobstrução dos poros, removendo impurezas acumuladas e o excesso de oleosidade sem ressecar a pele. Ajuda a prevenir o aparecimento de novas espinhas e cravos, proporcionando um acabamento matte incrível e duradouro, com sensação de maciez e frescor.',
    volumeOrWeight: '127g',
    image: 'https://marykay.vteximg.com.br/arquivos/ids/157458/10063503_Gel_de_Limpeza_para_Pele_com_Tendencia_a_Acne_Clear_Proof.jpg?v=638853433530030000',
    additionalImages: [],
    benefits: [
      'Limpeza Profunda: Remove impurezas acumuladas, resíduos de maquiagem e células mortas.',
      'Desobstrução dos Poros: Ajuda a desobstruir os poros, prevenindo o aparecimento de acne.',
      'Controle da Oleosidade: Reduz o excesso de brilho e oleosidade na pele.',
      'Sensação de Maciez: Deixa a pele macia, fresca, limpa e com acabamento matte.',
      'Fórmula Eficaz: Contém 2% de Ácido Salicílico para combater a acne de forma direcionada.'
    ],
    howToUse: 'Aplique o Gel de Limpeza para Pele com Tendência à Acne Clear Proof® no rosto úmido, massageando suavemente até formar espuma. Evite a área dos olhos. Enxágue abundantemente com água morna. Pode ser usado diariamente, pela manhã e à noite.'
  },
  {
    id: 'prod-timewise-cleanser-4in1',
    name: 'Gel de Limpeza 4 em 1 TimeWise® 127g',
    category: 'Skin Care',
    price: 78.9,
    listPrice: 78.9,
    rating: 5,
    reviewsCount: 112,
    shortDescription: 'Limpa, demaquila, refresca e esfolia suavemente a pele, melhorando sua textura e luminosidade natural.',
    fullDescription: 'O Gel de Limpeza 4 em 1 TimeWise® limpa, demaquila, refresca e realiza uma esfoliação suave na pele. Prepara o rosto para as próximas etapas da sua rotina de cuidados, removendo impurezas do dia a dia, maquiagem e poluição. Contém o exclusivo Complexo TimeWise 3D® que ajuda a melhorar a textura da pele, promovendo uma aparência mais luminosa e renovada.',
    volumeOrWeight: '127g',
    image: 'https://marykay.vteximg.com.br/arquivos/ids/158019/4-in-1-melhor-avaliado.png?v=639168687934030000',
    additionalImages: [
      'https://marykay.vteximg.com.br/arquivos/ids/158020/Gel-Creme-de-Limpeza-4-em-1-TimeWise.jpg.jpg?v=639168687934630000'
    ],
    benefits: [
      'Limpa Profundamente: Remove resíduos de poluição, sujeira e maquiagem.',
      'Demaquila: Ajuda a retirar a maquiagem da pele com suavidade.',
      'Refresca: Proporciona sensação imediata de refrescância e bem-estar.',
      'Esfoliação Leve: Remove células mortas, ajudando na renovação natural.',
      'Complexo TimeWise 3D®: Protege, previne e entrega uma pele mais iluminada.'
    ],
    howToUse: 'Aplique o Gel de Limpeza 4 em 1 TimeWise® no rosto e pescoço úmidos, massageando suavemente até formar espuma. Evite a área dos olhos. Enxágue abundantemente com água morna e seque a pele. Utilize duas vezes ao dia, de manhã e à noite.'
  },
  {
    id: 'prod-clearproof-antiacne-kit',
    name: 'Kit Antiacne Clear Proof®',
    category: 'Skin Care',
    price: 227.89,
    listPrice: 240.7,
    rating: 0,
    reviewsCount: 0,
    shortDescription: 'Tratamento completo contra a acne com Gel de Limpeza, Tônico Facial e Creme Secativo com 2% de ácido salicílico.',
    fullDescription: 'O Kit Antiacne Clear Proof® da Mary Kay é um tratamento completo e eficaz formulado com 2% de ácido salicílico. É composto por três produtos essenciais para combater a acne de forma direcionada: Gel de Limpeza (Passo 1), Tônico Facial (Passo 2) e Creme Secativo (Passo 3). Juntos, eles limpam profundamente, esfoliam suavemente para remover células mortas, desobstruem os poros e agem diretamente na redução de cravos e espinhas, proporcionando uma pele mais equilibrada, limpa e com acabamento matte.',
    volumeOrWeight: '3 produtos',
    image: 'https://marykay.vteximg.com.br/arquivos/ids/157052/Kit-Antiacne-Clear-Proof.jpg.jpg?v=638853434030630000',
    additionalImages: [],
    benefits: [
      'Gel de Limpeza: Limpa profundamente e remove impurezas, controlando o brilho e deixando acabamento matte.',
      'Tônico Facial: Tonifica uniformemente, esfolia células mortas e mantém os poros limpos.',
      'Creme Secativo: Age diretamente nos focos de acne, reduzindo a inflamação e desobstruindo poros.',
      'Fórmula Eficaz: Contém 2% de Ácido Salicílico para combater a acne de forma direcionada.',
      'Cuidado Completo: Três passos integrados para uma pele saudável, fresca e equilibrada.'
    ],
    howToUse: 'Passo 1: Aplique o Gel de Limpeza no rosto úmido, massageando suavemente até espumar e enxágue. Passo 2: Umedeça um algodão com o Tônico Facial e aplique suavemente no rosto limpo e seco. Passo 3: Aplique uma camada fina do Creme Secativo diretamente sobre as espinhas e cravos. Use diariamente, pela manhã e à noite.'
  },
  {
    id: 'prod-3',
    name: 'Eau de Parfum Bouquet Noir Exclusif',
    category: 'Perfumaria',
    price: 249.9,
    rating: 5,
    reviewsCount: 205,
    shortDescription: 'Fragrância floral oriental marcante com notas de jasmin-da-noite, baunilha e patchouli.',
    fullDescription: 'Uma obra-prima olfativa inspirada na sofisticação feminina. Bouquet Noir combina a sensualidade envolvente dos acordes orientais com o frescor refinado de pétalas brancas selecionadas. De altíssima fixação, acompanha você em todas as ocasiões especiais, deixando um rastro inesquecível de elegância.',
    volumeOrWeight: '75ml',
    additionalImages: [],
  },
  {
    id: 'prod-4',
    name: 'Máscara de Reconstrução Nutritiva Argan',
    category: 'Cremes',
    price: 89.9,
    rating: 4,
    reviewsCount: 64,
    shortDescription: 'Nutrição profunda, selagem imediata das cutículas e brilho tridimensional.',
    fullDescription: 'Fórmula enriquecida com Óleo de Argan Marroquino, Queratina Hidrolisada de origem vegetal e Aminoácidos Essenciais. Desenvolvida para repor a massa capilar perdida por processos químicos ou térmicos, sela as cutículas, elimina o frizz e reconstrói as fibras desde a primeira aplicação para um cabelo extremamente sedoso.',
    volumeOrWeight: '250g',
    additionalImages: [],
  },
  {
    id: 'prod-8',
    name: 'Brinco de Prata Cravejado Ponto de Luz',
    category: 'Joias',
    price: 159,
    rating: 5,
    reviewsCount: 72,
    shortDescription: 'Bracelete elaborado em prata de lei com zircônias brilhantes selecionadas.',
    fullDescription: 'Nossas joias em prata possuem altíssima durabilidade e acabamento impecável feito à mão. Cada zircônia é cuidadosamente fixada para oferecer o brilho que você merece em suas melhores comemorações.',
    isNew: true,
    additionalImages: [],
  },
  {
    id: 'prod-timewise-kit',
    name: 'Kit Microdermoabrasão TimeWise®',
    category: 'Skin Care',
    price: 176.91,
    listPrice: 221.8,
    rating: 5,
    reviewsCount: 320,
    shortDescription: 'Peeling de Cristal em dois passos que limpa, renova e traz de volta a luminosidade natural da sua pele.',
    fullDescription: 'O Kit Microdermoabrasão TimeWise® combina esfoliação física avançada de cristais de óxido de alumínio (Passo 1 Refinar) com um sérum suavizante nutritivo (Passo 2 Restaurar) para renovar a pele imediatamente, reduzir a aparência dos poros e combater linhas finas.',
    volumeOrWeight: '70g / 29ml',
    image: 'https://marykay.vtexassets.com/arquivos/ids/156379/10172369_Kit_Microdermoabrasao_TimeWise.jpg?v=638968331919330000',
    additionalImages: [
      'https://marykay.vtexassets.com/arquivos/ids/156381/962309-UNL-GB-126-MDA-PLUS-SET-Hi-Res.jpg?v=638968331919330000',
      'https://marykay.vtexassets.com/arquivos/ids/156382/962309-UNL-GB-368-MDA-PLUS-COLLECTION-Hi-Res--1-.jpg?v=638968331919500000'
    ],
    benefits: [
      'Combate linhas finas e suaviza rugas.',
      'Refina a textura da pele de forma imediata.',
      'Minimiza a aparência de poros dilatados.',
      'Livre de óleo, sem perfume e clinicamente testado.'
    ],
    howToUse: 'Aplique uma pequena quantidade do Passo 1 Refinar no rosto úmido massageando com movimentos circulares. Enxágue abundantemente. Seque e aplique o Passo 2 Restaurar em todo o rosto com as pontas dos dedos. Use de 2 a 3 vezes por semana.'
  },
  {
    id: 'prod-night-cream',
    name: 'Hidratante Noturno Extra Emoliente 60g',
    category: 'Skin Care',
    price: 55.9,
    listPrice: 69.9,
    rating: 5,
    reviewsCount: 186,
    shortDescription: 'Ajuda a manter a umidade natural da pele e é especialmente formulado para hidratar as áreas secas.',
    fullDescription: 'O Hidratante Noturno Extra Emoliente é excelente para as áreas mais secas do corpo, como mãos, cotovelos, joelhos e pés. Ele forma uma barreira protetora para minimizar a evaporação da umidade da pele, mantendo-a hidratada, macia e protegida. Indicado para todos os tipos de pele, é clinicamente testado contra irritação da pele e alergias, e é não-comedogênico (não obstrui os poros).',
    volumeOrWeight: '60g',
    overlayText: 'Melhor avaliado',
    image: 'https://marykay.vteximg.com.br/arquivos/ids/158021/Extraemoliente.png?v=639173103131070000',
    additionalImages: [
      'https://marykay.vteximg.com.br/arquivos/ids/158022/10045655_Hidratante_Noturno_Extra_Emoliente.jpg?v=639173103136400000'
    ],
    benefits: [
      'Forma uma barreira protetora que impede a perda de umidade.',
      'Amacia e suaviza a pele seca e áspera.',
      'Ideal para cotovelos, joelhos, mãos e pés.',
      'Clinicamente testado contra alergias e irritações.',
      'Não comedogênico (não obstrui os poros).'
    ],
    howToUse: 'Aplique uma pequena quantidade do hidratante nas áreas secas do corpo após a limpeza. Para uma hidratação ainda mais intensa, umedeça levemente a pele com água antes de aplicar o produto.'
  },
  {
    id: 'prod-confidently-you',
    name: 'Mary Kay® Confidently You™ Deo Parfum, 50 ml',
    category: 'Perfumaria',
    price: 150.9,
    listPrice: 189.9,
    rating: 0,
    reviewsCount: 0,
    shortDescription: 'Expresse o seu poder com a nova fragrância Confidently You. Floral oriental marcante com notas de pera, rosa e âmbar.',
    fullDescription: 'Confie em você. Expresse o seu poder com a nova fragrância Confidently You. Encante à primeira vista com a nota suculenta de saída, a Pera. Seja confiante na sua feminilidade. A beleza floresce por completo com a nota de corpo, a Rosa. Deixe uma marca poderosa e duradoura com a nota cremosa de fundo, o Âmbar. Família Olfativa: Oriental Floral. Régua de Intensidade: Intensa.',
    volumeOrWeight: '50ml',
    isBestSeller: true,
    isNew: true,
    image: 'https://marykay.vteximg.com.br/arquivos/ids/157635/Mary-Kay-Confidently-You-Deo-Parfum.jpg?v=639107329324370000',
    additionalImages: [],
    benefits: [
      'Oriental Floral de alta fixação.',
      'Combina a suculência da pera com a delicadeza da rosa e o calor do âmbar.',
      'Fragrância intensa desenvolvida para expressar poder e confiança.',
      'Embalagem elegante de vidro de 50ml.'
    ],
    howToUse: 'Borrife a fragrância nas áreas de maior pulsação, como pulsos, pescoço e atrás das orelhas, para prolongar a fixação.'
  },
  {
    id: 'prod-blusa-raglan',
    name: 'BLUSA RAGLAN',
    category: 'Roupas',
    price: 159.8,
    listPrice: 159.8,
    rating: 5,
    reviewsCount: 32,
    shortDescription: 'Blusa raglan manga longa com proteção UV 50+. Feita com tecido em poliamida com elastano, biodegradável e altamente resistente ao cloro.',
    fullDescription: 'A Blusa Raglan Manga Longa possui proteção UV 50+. Feita com tecido tecnológico de poliamida com elastano, biodegradável e altamente resistente ao cloro, é ideal para atividades ao ar livre, piscina e praia. Protege a sua pele dos raios solares com toque frio e macio, proporcionando frescor, conforto e alto rendimento durante o treino.',
    volumeOrWeight: 'M',
    image: 'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/6793e928eae64/7f563a29-bdde-45b9-a6b4-56e3b216e053-6793f574e3db7.jpeg',
    additionalImages: [
      'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/6793e928eae64/7f563a29-bdde-45b9-a6b4-56e3b216e053-6793f58706ea2.jpeg',
      'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/6793e928eae64/15d2197c-70a1-4393-ab59-601a7b3eda09-6793f577e8940.jpeg',
      'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/6793e928eae64/15d2197c-70a1-4393-ab59-601a7b3eda09-6793f5896de7e.jpeg'
    ],
    colors: [
      {
        name: 'BRANCO',
        code: 'branco',
        hex: '#FFFFFF',
        image: 'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/6793e928eae64/7f563a29-bdde-45b9-a6b4-56e3b216e053-6793f574e3db7.jpeg',
        additionalImages: [
          'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/6793e928eae64/7f563a29-bdde-45b9-a6b4-56e3b216e053-6793f58706ea2.jpeg',
          'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/6793e928eae64/15d2197c-70a1-4393-ab59-601a7b3eda09-6793f577e8940.jpeg',
          'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/6793e928eae64/15d2197c-70a1-4393-ab59-601a7b3eda09-6793f5896de7e.jpeg'
        ]
      },
      {
        name: 'FUCSIA',
        code: 'fucsia',
        hex: '#E63E6D',
        image: 'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/6793e928eae64/bca7fa2c-2799-429e-80d5-0e6ba0624b44-6793f57a8a343.jpeg',
        additionalImages: [
          'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/6793e928eae64/bca7fa2c-2799-429e-80d5-0e6ba0624b44-6793f58b9ad63.jpeg',
          'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/6793e928eae64/00ed52d2-ad74-48d0-8494-b3d7842e1409-6793f57d03b8d.jpeg',
          'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/6793e928eae64/00ed52d2-ad74-48d0-8494-b3d7842e1409-6793f58de03cf.jpeg'
        ]
      },
      {
        name: 'PRETO',
        code: 'preto',
        hex: '#111111',
        image: 'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/6793e928eae64/10a28bb2-3b6b-421c-8001-bddb5ad3dcd8-6793f57fc305b.jpeg',
        additionalImages: [
          'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/6793e928eae64/10a28bb2-3b6b-421c-8001-bddb5ad3dcd8-6793f59059164.jpeg',
          'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/6793e928eae64/fb6b1add-b81f-4e0b-a83f-265fd54f600c-6793f581c50ee.jpeg',
          'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/6793e928eae64/fb6b1add-b81f-4e0b-a83f-265fd54f600c-6793f592a5625.jpeg'
        ]
      }
    ],
    benefits: [
      'Proteção UV 50+: Protege a pele contra os raios solares nocivos durante treinos ao ar livre.',
      'Altamente Resistente ao Cloro: Tecido tecnológico anti-cloro, perfeito para piscina e praia.',
      'Tecido Biodegradável: Produzido com poliamida e elastano ecologicamente conscientes.',
      'Toque Frio e Macio: Conforto térmico que proporciona frescor e sensação agradável na pele.',
      'Secagem Rápida: Auxilia na evaporação do suor e mantém o corpo seco durante o exercício.'
    ],
    howToUse: 'Ideal para treinos ao ar livre, caminhadas, corrida, atividades aquáticas na piscina ou praia. Vista a blusa e regule o ajuste conforme necessário para o seu conforto durante as atividades físicas.'
  },
  {
    id: 'prod-bermuda-plus-trinity',
    name: 'BERMUDA PLUS TRINITY',
    category: 'Roupas',
    price: 144.6,
    listPrice: 144.6,
    rating: 5,
    reviewsCount: 45,
    shortDescription: 'Eleve seus treinos com a bermuda fitness plus size Trinity em tecido trilobal! Modelagem exclusiva e tecido de alta performance.',
    fullDescription: 'Eleve seus treinos com a Bermuda Fitness Plus Size Trinity em tecido trilobal! Com modelagem exclusiva e tecido de alta performance, ela proporciona o ajuste perfeito para que você se sinta totalmente confiante e confortável durante as atividades físicas. O tecido trilobal possui brilho sofisticado e alta compressão, sendo a escolha ideal para caminhadas, corrida e academia.',
    volumeOrWeight: 'XG1',
    image: 'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/66ba268e842f8/img_9367-66ba5b20c6232.jpeg',
    additionalImages: [
      'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/66ba268e842f8/img_9370-66ba5b22b1a4b.jpeg',
      'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/66ba268e842f8/img_9373-66ba5b235ca5d.jpeg'
    ],
    colors: [
      {
        name: 'AZUL/LILAS',
        code: 'azul-lilas',
        hex: '#5B7BBD',
        image: 'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/66ba268e842f8/img_9367-66ba5b20c6232.jpeg',
        additionalImages: [
          'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/66ba268e842f8/img_9370-66ba5b22b1a4b.jpeg',
          'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/66ba268e842f8/img_9373-66ba5b235ca5d.jpeg'
        ]
      },
      {
        name: 'AZUL/PINK',
        code: 'azul-pink',
        hex: '#E63E6D',
        image: 'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/66ba268e842f8/img_9377-66ba5b2427855.jpeg',
        additionalImages: [
          'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/66ba268e842f8/img_9375-66ba5b24f2e86.jpeg',
          'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/66ba268e842f8/img_9378-66ba5b261b90e.jpeg'
        ]
      },
      {
        name: 'CINZA/VERDE',
        code: 'cinza-verde',
        hex: '#407A5B',
        image: 'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/66ba268e842f8/img_9354-66ba5b2759a9b.jpeg',
        additionalImages: [
          'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/66ba268e842f8/img_9355-66ba5b283420a.jpeg',
          'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/66ba268e842f8/img_9359-66ba5b28f19ee.jpeg'
        ]
      },
      {
        name: 'PRETO/AZUL',
        code: 'preto-azul',
        hex: '#111111',
        image: 'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/66ba268e842f8/img_9362-66ba5b298d94f.jpeg',
        additionalImages: [
          'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/66ba268e842f8/img_9361-66ba5b2a5118f.jpeg',
          'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/66ba268e842f8/img_9366-66ba5b2aeec74.jpeg'
        ]
      }
    ],
    benefits: [
      'Tecido Trilobal Premium: Brilho sofisticado, toque macio e alta elasticidade.',
      'Modelagem Exclusiva Plus Size: Caimento perfeito projetado para valorizar o corpo com conforto.',
      'Cós Alto e Anatômico: Garante firmeza e suporte na região abdominal durante os exercícios.',
      'Alta Compressão: Reduz a vibração muscular e melhora o rendimento nos treinos.',
      'Costuras Reforçadas: Máxima durabilidade e resistência contra rasgos durante movimentos intensos.'
    ],
    howToUse: 'Ideal para academia, musculação, crossfit, ioga, corrida ou uso casual. Vista a bermuda e combine-a com tops ou camisetas de sua preferência para um look de treino completo e estiloso.'
  },
  {
    id: 'prod-shorts-bolso-flow',
    name: 'SHORTS COM BOLSO FLOW',
    category: 'Roupas',
    price: 129.6,
    listPrice: 129.6,
    rating: 5,
    reviewsCount: 50,
    shortDescription: 'Eleve o seu treino e aumente a sua performance com o shorts com bolso no trilobal FLOW! Leve, macio, com toque levemente brilhante e secagem rápida.',
    fullDescription: 'Eleve o seu treino e aumente a sua performance com o shorts com bolso no trilobal FLOW! Confeccionado em tecido trilobal FLOW leve e macio com toque levemente brilhante, possui secagem rápida e um bolso lateral discreto e seguro para guardar celular, chave ou outros itens pequenos sem atrapalhar seus movimentos. Caimento moderno e solto que dá total liberdade de movimentos.',
    image: 'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/66881a888b43e/f9c2a211-ec41-4521-bf2e-12e3a7437caf-66881e4948a49.jpeg',
    additionalImages: [
      'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/66881a888b43e/15988845-99f3-49e5-bf96-77c52515da85-66881e4acdeea.jpeg'
    ],
    colors: [
      {
        name: 'AZUL/AZUL CLARO',
        code: 'azul-azul-claro',
        hex: '#5B7BBD',
        image: 'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/66881a888b43e/f9c2a211-ec41-4521-bf2e-12e3a7437caf-66881e4948a49.jpeg',
        additionalImages: [
          'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/66881a888b43e/15988845-99f3-49e5-bf96-77c52515da85-66881e4acdeea.jpeg'
        ]
      },
      {
        name: 'MARSALA/ROSE',
        code: 'marsala-rose',
        hex: '#800020',
        image: 'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/66881a888b43e/7557ad26-5530-4325-85f7-6c907322a660-66881e4c23d81.jpeg',
        additionalImages: [
          'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/66881a888b43e/6cb341ca-6207-4cd1-93c4-ad736543d04a-66881e4dae33a.jpeg'
        ]
      },
      {
        name: 'PRETO/VERDE CLARO',
        code: 'preto-verde-claro',
        hex: '#111111',
        image: 'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/66881a888b43e/d530c367-ee31-4933-abbd-b9fac017788f-66881e4e391b4.jpeg',
        additionalImages: [
          'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/66881a888b43e/b67fe350-edde-4e96-a03f-f927688036ab-66881e4fab391.jpeg'
        ]
      },
      {
        name: 'VERDE/VERDE MUSGO',
        code: 'verde-verde-musgo',
        hex: '#2E8B57',
        image: 'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/66881a888b43e/0997893a-c880-4c92-a0ef-20e7c12ce0f8-66881e50e7dd4.jpeg',
        additionalImages: [
          'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/66881a888b43e/e1d3e4b3-7d16-4fd7-b484-9423020eafc2-66881e524de2a.jpeg'
        ]
      }
    ],
    benefits: [
      'Tecido Trilobal FLOW: Leve, macio, com toque levemente brilhante e secagem rápida, te deixando fresca e confortável.',
      'Bolso lateral discreto: Guarde celular, chave ou outros itens pequenos com segurança e sem atrapalhar seus movimentos.',
      'Design FLOW: Caimento moderno e solto que dá total liberdade de movimento para qualquer atividade.',
      'Perfeito para: Academia, corrida, caminhada, yoga, pilates e para o seu dia a dia.',
      'Conforto e Praticidade: Une secagem rápida e bolsos seguros para objetos essenciais.'
    ],
    howToUse: 'Ideal para academia, corrida, caminhada, yoga, pilates e para o seu dia a dia. Combine-o com seus tops, camisetas e blusas fitness favoritas para ter o máximo rendimento e conforto durante os exercícios.'
  },
  {
    id: 'prod-top-plus-trinity',
    name: 'TOP PLUS TRINITY',
    category: 'Roupas',
    price: 139.9,
    rating: 5,
    reviewsCount: 42,
    shortDescription: 'Sinta-se poderosa e confortável com o top Trinity Fitness plus size! O tecido trilobal proporciona ajuste perfeito e suporte ideal para seus treinos, enquanto o design moderno valoriza suas curvas.',
    fullDescription: 'Sinta-se poderosa e confortável com o top Trinity Fitness plus size! O tecido trilobal proporciona ajuste perfeito e suporte ideal para seus treinos, enquanto o design moderno valoriza suas curvas. Confeccionado com costuras reforçadas e acabamento premium para garantir segurança e durabilidade em qualquer intensidade de exercício.',
    volumeOrWeight: 'Plus Size',
    isBestSeller: true,
    isNew: true,
    image: 'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/66ba26a33ffa4/img_9375-66ba5e2513f70.jpeg',
    additionalImages: [
      'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/66ba26a33ffa4/img_9378-66ba5e257b9c9.jpeg'
    ],
    colors: [
      {
        name: 'AZUL/PINK',
        code: 'azul-pink',
        hex: '#e63e6d',
        image: 'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/66ba26a33ffa4/img_9375-66ba5e2513f70.jpeg',
        additionalImages: [
          'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/66ba26a33ffa4/img_9378-66ba5e257b9c9.jpeg'
        ]
      },
      {
        name: 'AZUL/LILAS',
        code: 'azul-lilas',
        hex: '#5B7BBD',
        image: 'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/66ba26a33ffa4/img_2299-66ba5e233c119.jpeg',
        additionalImages: [
          'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/66ba26a33ffa4/img_9372-66ba5e249bbf5.jpeg'
        ]
      },
      {
        name: 'CINZA/VERDE',
        code: 'cinza-verde',
        hex: '#407A5B',
        image: 'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/66ba26a33ffa4/img_9354-66ba5e25d479a.jpeg',
        additionalImages: [
          'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/66ba26a33ffa4/img_2288-66ba5e263fbe6.jpeg'
        ]
      },
      {
        name: 'PRETO/AZUL',
        code: 'preto-azul',
        hex: '#111111',
        image: 'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/66ba26a33ffa4/img_9361-66ba5e2693a29.jpeg',
        additionalImages: [
          'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/66ba26a33ffa4/img_9366-66ba5e2700afa.jpeg'
        ]
      }
    ],
    benefits: [
      'Tecido trilobal de alta qualidade que proporciona brilho sofisticado e ajuste perfeito.',
      'Suporte ideal para treinos e atividades físicas de qualquer intensidade.',
      'Design moderno com recortes coloridos que valorizam as curvas.',
      'Modelagem plus size extremamente confortável e segura.'
    ],
    howToUse: 'Ideal para ser usado durante treinos de musculação, corrida, ioga ou no dia a dia para compor um look fitness confortável e estiloso.'
  },
  {
    id: 'prod-short-saia-freedom',
    name: 'SHORT SAIA FITNESS FREEDOM',
    category: 'Roupas',
    price: 159.6,
    rating: 5,
    reviewsCount: 38,
    shortDescription: 'Estilo e praticidade. O shorts saia possui tecido respirável, design moderno e bolsos espaçosos para seus pertences. Ideal para treinos ao ar livre ou academia.',
    fullDescription: 'Estilo e praticidade. O shorts saia possui tecido respirável, design moderno e bolsos espaçosos para seus pertences. Confeccionado com tecidos premium de alta durabilidade que não ficam transparentes e oferecem cós anatômico para suporte ideal em treinos ao ar livre ou na academia.',
    volumeOrWeight: 'P a GG',
    isBestSeller: true,
    isNew: true,
    image: 'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/67a2a7a772a06/861a477d-46bc-4d65-ac1e-b01bc4594245-67a2abb4f334a.jpeg',
    additionalImages: [
      'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/67a2a7a772a06/b79e1511-b55a-4759-8496-85b7e0fa6f0a-67a2abb727afc.jpeg',
      'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/67a2a7a772a06/8fce350e-45ba-454c-addb-d774416ba553-67a2abb7ba092.jpeg'
    ],
    colors: [
      {
        name: 'PRETO X ROSA',
        code: 'preto-rosa',
        hex: '#E63E6D',
        image: 'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/67a2a7a772a06/861a477d-46bc-4d65-ac1e-b01bc4594245-67a2abb4f334a.jpeg',
        additionalImages: [
          'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/67a2a7a772a06/b79e1511-b55a-4759-8496-85b7e0fa6f0a-67a2abb727afc.jpeg',
          'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/67a2a7a772a06/8fce350e-45ba-454c-addb-d774416ba553-67a2abb7ba092.jpeg'
        ]
      },
      {
        name: 'PRETO X AZUL',
        code: 'preto-azul',
        hex: '#3B5998',
        image: 'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/67a2a7a772a06/3a70c1b8-5435-4311-895b-4a29826df94b-67a2abaab4e9e.jpeg',
        additionalImages: [
          'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/67a2a7a772a06/c720b2c2-9ae5-403e-a8c6-bf29fea787ef-67a2abacec972.jpeg',
          'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/67a2a7a772a06/786f7908-b5b5-4291-8a07-22322763b710-67a2abade2dc3.jpeg'
        ]
      },
      {
        name: 'PRETO X MESCLA',
        code: 'preto-mescla',
        hex: '#7F8C8D',
        image: 'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/67a2a7a772a06/d93c833d-ce91-432b-b55e-34bc74bb20d8-67a2abb0298f6.jpeg',
        additionalImages: [
          'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/67a2a7a772a06/3b7f1c74-4fd1-44a2-9c05-f308d5894c03-67a2abb21c6ab.jpeg',
          'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/67a2a7a772a06/27122669-6e06-437a-bf65-704083622871-67a2abb2b64df.jpeg'
        ]
      },
      {
        name: 'PRETO X VERDE',
        code: 'preto-verde',
        hex: '#27AE60',
        image: 'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/67a2a7a772a06/626db0ab-3a50-4c55-8732-979d5c68bdcb-67a2abb9c9ccd.jpeg',
        additionalImages: [
          'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/67a2a7a772a06/b9dd15a3-99d0-4830-a34f-36b800587cf4-67a2abbc107d3.jpeg',
          'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/67a2a7a772a06/7dfd07df-7117-4cac-a802-85eebf00ea91-67a2abbca1a32.jpeg'
        ]
      },
      {
        name: 'PRETO X VERDE CLARO',
        code: 'preto-verde-claro',
        hex: '#98FB98',
        image: 'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/67a2a7a772a06/c25ddd45-87a1-42ee-b4e5-61800eb1dbe0-67a2abbeb439c.jpeg',
        additionalImages: [
          'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/67a2a7a772a06/11d383a8-d7d5-46fa-8a47-860ad220474b-67a2abc0c8673.jpeg',
          'https://cdn.sistemawbuy.com.br/arquivos/81b473f9cf63e94b2394cceecf2bce75/produtos/67a2a7a772a06/69b4271a-3ba7-4b1b-9eb5-e93d3348df60-67a2abc1923a5.jpeg'
        ]
      }
    ],
    benefits: [
      'Tecido respirável de alta performance ideal para academia ou treinos ao ar livre.',
      'Design moderno de shorts saia que combina estilo, conforto e liberdade de movimento.',
      'Bolsos espaçosos e discretos integrados para guardar pertences com segurança.',
      'Cós largo anatômico que modela e mantém a peça no lugar durante exercícios.'
    ],
    howToUse: 'Perfeito para atividades físicas como musculação, tênis, corrida, caminhadas ao ar livre ou para compor um look esportivo casual no dia a dia.'
  }
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    title: 'Sua pele radiante todos os dias.',
    subtitle: 'Conheça nossa linha de Skincare Premium recomendada por dermatologistas que transforma sua rotina diária em um ritual de bem-estar.',
    CTA: 'QUERO CONHECER',
    category: 'Skin Care',
    gradient: 'from-[#FDF2F7] to-[#F1D2E1]',
    textColor: 'text-[#D22B75]'
  },
  {
    id: 2,
    title: 'A beleza que realça sua melhor versão.',
    subtitle: 'Maquiagens exclusivas com esqualano e ativos de tratamento para unir a sofisticação da cor com o cuidado profundo da pele.',
    CTA: 'VER PRODUTOS',
    category: 'Maquiagem',
    gradient: 'from-[#FCF1E6] to-[#EFD9C5]',
    textColor: 'text-[#B05B1E]'
  },
  {
    id: 3,
    title: 'Fragrâncias Autorais Duas Irmãs.',
    subtitle: 'Famílias olfativas marcantes desenvolvidas no sul da França para despertar memórias preciosas e fixação insuperável de luxo.',
    CTA: 'EXPLORAR PERFUMES',
    category: 'Perfumaria',
    gradient: 'from-[#F5E6FC] to-[#E3C5EF]',
    textColor: 'text-[#6C2BB0]'
  }
];
