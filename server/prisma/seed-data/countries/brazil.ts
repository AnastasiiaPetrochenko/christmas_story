import type { SeedCountryProfile } from '../types.js';

const brazil: SeedCountryProfile = {
  iso2: 'BR',
  slug: 'brazil',
  tagline: 'A midnight feast in midsummer, with rabanadas, panetone and a tree that floats',
  summary:
    'In Brazil, Christmas (Natal) arrives at the height of summer. Schools are on holiday, beaches are full and the days are long and hot, yet many of the traditions were inherited from Portugal and Europe: a decorated pine tree, snowy cotton-wool scenes in shop windows and a Papai Noel (Father Christmas) sweating in his red velvet suit.\n\n' +
    'Brazil has one of the largest Catholic populations in the world, alongside fast-growing evangelical churches, so faith remains an important part of the season for many families. But above all, Natal is a time for family: relatives travel across the country to share the late-night Ceia de Natal on Christmas Eve, exchange gifts at midnight and spend Christmas Day relaxing, often by the pool or the sea.',
  celebrationDates: '24–25 December (season until Dia de Reis, 6 January)',
  celebrationOverview:
    'Christmas Eve is the main event. Families gather in the evening, often dressed in new or white clothes, and the Ceia de Natal (Christmas supper) is served late, frequently at midnight. Many Catholics attend the Missa do Galo, the "Rooster\'s Mass", either before the meal or around midnight. When the clock strikes twelve, people hug, wish each other "Feliz Natal" and open presents, sometimes after a game of amigo secreto.\n\n' +
    'Christmas Day itself is calm: lunch is often leftovers from the ceia, and many people head to the beach or a family barbecue. The festive season continues to New Year\'s Eve (Réveillon), when crowds dressed in white gather on beaches such as Copacabana, and in many regions it formally closes on 6 January, Dia de Reis, when folk groups of Folia de Reis go from house to house singing.',
  decorationsOverview:
    'Homes display a Christmas tree and, in many Catholic families, a presépio (nativity scene), sometimes with the baby Jesus added only at midnight on Christmas Eve. Cities compete with elaborate light shows: avenues in São Paulo glitter with decorations, the mountain town of Gramado in Rio Grande do Sul stages its Natal Luz festival with parades and illuminations, and in some years Rio de Janeiro has floated an enormous illuminated tree on the Lagoa Rodrigo de Freitas lagoon.',
  cover: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/%C3%81rvore_de_Natal_da_Lagoa_2011_%281%29_%286551669791%29.jpg/1280px-%C3%81rvore_de_Natal_da_Lagoa_2011_%281%29_%286551669791%29.jpg',
    credit: 'Photo: Leandro Neumann Ciuffo / Wikimedia Commons, CC BY 2.0',
    alt: 'The illuminated floating Christmas tree on Rio de Janeiro\'s Lagoa Rodrigo de Freitas, reflected in the water at night',
  },
  traditions: [
    {
      slug: 'ceia-de-natal',
      title: 'Ceia de Natal',
      localName: 'Ceia de Natal',
      kind: 'CUSTOM',
      prevalence: 'NATIONAL',
      summary:
        'The Christmas Eve supper, traditionally served around midnight, is the heart of the Brazilian Christmas.',
      description:
        'The Ceia de Natal is a long, generous meal that brings the extended family together late on 24 December. The table typically holds a roast turkey or chicken, a glazed pork leg (pernil) or ham, rice (often arroz à grega, with diced vegetables and raisins), farofa, salpicão salad and, in many families, a Portuguese-style bacalhau (salt cod) dish. Bowls of nuts, dried fruits and fresh tropical fruit sit alongside rabanadas and panetone.\n\n' +
        'Many of these dishes are inherited from European winter feasts, which is why Brazilians sometimes joke about eating heavy roasts and nuts in 35 °C heat. Regional touches are common too, from seafood in coastal towns to dishes such as pato no tucupi (duck in a cassava broth) in the Amazonian state of Pará.',
    },
    {
      slug: 'missa-do-galo',
      title: 'Missa do Galo',
      localName: 'Missa do Galo',
      kind: 'CELEBRATION',
      prevalence: 'NATIONAL',
      summary:
        'The "Rooster\'s Mass", the Catholic Mass of Christmas night, traditionally celebrated at midnight.',
      description:
        'The Missa do Galo takes its name from the old legend that a rooster crowed to announce the birth of Jesus at midnight. Like the Misa de Gallo in Spain and Latin America, it is celebrated on the night of 24 December and is one of the most attended Masses of the year in Brazil.\n\n' +
        'Traditionally held at midnight, it is now often celebrated earlier in the evening so that families can return home for the ceia. Churches are decorated with flowers and presépios, and the Mass is full of familiar carols such as "Noite Feliz", the Portuguese version of "Silent Night".',
    },
    {
      slug: 'amigo-secreto',
      title: 'Amigo Secreto',
      localName: 'Amigo secreto / Amigo oculto',
      kind: 'CUSTOM',
      prevalence: 'NATIONAL',
      summary:
        'A Secret Santa gift exchange played in families, offices and groups of friends, with a playful reveal.',
      description:
        'In the weeks before Christmas, names are drawn from a hat (or, these days, an app) and each person secretly buys a gift for the name they drew. The game is called amigo secreto in most of Brazil and amigo oculto in some regions, notably Minas Gerais.\n\n' +
        'The fun is in the reveal. On the day of the exchange, each person describes their secret friend with clues ("my amigo secreto is someone who always arrives late...") while everyone tries to guess, then hands over the gift. The person who receives it goes next, so the game passes around the whole room. Some groups also play "amigo da onça", a joke version with silly or deliberately bad presents.',
    },
    {
      slug: 'arvore-de-natal-da-lagoa',
      title: 'Rio\'s Floating Christmas Tree',
      localName: 'Árvore de Natal da Lagoa',
      kind: 'DECORATION',
      prevalence: 'REGIONAL',
      summary:
        'An enormous illuminated tree set on a floating platform in Rio de Janeiro\'s Lagoa Rodrigo de Freitas.',
      description:
        'Since the 1990s, Rio de Janeiro has at times celebrated Christmas with a giant illuminated tree mounted on pontoons in the Lagoa Rodrigo de Freitas, the lagoon behind Ipanema and Leblon. Built from a metal frame covered with millions of small lights, the tree has been recognised as the world\'s largest floating Christmas tree, and its nightly light shows draw crowds to the lagoon\'s edge.\n\n' +
        'The tree depends on private sponsorship and has not been set up every year; there have been several seasons without it. When it does appear, the lighting ceremony is a major event for Rio, and an evening walk or bike ride around the lagoon to see it is a favourite family outing.',
      image: {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/%C3%81rvore_de_Natal_da_Lagoa_2010_%282%29_%285239337367%29.jpg/1280px-%C3%81rvore_de_Natal_da_Lagoa_2010_%282%29_%285239337367%29.jpg',
        credit: 'Photo: Leandro Neumann Ciuffo / Wikimedia Commons, CC BY 2.0',
        alt: 'The floating Christmas tree lit up at dusk on the Lagoa, with green hills behind',
      },
    },
    {
      slug: 'folia-de-reis',
      title: 'Folia de Reis',
      localName: 'Folia de Reis',
      kind: 'MUSIC',
      prevalence: 'REGIONAL',
      summary:
        'Folk groups representing the Three Kings travel from house to house singing between Christmas and 6 January.',
      description:
        'The Folia de Reis (also called Reisado in parts of the north-east) is a Catholic folk tradition brought from Portugal and transformed in Brazil. Groups of musicians and singers, called foliões, carry a decorated banner and go from house to house between 24 December and Dia de Reis on 6 January, re-enacting the journey of the Three Wise Men.\n\n' +
        'The groups play violas, accordions, drums and tambourines, and often include masked clown figures (palhaços) who dance and joke. Households welcome them with food and drink and offer a donation in return for blessings. The tradition is especially strong in Minas Gerais, Espírito Santo, Goiás, the São Paulo countryside and the north-east.',
      image: {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/69%C2%BA_Encontro_Nacional_de_Folia_de_Rei_de_Muqui_2019.jpg/1280px-69%C2%BA_Encontro_Nacional_de_Folia_de_Rei_de_Muqui_2019.jpg',
        credit: 'Photo: Aandradevix / Wikimedia Commons, CC BY-SA 4.0',
        alt: 'A Folia de Reis group with an accordionist, ribbon costumes and a masked clown parading through a street in Muqui',
      },
    },
  ],
  dishes: [
    {
      slug: 'rabanada',
      name: 'Rabanada',
      localName: 'Rabanada',
      course: 'DESSERT',
      description:
        'Thick slices of day-old bread soaked in sweet milk and egg, fried until golden and rolled in cinnamon sugar.',
      story:
        'Rabanada came to Brazil from Portugal, where it is a classic Christmas sweet, and is a close cousin of French toast and Spanish torrijas. It was born as a thrifty way of using up stale bread, but today it is a dessert many Brazilians only eat at Christmas. Bakeries pile trays of rabanadas in their windows in December, and families fry batches at home for the ceia.',
      image: {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Rabanada_com_a%C3%A7%C3%BAcar.jpg/1280px-Rabanada_com_a%C3%A7%C3%BAcar.jpg',
        credit: 'Photo: Márcia Cristina Machado / Wikimedia Commons, CC BY-SA 4.0',
        alt: 'A platter of golden rabanadas coated in cinnamon sugar',
      },
      featured: true,
      recipe: {
        servings: 8,
        prepMinutes: 15,
        cookMinutes: 20,
        difficulty: 'EASY',
        ingredients: [
          { quantity: '1 (about 400 g)', item: 'day-old baguette or 6 Brazilian pão francês rolls' },
          { quantity: '500 ml (2 cups)', item: 'whole milk' },
          { quantity: '200 g (about ½ can)', item: 'sweetened condensed milk (or 4 tbsp sugar)' },
          { quantity: '1 tsp', item: 'vanilla extract or a strip of lemon peel' },
          { quantity: '3', item: 'eggs, beaten' },
          { quantity: 'about 500 ml (2 cups)', item: 'vegetable oil, for frying' },
          { quantity: '100 g (½ cup)', item: 'sugar, for coating' },
          { quantity: '2 tsp', item: 'ground cinnamon, for coating' },
        ],
        steps: [
          'Cut the bread into slices about 2.5 cm (1 in) thick, slightly on the diagonal.',
          'Whisk the milk, condensed milk and vanilla in a shallow dish. Put the beaten eggs in a second dish.',
          'Mix the sugar and cinnamon on a plate.',
          'Heat the oil in a deep frying pan to about 170 °C (340 °F).',
          'Dip each slice in the sweet milk until soaked but not falling apart, then let excess drip off and dip it in the egg.',
          'Fry a few slices at a time for 1–2 minutes per side until deep golden. Drain on kitchen paper.',
          'While still warm, roll each rabanada in cinnamon sugar. Serve warm or at room temperature.',
        ],
        tips: 'For a lighter version, bake the soaked and egged slices on a buttered tray at 200 °C (400 °F) for about 20 minutes, turning once, then coat in cinnamon sugar.',
      },
    },
    {
      slug: 'farofa-natalina',
      name: 'Festive Farofa',
      localName: 'Farofa',
      course: 'SIDE',
      description:
        'Toasted cassava flour cooked in butter with onion, bacon and egg, served alongside the Christmas roasts.',
      story:
        'Farofa is one of Brazil\'s most essential side dishes, made from toasted manioc (cassava) flour, an ingredient inherited from Indigenous cooking. Every family has its own version, but the Christmas farofa is usually richer than the everyday one, studded with bacon, eggs, raisins, olives or even chopped prunes and nuts. It is spooned over rice and turkey to soak up the juices, and is often used as a stuffing for the bird.',
      image: {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Farofa_de_cebola.jpg/1280px-Farofa_de_cebola.jpg',
        credit: 'Photo: Melsj / Wikimedia Commons, CC BY-SA 4.0',
        alt: 'A white bowl of golden onion farofa',
      },
      recipe: {
        servings: 8,
        prepMinutes: 10,
        cookMinutes: 15,
        difficulty: 'EASY',
        ingredients: [
          { quantity: '100 g (3½ oz)', item: 'smoked bacon, diced' },
          { quantity: '60 g (4 tbsp)', item: 'butter' },
          { quantity: '1', item: 'onion, finely chopped' },
          { quantity: '2', item: 'garlic cloves, crushed' },
          { quantity: '2', item: 'eggs, lightly beaten' },
          { quantity: '250 g (2 cups)', item: 'farinha de mandioca torrada (toasted cassava flour)' },
          { quantity: '40 g (¼ cup)', item: 'raisins (optional)' },
          { quantity: '3 tbsp', item: 'chopped parsley and spring onion' },
          { quantity: 'to taste', item: 'salt and black pepper' },
        ],
        steps: [
          'Fry the bacon in a large frying pan over medium heat until crisp and the fat has rendered.',
          'Add the butter and onion and cook for 5 minutes until soft and golden, then add the garlic for 1 minute.',
          'Push everything to the side, pour the eggs into the pan and scramble them lightly, breaking them into small pieces.',
          'Lower the heat and add the cassava flour a little at a time, stirring constantly so it absorbs the fat evenly.',
          'Toast for 5–7 minutes, stirring, until the farofa is golden, fragrant and loose. Add more butter if it seems dry.',
          'Stir in the raisins and herbs, season with salt and pepper, and serve warm or at room temperature.',
        ],
        tips: 'Look for cassava flour labelled "farinha de mandioca" in Brazilian or Latin American shops; tapioca starch is not a substitute.',
      },
    },
    {
      slug: 'salpicao',
      name: 'Salpicão',
      localName: 'Salpicão',
      course: 'SIDE',
      description:
        'A creamy, colourful chicken salad with vegetables, apple and raisins, crowned with crunchy potato sticks.',
      story:
        'Salpicão is a refreshing counterpoint to the hot roasts of the Brazilian Christmas table and is especially welcome in the summer heat. Its name comes from the Spanish and Portuguese "salpicón", meaning a dish of finely chopped ingredients. The Brazilian version, with shredded chicken, mayonnaise and a generous topping of batata palha (shoestring potato crisps), is a fixture at Christmas and New Year parties.',
      image: {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Salpic%C3%A3o_1.jpg/1280px-Salpic%C3%A3o_1.jpg',
        credit: 'Photo: Melsj / Wikimedia Commons, CC BY-SA 4.0',
        alt: 'Salpicão topped with crispy shoestring potatoes and sliced spring onions',
      },
      recipe: {
        servings: 8,
        prepMinutes: 30,
        cookMinutes: 20,
        difficulty: 'EASY',
        ingredients: [
          { quantity: '600 g (1⅓ lb)', item: 'boneless chicken breast' },
          { quantity: '1', item: 'bay leaf' },
          { quantity: '1 large', item: 'carrot, coarsely grated' },
          { quantity: '1', item: 'green apple, diced' },
          { quantity: '1 stalk', item: 'celery, finely sliced' },
          { quantity: '150 g (1 cup)', item: 'sweetcorn kernels' },
          { quantity: '150 g (1 cup)', item: 'cooked ham, diced (optional)' },
          { quantity: '60 g (⅓ cup)', item: 'raisins' },
          { quantity: '200 g (¾ cup)', item: 'mayonnaise' },
          { quantity: '2 tbsp', item: 'lemon juice' },
          { quantity: '3 tbsp', item: 'chopped parsley and spring onion' },
          { quantity: '100 g (3½ oz)', item: 'batata palha (shoestring potato sticks)' },
          { quantity: 'to taste', item: 'salt and black pepper' },
        ],
        steps: [
          'Poach the chicken with the bay leaf and a pinch of salt in simmering water for 15–20 minutes until cooked through. Cool, then shred finely.',
          'Toss the diced apple with the lemon juice to stop it browning.',
          'In a large bowl mix the chicken, carrot, apple, celery, sweetcorn, ham and raisins.',
          'Fold in the mayonnaise and herbs and season with salt and pepper.',
          'Chill for at least 1 hour.',
          'Just before serving, cover the top generously with batata palha so it stays crunchy.',
        ],
      },
    },
    {
      slug: 'panetone',
      name: 'Panetone',
      localName: 'Panetone / Chocotone',
      course: 'BAKED',
      description:
        'A tall, airy sweet bread studded with candied fruit or chocolate chips, sold everywhere in Brazil at Christmas.',
      story:
        'Panetone arrived with Italian immigrants, who settled in large numbers in São Paulo from the late nineteenth century. Brazilian bakeries and manufacturers made it a national Christmas staple, and from November supermarket aisles are stacked high with boxes. Brazil also popularised the chocotone, a version with chocolate chips instead of candied fruit, and many families have strong opinions about which is better. Slices are eaten for breakfast, offered to visitors with coffee and given as gifts to colleagues and neighbours.',
      image: {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Panettone_-_Nicolettone_2017_-_IMG_7085_%2831752542285%29.jpg/1280px-Panettone_-_Nicolettone_2017_-_IMG_7085_%2831752542285%29.jpg',
        credit: 'Photo: N i c o l a from Fiumicino (Rome), Italy / Wikimedia Commons, CC BY 2.0',
        alt: 'A tall panettone cut open to show its fruit-studded crumb, in front of Christmas lights',
      },
    },
  ],
  greetings: [
    { language: 'Portuguese', phrase: 'Feliz Natal!', translation: 'Merry Christmas!' },
    { language: 'Portuguese', phrase: 'Boas Festas!', translation: 'Happy holidays!' },
    { language: 'Portuguese', phrase: 'Feliz Ano Novo!', translation: 'Happy New Year!' },
  ],
  facts: [
    'Brazilian workers receive a "13th salary" (décimo terceiro salário), an extra month\'s pay whose final instalment is due by 20 December, which helps fund Christmas shopping.',
    'Christmas falls in the Brazilian summer, during the long school holidays.',
    'The Brazilian postal service runs a long-standing campaign, "Papai Noel dos Correios", in which members of the public adopt letters written to Santa by children and buy their gifts.',
    'The Christmas song "Noite Feliz" is the Portuguese version of "Silent Night".',
  ],
  communityPosts: [
    {
      authorUsername: 'camila_bh',
      authorDisplayName: 'Camila',
      authorBio: 'Mineira, architect, and the official organiser of every family amigo oculto.',
      city: 'Belo Horizonte',
      category: 'family-celebration',
      title: 'Our amigo oculto has rules (lots of rules)',
      body:
        'Here in Minas we say amigo oculto, and in my family it is serious business. We draw names on the first Sunday of December at my grandmother\'s lunch, and there is a strict price limit that my uncle tries to break every single year.\n\n' +
        'On Christmas Eve, after the ceia and before midnight, we sit in a big circle in the living room. Whoever starts has to describe their person without giving it away too quickly. My grandmother always gives the funniest clues ("my amigo oculto snores and thinks he is a great cook") and everybody screams the answer.\n\n' +
        'It takes almost an hour with thirty of us, but it is the part of Christmas the kids talk about all year.',
      images: [],
      comments: [
        {
          authorUsername: 'rafael_rio',
          authorDisplayName: 'Rafael',
          body: 'Ha! In Rio we call it amigo secreto, but the uncle who breaks the price limit is a national institution.',
        },
        {
          authorUsername: 'juliana_poa',
          authorDisplayName: 'Juliana',
          body: 'Thirty people in one amigo oculto?! Respect. Ours is twelve and it already takes forever.',
        },
      ],
    },
    {
      authorUsername: 'rafael_rio',
      authorDisplayName: 'Rafael',
      authorBio: 'Carioca, cyclist, cook of the family rabanadas since I was fifteen.',
      city: 'Rio de Janeiro',
      category: 'food',
      title: 'Frying rabanadas at 10 p.m. on Christmas Eve',
      body:
        'My mother handed me the rabanada job when I was a teenager and I never managed to give it back. Every 24 December, while everyone else is setting the table, I am in the kitchen with a mountain of stale bread from the bakery, a bowl of sweet milk and a frying pan.\n\n' +
        'In our family the rabanadas have to be ready before midnight, when we hug, say "Feliz Natal" and finally eat. It is always over 30 degrees, so the kitchen is like a sauna, but the smell of cinnamon makes it worth it.\n\n' +
        'Some years, before the ceia, we cycle around the Lagoa to see the floating tree. When it is there, it really feels like Christmas in Rio.',
      images: [
        {
          url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/%C3%81rvore_de_Natal_da_Lagoa_2010_%282%29_%285239337367%29.jpg/1280px-%C3%81rvore_de_Natal_da_Lagoa_2010_%282%29_%285239337367%29.jpg',
          credit: 'Photo: Leandro Neumann Ciuffo / Wikimedia Commons, CC BY 2.0',
          alt: 'Rio\'s floating Christmas tree lit up on the Lagoa at dusk',
        },
      ],
      recipe: {
        servings: 6,
        prepMinutes: 10,
        cookMinutes: 15,
        difficulty: 'EASY',
        ingredients: [
          { quantity: '6', item: 'day-old pão francês rolls, sliced thickly' },
          { quantity: '400 ml', item: 'milk mixed with 4 tbsp condensed milk' },
          { quantity: '2', item: 'eggs, beaten' },
          { quantity: 'as needed', item: 'oil, for frying' },
          { quantity: '6 tbsp', item: 'sugar' },
          { quantity: '1 tbsp', item: 'ground cinnamon' },
          { quantity: '1', item: 'orange, finely grated zest' },
        ],
        steps: [
          'Soak each slice briefly in the sweet milk, then dip in the beaten egg.',
          'Fry in hot oil until golden on both sides and drain on paper.',
          'Roll in cinnamon sugar while hot. My secret: a little orange zest in the sugar.',
        ],
      },
      comments: [
        {
          authorUsername: 'camila_bh',
          authorDisplayName: 'Camila',
          body: 'Orange zest in the sugar, I am stealing this idea for this year!',
        },
      ],
    },
  ],
};

export default brazil;
