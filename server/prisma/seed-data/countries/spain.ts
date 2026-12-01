import type { SeedCountryProfile } from '../types.js';

const spain: SeedCountryProfile = {
  iso2: 'ES',
  slug: 'spain',
  tagline: 'Lottery luck, twelve lucky grapes and Three Kings bearing gifts',
  summary:
    "Christmas in Spain is a long, sociable season that stretches from the Christmas lottery draw on 22 December all the way to Epiphany on 6 January. Streets glow with lights, plazas fill with nativity-figure markets, and families gather around generous tables of seafood, roast meats and almond sweets.\n\nThe heart of the season is shared time: Nochebuena (Christmas Eve) dinner with the extended family, the countdown to New Year with twelve grapes in hand, and the arrival of the Three Kings, who for many Spanish children are the true bringers of presents. Regional traditions add colour, from Catalonia's gift-giving log, the Tió, to the mischievous caganer hidden in nativity scenes.",
  celebrationDates: '22 December – 6 January',
  celebrationOverview:
    "The season unofficially opens on 22 December with the televised Lotería de Navidad draw, when children from Madrid's San Ildefonso school sing out the winning numbers. On 24 December, Nochebuena, families come together for a long evening meal, and some still attend the Misa del Gallo (Midnight Mass). Christmas Day (25 December) is calmer, often spent over a big lunch; in Catalonia 26 December, Sant Esteve, is also a holiday with its own family meal.\n\nNew Year's Eve (Nochevieja) ends with the twelve grapes eaten to the chimes of midnight. The festivities close with Epiphany: on the evening of 5 January towns hold the Cabalgata de Reyes parade, children leave out their shoes, and on the morning of 6 January they find gifts from the Three Kings before the family shares a roscón de reyes.",
  decorationsOverview:
    "Nativity scenes (belenes, or pessebres in Catalan) are the most traditional decoration, from small sets on a sideboard to huge displays in town halls, churches and squares; Christmas markets such as the one in Madrid's Plaza Mayor sell figures, moss and miniature buildings to build them. Christmas trees are now common in homes too, and city centres compete with elaborate street lighting. Poinsettias (flor de Pascua) decorate windows and tables throughout the season.",
  cover: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Alumbrado_navide%C3%B1o_en_Madrid_2017%2C_Gran_V%C3%ADa%2C_01.jpg/1280px-Alumbrado_navide%C3%B1o_en_Madrid_2017%2C_Gran_V%C3%ADa%2C_01.jpg',
    credit: 'Photo: Malopez 21 / Wikimedia Commons, CC BY-SA 4.0',
    alt: 'Blue and white Christmas lights strung above Gran Vía in Madrid at night',
  },
  traditions: [
    {
      slug: 'el-gordo-christmas-lottery',
      title: 'El Gordo – the Christmas Lottery',
      localName: 'Lotería de Navidad',
      kind: 'CUSTOM',
      prevalence: 'NATIONAL',
      summary: 'On 22 December the whole country listens as children sing out the winning numbers of the Christmas lottery.',
      description:
        "The Lotería de Navidad has been held since 1812 and is one of the oldest lotteries in the world still running. Its top prize is nicknamed El Gordo, \"the fat one\". Tickets are expensive, so they are usually bought in tenths (décimos) and shared between families, friends, colleagues and neighbourhood bars, which means that a winning number can bring luck to a whole office or village at once.\n\nOn the morning of 22 December the draw is broadcast live from Madrid, and pupils of the San Ildefonso school sing the numbers and prizes in a distinctive chant. For many people, hearing that sing-song on the radio or TV is the moment Christmas really begins.",
      image: {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Madrid_-_Loter%C3%ADa_Navidad_-_141203_110431.jpg/1280px-Madrid_-_Loter%C3%ADa_Navidad_-_141203_110431.jpg',
        credit: 'Photo: Barcex / Wikimedia Commons, CC BY-SA 3.0',
        alt: 'People queuing at the Puerta del Sol in Madrid to buy Christmas lottery tickets',
      },
    },
    {
      slug: 'spain-twelve-grapes',
      title: 'The Twelve Grapes of Luck',
      localName: 'Las doce uvas de la suerte',
      kind: 'CUSTOM',
      prevalence: 'NATIONAL',
      summary: 'At midnight on New Year\'s Eve, Spaniards eat one grape for each chime of the clock to bring luck for every month.',
      description:
        "As midnight approaches on 31 December, families and friends gather in front of the television with twelve grapes each. The broadcast usually comes from the clock on the Puerta del Sol in Madrid, where crowds gather in person. With each of the twelve chimes you eat one grape; manage all twelve in time and you are promised a lucky year, one month per grape.\n\nThe custom became widespread in the early twentieth century. Today supermarkets even sell small tins of peeled, seedless grapes to make the challenge easier, and the room usually dissolves into laughter as everyone tries to keep up.",
      image: {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Las_12_uvas_de_Nochevieja._Las_uvas_de_la_suerte_%28Espa%C3%B1a%29.jpg/1280px-Las_12_uvas_de_Nochevieja._Las_uvas_de_la_suerte_%28Espa%C3%B1a%29.jpg',
        credit: 'Photo: Juan Emilio Prades Bel / Wikimedia Commons, CC BY 4.0',
        alt: 'Bags of twelve grapes tied with ribbons, ready for New Year\'s Eve',
      },
    },
    {
      slug: 'cabalgata-de-reyes',
      title: 'The Three Kings Parade',
      localName: 'Cabalgata de Reyes Magos',
      kind: 'CELEBRATION',
      prevalence: 'NATIONAL',
      summary: 'On the evening of 5 January, Melchior, Caspar and Balthazar ride through towns throwing sweets to the crowds.',
      description:
        "For many Spanish children the most magical night of the season is not Christmas Eve but the eve of Epiphany. On 5 January almost every town and city holds a Cabalgata: a parade of floats, music and costumed pages led by the Three Kings, who toss sweets (caramelos) into the crowd. Children often write their letters to the Kings weeks in advance and hand them to royal pages.\n\nBefore going to bed, children leave out their shoes, sometimes with water or food for the Kings' camels. On the morning of 6 January, a public holiday, they wake to presents, and families gather to share a roscón de reyes.",
      image: {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Cabalgata_de_Reyes_Magos_2022-JErez-IMG_20220105_173809.jpg/1280px-Cabalgata_de_Reyes_Magos_2022-JErez-IMG_20220105_173809.jpg',
        credit: 'Photo: El Pantera / Wikimedia Commons, CC BY-SA 4.0',
        alt: 'A colourful Three Kings float throwing sweets to the crowd in Jerez de la Frontera',
      },
    },
    {
      slug: 'spanish-belenes',
      title: 'Nativity Scenes',
      localName: 'Belenes',
      kind: 'DECORATION',
      prevalence: 'NATIONAL',
      summary: 'From tabletop sets to enormous civic displays, the belén is the traditional centrepiece of Spanish Christmas decorating.',
      description:
        "Building a belén (nativity scene) is a cherished family activity in Spain. Beyond the stable with Mary, Joseph and the Child, many belenes recreate a whole landscape: rivers made of foil, moss-covered hills, a castle for Herod, washerwomen, shepherds, bakers and market stalls. The Three Kings are often moved a little closer to the stable each day until they arrive on 6 January.\n\nTown halls, churches and associations put up large public belenes, some with moving figures, and Christmas markets sell figures and accessories so families can add to their scene year after year.",
      image: {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Bel%C3%A9n_Monumental_de_la_Florida_3.jpg/1280px-Bel%C3%A9n_Monumental_de_la_Florida_3.jpg',
        credit: 'Photo: Mentxuwiki / Wikimedia Commons, CC BY-SA 4.0',
        alt: 'Life-size shepherd and goat figures in the outdoor nativity scene of La Florida park, Vitoria-Gasteiz',
      },
    },
    {
      slug: 'caga-tio-and-caganer',
      title: 'Caga Tió and the Caganer',
      localName: 'Tió de Nadal i el caganer',
      kind: 'FOLKLORE',
      prevalence: 'REGIONAL',
      summary: 'In Catalonia a smiling log is fed until Christmas, then tapped with sticks to make it "give" sweets, and a cheeky figure hides in the nativity scene.',
      description:
        "In Catalonia, and in neighbouring Catalan-speaking areas, many families welcome the Tió de Nadal at the start of December: a small log with a painted face, little legs and a red barretina cap. Children \"feed\" it every evening and cover it with a blanket to keep it warm. On Christmas Eve or Christmas Day they tap it with sticks while singing traditional songs, then lift the blanket to find the sweets, turrón and small gifts it has \"produced\".\n\nThe same earthy humour appears in the caganer, a little figure crouching with his trousers down, tucked into a corner of the Catalan pessebre (nativity scene). He has been part of the tradition since at least the eighteenth century and is said to fertilise the earth and bring good luck; today caganers are sold in the likeness of footballers, politicians and celebrities.",
      image: {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Ti%C3%B3_de_Nadal_de_Pinell_de_Brai.jpg/1280px-Ti%C3%B3_de_Nadal_de_Pinell_de_Brai.jpg',
        credit: 'Photo: Juan Emilio Prades Bel / Wikimedia Commons, CC BY 4.0',
        alt: 'A Tió de Nadal log with a painted smiling face, red barretina cap and red blanket',
      },
    },
  ],
  dishes: [
    {
      slug: 'roscon-de-reyes',
      name: 'Kings\' Cake',
      localName: 'Roscón de reyes',
      course: 'BAKED',
      description: 'A ring-shaped sweet bread scented with orange blossom and topped with candied fruit, almonds and sugar.',
      story:
        "The roscón is eaten on 6 January, Epiphany, usually for breakfast or merienda after the children have opened the gifts brought by the Three Kings. Its candied fruit is said to recall the jewels on the Kings' robes. Hidden inside are a small figurine and a dried bean (haba): whoever finds the figurine is crowned king or queen of the day, while whoever finds the bean is, by tradition, expected to pay for next year's roscón. Many bakeries sell it split and filled with whipped cream, cream or chocolate truffle.",
      image: {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Rosc%C3%B3n_de_Reyes_Magos.jpg/1280px-Rosc%C3%B3n_de_Reyes_Magos.jpg',
        credit: 'Photo: Juan Emilio Prades Bel / Wikimedia Commons, CC BY 4.0',
        alt: 'A roscón de reyes decorated with candied orange and fruit, dusted with sugar',
      },
      featured: true,
      recipe: {
        servings: 10,
        prepMinutes: 240,
        cookMinutes: 25,
        difficulty: 'MEDIUM',
        ingredients: [
          { quantity: '500 g (4 cups)', item: 'strong white bread flour' },
          { quantity: '100 g (1/2 cup)', item: 'caster sugar' },
          { quantity: '25 g fresh or 8 g instant dried', item: 'yeast' },
          { quantity: '120 ml (1/2 cup)', item: 'lukewarm whole milk' },
          { quantity: '3', item: 'eggs (2 for the dough, 1 for glazing)' },
          { quantity: '75 g (1/3 cup)', item: 'unsalted butter, softened' },
          { quantity: '2 tbsp', item: 'orange blossom water (agua de azahar)' },
          { quantity: '1 each', item: 'orange and lemon, finely zested' },
          { quantity: '1/2 tsp', item: 'salt' },
          { quantity: '100 g', item: 'candied fruit (orange peel, cherries)' },
          { quantity: '30 g', item: 'flaked almonds' },
          { quantity: '3 tbsp', item: 'granulated sugar moistened with a few drops of water' },
          { quantity: '1 small', item: 'heatproof figurine and 1 dried bean, each wrapped in baking paper' },
          { quantity: '300 ml (optional)', item: 'whipping cream, whipped with 2 tbsp sugar, to fill' },
        ],
        steps: [
          'Dissolve the yeast in the lukewarm milk and leave for 5 minutes.',
          'In a large bowl mix the flour, sugar, salt and citrus zest. Add the yeast mixture, 2 eggs and the orange blossom water and bring together into a sticky dough.',
          'Knead for about 10 minutes, then work in the soft butter a little at a time and keep kneading until the dough is smooth, elastic and no longer sticks to your hands.',
          'Cover and leave in a warm place for 1½–2 hours, until doubled in size.',
          'Knock back the dough, shape it into a ball and push your thumbs through the centre. Gently stretch it into a ring about 25–28 cm across on a lined baking tray. Push the wrapped figurine and bean into the underside.',
          'Cover loosely and leave to rise again for about 1 hour, until puffy.',
          'Heat the oven to 180 °C (160 °C fan / 350 °F). Brush the ring with beaten egg, then decorate with candied fruit, flaked almonds and little mounds of moistened sugar.',
          'Bake for 20–25 minutes until deep golden; cover with foil if it browns too quickly. Cool completely on a rack.',
          'If you like, slice the roscón in half horizontally and fill it with whipped cream just before serving.',
        ],
        tips: 'Many families make the dough on the evening of 5 January and let the shaped ring rise slowly overnight in the fridge, then bake it first thing in the morning.',
      },
    },
    {
      slug: 'polvorones',
      name: 'Polvorones',
      localName: 'Polvorones',
      course: 'BAKED',
      description: 'Crumbly Andalusian shortbreads made with toasted flour, almonds and lard, dusted with icing sugar.',
      story:
        "Polvorones take their name from polvo, \"dust\", because they crumble to powder in the mouth. They are closely associated with Andalusia, especially the town of Estepa near Seville, whose mantecados and polvorones are produced under a protected geographical indication. Individually wrapped in tissue paper, they appear on almost every Spanish Christmas tray alongside turrón and marzipan; a well-known family game is to try to say \"Pamplona\" with a polvorón in your mouth.",
      image: {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Polvorones-Almendra-Madrid.jpg/1280px-Polvorones-Almendra-Madrid.jpg',
        credit: 'Photo: Tamorlan / Wikimedia Commons, CC BY 3.0',
        alt: 'Polvorones de almendra wrapped in traditional tissue paper',
      },
      recipe: {
        servings: 20,
        prepMinutes: 30,
        cookMinutes: 50,
        difficulty: 'EASY',
        ingredients: [
          { quantity: '250 g (2 cups)', item: 'plain flour' },
          { quantity: '75 g (3/4 cup)', item: 'ground almonds' },
          { quantity: '125 g (1/2 cup)', item: 'lard (or unsalted butter), at room temperature' },
          { quantity: '100 g (3/4 cup)', item: 'icing sugar, plus extra for dusting' },
          { quantity: '1 tsp', item: 'ground cinnamon' },
          { quantity: '1 tbsp (optional)', item: 'toasted sesame seeds' },
          { quantity: '1 pinch', item: 'salt' },
        ],
        steps: [
          'Heat the oven to 150 °C (130 °C fan / 300 °F). Spread the flour on a baking tray and toast for 30–35 minutes, stirring every 10 minutes, until it is pale beige and smells nutty. Let it cool completely.',
          'Toast the ground almonds in a dry frying pan over medium heat for 3–4 minutes, stirring, until lightly golden. Cool.',
          'Sift the cooled flour into a bowl and add the almonds, icing sugar, cinnamon, salt and sesame seeds.',
          'Add the lard and work everything together with your fingertips until it forms a crumbly dough that holds together when pressed.',
          'Press or roll the dough between two sheets of baking paper to about 1.5 cm thick and cut out rounds or ovals about 5 cm across. Chill for 30 minutes.',
          'Raise the oven to 180 °C (160 °C fan / 350 °F) and bake the polvorones on a lined tray for 12–15 minutes, until just firm at the edges.',
          'Leave them to cool completely on the tray – they are very fragile while warm. Dust generously with icing sugar and wrap each one in tissue paper.',
        ],
        tips: 'Before eating, squeeze the wrapped polvorón gently in your palm so it holds together, then unwrap and enjoy in one or two bites.',
      },
    },
    {
      slug: 'turron',
      name: 'Turrón',
      localName: 'Turrón',
      course: 'DESSERT',
      description: 'Almond and honey nougat, either hard and studded with whole almonds (Alicante) or soft and smooth (Jijona).',
      story:
        "Turrón is the emblem of the Spanish Christmas sweet tray. Its roots lie in the Moorish confectionery of the Mediterranean coast, and the town of Xixona (Jijona) near Alicante is still its capital: Turrón de Alicante (hard, with whole toasted almonds held in honey and egg white) and Turrón de Jijona (soft, made from ground almonds) are both protected geographical indications. Today countless varieties exist, from egg-yolk turrón to chocolate and praline versions, and bars are cut into small pieces and shared after Nochebuena and Christmas meals.",
      image: {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Turr%C3%B3n_de_Alicante_%28Casa_Mira%29.jpg/1280px-Turr%C3%B3n_de_Alicante_%28Casa_Mira%29.jpg',
        credit: 'Photo: Tamorlan / Wikimedia Commons, CC BY 3.0',
        alt: 'Blocks of hard Turrón de Alicante packed with whole almonds',
      },
    },
  ],
  greetings: [
    { language: 'Spanish', phrase: '¡Feliz Navidad y próspero Año Nuevo!', translation: 'Merry Christmas and a prosperous New Year!' },
    { language: 'Catalan', phrase: 'Bon Nadal i feliç Any Nou!', translation: 'Merry Christmas and happy New Year!' },
    { language: 'Basque', phrase: 'Eguberri on!', translation: 'Merry Christmas!' },
  ],
  facts: [
    'The Spanish Christmas Lottery has been drawn every year since 1812, and its winning numbers are traditionally sung by pupils of the San Ildefonso school in Madrid.',
    'In much of Spain children receive their main presents on 6 January from the Three Kings, and Epiphany is a national public holiday.',
    'Turrón de Alicante and Turrón de Jijona are protected geographical indications, both produced around the town of Xixona (Jijona).',
    'The twelve grapes at midnight on New Year\'s Eve are usually eaten in time with the chimes of the clock on Madrid\'s Puerta del Sol, broadcast live on national television.',
  ],
  communityPosts: [
    {
      authorUsername: 'carmen_sevilla',
      authorDisplayName: 'Carmen',
      authorBio: 'Retired teacher, grandmother of five, and the official keeper of our family belén.',
      city: 'Seville',
      category: 'family-celebration',
      title: 'Twelve grapes, sixteen people and one very old clock',
      body:
        "In our family Nochevieja is the night nobody misses. We are sixteen around the table at my daughter's flat in Triana, and before dinner my grandchildren have the job of counting out the grapes: twelve each, in little glass bowls, with the seeds taken out for the youngest ones because they always panic and try to swallow them whole.\n\nJust before midnight we switch on the television to the Puerta del Sol. My late husband insisted that the first chimes, the cuartos, are not for eating, and every year someone forgets and starts too early – usually my son-in-law. Then the twelve chimes come and we are all stuffing grapes into our mouths, laughing so hard that hardly anyone finishes in time.\n\nAfterwards we toast with cava and everyone kisses everyone. It is silly and noisy, and it is my favourite minute of the whole year.",
      images: [
        {
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Las_12_uvas_de_Nochevieja._Las_uvas_de_la_suerte_%28Espa%C3%B1a%29.jpg/1280px-Las_12_uvas_de_Nochevieja._Las_uvas_de_la_suerte_%28Espa%C3%B1a%29.jpg',
          credit: 'Photo: Juan Emilio Prades Bel / Wikimedia Commons, CC BY 4.0',
          alt: 'Bags of twelve grapes ready for midnight',
        },
      ],
      comments: [
        {
          authorUsername: 'lucia_valencia',
          authorDisplayName: 'Lucía',
          body: 'The cuartos! Every single year in our house too. My uncle now shouts "¡Todavía no!" before they start.',
        },
        {
          authorUsername: 'mikel_bilbao',
          authorDisplayName: 'Mikel',
          body: 'Peeled grapes for the little ones is a great idea, I will steal that this year.',
        },
      ],
    },
    {
      authorUsername: 'jordi_girona',
      authorDisplayName: 'Jordi',
      authorBio: 'Father of two, carpenter, and maker of the most well-fed Tió in Girona.',
      city: 'Girona',
      category: 'tradition',
      title: 'Our Tió eats orange peel and stale bread',
      body:
        "Every year on 8 December our Tió comes back from the woods – which means I go down to the workshop the night before and take him out of a box. My two girls have decided he likes orange peel, crusts of bread and the occasional biscuit, and every morning they check whether he has \"eaten\" what they left. A blanket goes over him at night so he does not get cold.\n\nOn Christmas Eve, after dinner, the girls go to the bathroom to warm up the sticks (that is how my grandmother did it, and nobody questions it), while the grown-ups hide small things under the blanket: turrón, chocolate coins, a pair of socks. Then they hit the Tió and sing \"Caga tió, ametlles i torró...\" at the top of their voices.\n\nThe last thing he gives is always a salty herring or a piece of coal, which means he has nothing more to give. The girls pretend to be outraged and it is the best part.",
      images: [
        {
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Ti%C3%B3_de_Nadal_%2849261291926%29.jpg/1280px-Ti%C3%B3_de_Nadal_%2849261291926%29.jpg',
          credit: 'Photo: Nicolas Vigier from Madrid, Spain / Wikimedia Commons, CC0',
          alt: 'A Tió de Nadal with its red cap on a street in Catalonia',
        },
      ],
      comments: [
        {
          authorUsername: 'montse_tarragona',
          authorDisplayName: 'Montse',
          body: 'In our house it was always a garlic bulb at the end! Lovely to read this, bon Nadal a tota la família.',
        },
      ],
    },
  ],
};

export default spain;
