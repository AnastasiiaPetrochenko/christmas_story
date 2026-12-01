import type { SeedCountryProfile, SeedImage } from '../types.js';

const img = {
  cover: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Duomo_Milano_Natale.jpeg/1280px-Duomo_Milano_Natale.jpeg',
    credit: 'Photo: Goldmund100 / Wikimedia Commons, CC BY-SA 3.0',
    alt: 'Illuminated Christmas tree beside Milan Cathedral in Piazza del Duomo at night',
  },
  presepe: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Scene_da_un_Presepe_Napoletano.jpg/1280px-Scene_da_un_Presepe_Napoletano.jpg',
    credit: 'Photo: Albarubescens / Wikimedia Commons, CC BY-SA 4.0',
    alt: 'Detail of a Neapolitan presepe with terracotta shepherds, animals and village scenery',
  },
  sanGregorio: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/La_via_dei_pastori_-_particolare_di_un_banco-_Napoli.jpg/1280px-La_via_dei_pastori_-_particolare_di_un_banco-_Napoli.jpg',
    credit: 'Photo: Raffaella from Napoli / Wikimedia Commons, CC BY-SA 2.0',
    alt: 'A stall on Via San Gregorio Armeno crowded with handmade nativity figures',
  },
  befana: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Befana_Gubbio_pli_lar%C4%9De_%28in_modo_pi%C3%B9_ampio%29.jpg/1280px-Befana_Gubbio_pli_lar%C4%9De_%28in_modo_pi%C3%B9_ampio%29.jpg',
    credit: 'Photo: Beatrice / Wikimedia Commons, CC BY 3.0',
    alt: 'A costumed Befana with broom and sack descending a stone tower in Gubbio',
  },
  zampognari: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Avezzano_zampognari.jpg/1280px-Avezzano_zampognari.jpg',
    credit: 'Photo: Marica Massaro / Wikimedia Commons, CC BY-SA 4.0',
    alt: 'Zampognari in dark cloaks playing bagpipe and shawm at a Christmas market in Avezzano',
  },
  vigilia: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Il_Natale_a_Napoli_%E2%80%93_La_vendita_del_capitone_%28xilografia%29.jpg/1280px-Il_Natale_a_Napoli_%E2%80%93_La_vendita_del_capitone_%28xilografia%29.jpg',
    credit: 'Illustration: Gennaro D\'Amato / Wikimedia Commons, Public domain',
    alt: '19th-century woodcut of the Christmas eel (capitone) market in Naples',
  },
  panettone: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Panettone_italiano._Pan_dulce_de_Navidad.jpg/1280px-Panettone_italiano._Pan_dulce_de_Navidad.jpg',
    credit: 'Photo: Juan Emilio Prades Bel / Wikimedia Commons, CC BY 4.0',
    alt: 'A tall domed panettone studded with chocolate chips',
  },
  pandoro: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Classic_italian_pandoro_%2845983202242%29.jpg/1280px-Classic_italian_pandoro_%2845983202242%29.jpg',
    credit: 'Photo: Nicola from Fiumicino (Rome), Italy / Wikimedia Commons, CC BY 2.0',
    alt: 'A golden star-shaped pandoro on a plate',
  },
  struffoli: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Struffoli_Napoletani.jpg/1280px-Struffoli_Napoletani.jpg',
    credit: 'Photo: Enzo Rippa / Wikimedia Commons, CC BY-SA 4.0',
    alt: 'Honey-coated struffoli decorated with candied fruit, cherries and sprinkles',
  },
  vongole: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Spaghetti_alle_vongole.jpg/1280px-Spaghetti_alle_vongole.jpg',
    credit: 'Photo: Flickr user jaycross, retouched by AlMare / Wikimedia Commons, CC BY 2.0',
    alt: 'A plate of spaghetti alle vongole with clams and parsley',
  },
} satisfies Record<string, SeedImage>;

const italy: SeedCountryProfile = {
  iso2: 'IT',
  slug: 'italy',
  tagline: 'Nativity scenes in every church, panettone on every table, and a witch on a broom',
  summary:
    'In Italy Christmas — Natale — is a long season that runs from the Immaculate Conception on 8 December to Epiphany on 6 January. It is shaped by the Catholic calendar and by family: the presepe (nativity scene) is set up at home and in churches, relatives gather for long meals, and children wait not only for Babbo Natale but also for La Befana, the kindly old witch who brings sweets at Epiphany.\n\nFood traditions differ strongly from region to region. The north is known for panettone and pandoro and for filled pasta in broth on Christmas Day, while in the south Christmas Eve is a meatless feast of fish and seafood, followed by honeyed sweets such as struffoli. What unites the country is the importance of being together around the table.',
  celebrationDates: '24 December – 6 January',
  celebrationOverview:
    'The season traditionally opens on 8 December, the Feast of the Immaculate Conception and a public holiday, when many families put up the tree and the presepe. On Christmas Eve (la Vigilia) many Italians, especially in the centre and south, eat a meatless dinner based on fish, then go to Midnight Mass; the figure of the Baby Jesus is placed in the manger at midnight. Christmas Day brings the biggest lunch of the year — in the north often tortellini or cappelletti in broth followed by roast or boiled meats — and 26 December, Santo Stefano, is also a public holiday spent visiting family.\n\nThe season ends with Epiphany on 6 January. On the night before, children hang stockings for La Befana, who fills them with sweets for the good and lumps of "coal" (black sugar candy) for the naughty. The saying "L\'Epifania tutte le feste porta via" — "Epiphany takes all the holidays away" — marks the official end of Christmas.',
  decorationsOverview:
    'The presepe is the heart of Italian Christmas decoration, ranging from a few figures on a sideboard to elaborate landscapes with villages, mills, flowing water and dozens of characters; in Naples it is a true art form. Christmas trees, lights and red poinsettias (stelle di Natale) are now found everywhere, and many towns stage living nativity scenes (presepi viventi) in historic streets. City centres are lit with festive illuminations, and piazzas often feature a large tree next to a monumental nativity, as in St Peter\'s Square in Rome.',
  cover: img.cover,
  traditions: [
    {
      slug: 'italy-presepe',
      title: 'The nativity scene',
      localName: 'Il presepe',
      kind: 'DECORATION',
      prevalence: 'NATIONAL',
      summary: 'Italian homes and churches build nativity scenes, a tradition traced back to St Francis of Assisi in 1223.',
      description:
        'According to his early biographers, St Francis of Assisi staged a living re-enactment of the Nativity in a cave at Greccio, in Lazio, on Christmas Eve 1223, with a manger, an ox and a donkey. The idea spread through the Franciscan order, and over the following centuries churches and noble families commissioned ever more elaborate nativity scenes.\n\nToday most Italian families set up a presepe, often on 8 December, with figures of the Holy Family, shepherds, angels and animals. The manger stays empty until midnight on Christmas Eve, when the youngest child places the Baby Jesus in it, and the Three Kings are moved closer day by day until they arrive on 6 January. Many towns also stage presepi viventi, living nativity scenes performed in medieval streets and caves.',
      image: img.presepe,
    },
    {
      slug: 'naples-via-san-gregorio-armeno',
      title: 'Naples\' street of nativity makers',
      localName: 'Via San Gregorio Armeno',
      kind: 'DECORATION',
      prevalence: 'REGIONAL',
      summary: 'A narrow street in Naples where artisans craft and sell nativity figures all year round.',
      description:
        'The Neapolitan presepe developed into an art form in the eighteenth century, when the Bourbon court and aristocratic families competed to commission vast scenes full of hand-modelled figures in silk costumes. Alongside the Holy Family they showed everyday Neapolitan life — taverns, market stalls, fishmongers and musicians — so that the sacred story takes place in the middle of the city.\n\nVia San Gregorio Armeno in the historic centre of Naples is lined with workshops that keep this craft alive. Next to traditional shepherds and angels, artisans make miniature food, tiny tools and humorous figures of footballers, politicians and celebrities, updated every year. In the weeks before Christmas the street is so crowded that visitors move along it shoulder to shoulder.',
      image: img.sanGregorio,
    },
    {
      slug: 'la-befana',
      title: 'La Befana',
      localName: 'La Befana',
      kind: 'FOLKLORE',
      prevalence: 'NATIONAL',
      summary: 'On the night before Epiphany a kind old witch on a broomstick fills children\'s stockings with sweets — or coal.',
      description:
        'La Befana — her name comes from Epifania, Epiphany — is an old woman with a shawl, patched skirt and broom who flies over the rooftops on the night of 5 January. A popular legend tells that the Three Kings stopped at her house to ask the way to Bethlehem and invited her to join them; she refused because she was too busy sweeping, changed her mind too late, and has been searching ever since, leaving gifts for every child she passes.\n\nChildren hang stockings by the fireplace or window and in the morning find sweets, small toys and fruit — or, if they have misbehaved, a lump of "carbone", sweet black sugar candy shaped like coal. Families often leave her a glass of wine and a snack. Towns hold Befana parades and festivals, the best known in Urbania in the Marche, and in Rome a Befana market fills Piazza Navona during the holidays.',
      image: img.befana,
    },
    {
      slug: 'italy-zampognari',
      title: 'Bagpipe players of the mountains',
      localName: 'Zampognari',
      kind: 'MUSIC',
      prevalence: 'REGIONAL',
      summary: 'Shepherd-musicians with bagpipes and shawms play Christmas novenas in the streets of central and southern Italy.',
      description:
        'The zampogna is a traditional bagpipe of the mountains of central and southern Italy, and it is usually played together with the ciaramella, a small, piercing shawm. For centuries shepherds from Abruzzo, Molise, Lazio, Campania, Basilicata and Calabria came down to the towns in the weeks before Christmas, dressed in sheepskin vests, cloaks and leather sandals, to play novenas — nine days of devotional music — in front of shrines, churches and homes in exchange for food or a few coins.\n\nThe zampognari are closely tied to the Italian carol "Tu scendi dalle stelle", written by St Alphonsus Liguori in the eighteenth century, and their melodies are part of the sound of Christmas in the south. Today they can still be heard in Naples, Rome and many towns, and several villages hold bagpipe festivals to keep the tradition alive.',
      image: img.zampognari,
    },
    {
      slug: 'italy-vigilia-di-magro',
      title: 'The meatless Christmas Eve and the "Seven Fishes"',
      localName: 'La Vigilia di magro',
      kind: 'CUSTOM',
      prevalence: 'REGIONAL',
      summary: 'In much of central and southern Italy Christmas Eve dinner is a meatless feast of fish and seafood.',
      description:
        'Following the old Catholic custom of abstaining from meat before a major feast, many families — especially in Campania, Lazio, Puglia, Calabria and Sicily — celebrate the Vigilia with a dinner of fish and seafood: fried salt cod (baccalà), eel (capitone) in Naples, clams with spaghetti, fried calamari, octopus salad and insalata di rinforzo, a cauliflower salad. The number of dishes varies by family, and odd numbers are often preferred.\n\nThe "Feast of the Seven Fishes", with a fixed count of seven fish dishes, is largely an Italian-American tradition that grew among southern Italian immigrant communities in the United States. In Italy itself the name is little used: people simply speak of the "cenone della Vigilia" or "la Vigilia di magro", and in the north Christmas Eve is often a much simpler meal.',
      image: img.vigilia,
    },
  ],
  dishes: [
    {
      slug: 'panettone',
      name: 'Panettone',
      localName: 'Panettone',
      course: 'BAKED',
      description: 'A tall, dome-topped Milanese sweet bread, light and airy, studded with candied orange, citron and raisins.',
      story:
        'Panettone comes from Milan, where several legends compete to explain its origin — the most popular tells of a kitchen boy named Toni who saved a ruined banquet with his own bread, "pan de Toni". Its airy texture comes from a natural sourdough starter and a slow rise that can take several days, which is why most families buy it from a bakery rather than making it at home. It is now eaten all over Italy at Christmas, often with a glass of sparkling wine or a mug of hot chocolate, and given as a gift between friends and colleagues.',
      image: img.panettone,
      featured: true,
    },
    {
      slug: 'pandoro',
      name: 'Pandoro',
      localName: 'Pandoro di Verona',
      course: 'BAKED',
      description: 'A golden, star-shaped butter cake from Verona, dusted with vanilla icing sugar just before serving.',
      story:
        'Pandoro ("golden bread") is the great rival of panettone. It was patented in Verona in 1894 by the baker Domenico Melegatti, who drew on older Venetian and Veronese sweet breads. It contains no fruit; instead its rich, buttery dough is baked in a tall eight-pointed star mould. Before serving, the cake is shaken in its bag with icing sugar, or sliced horizontally and stacked so it looks like a snowy Christmas tree. Italians happily argue about whether they are "team panettone" or "team pandoro".',
      image: img.pandoro,
    },
    {
      slug: 'struffoli',
      name: 'Struffoli',
      localName: 'Struffoli',
      course: 'DESSERT',
      description: 'Tiny balls of fried dough coated in warm honey and decorated with candied fruit and colourful sprinkles.',
      story:
        'Struffoli are the quintessential Neapolitan Christmas sweet, piled into a wreath or a mound and shared from a central plate. Similar honey-dough sweets appear across southern Italy under other names — cicerchiata in Abruzzo and Umbria, purceddhuzzi in Puglia — and families often prepare big batches to give to neighbours. They keep for days and are eaten throughout the holidays.',
      image: img.struffoli,
      recipe: {
        servings: 8,
        prepMinutes: 45,
        cookMinutes: 30,
        difficulty: 'MEDIUM',
        ingredients: [
          { quantity: '300 g (2⅓ cups)', item: 'plain flour (Italian "00" if available)' },
          { quantity: '3', item: 'eggs' },
          { quantity: '30 g (2 tbsp)', item: 'soft butter' },
          { quantity: '1 tbsp', item: 'sugar' },
          { quantity: '1 tbsp', item: 'limoncello, anise liqueur or white wine' },
          { quantity: '1', item: 'lemon and 1 orange, zest only' },
          { quantity: '1 pinch', item: 'salt' },
          { quantity: '1 litre (1 qt)', item: 'neutral oil for frying' },
          { quantity: '250 g (¾ cup)', item: 'honey' },
          { quantity: '50 g (⅓ cup)', item: 'candied orange and citron, diced' },
          { quantity: '2 tbsp', item: 'coloured sprinkles (diavolilli)' },
          { quantity: 'optional', item: 'glacé cherries, to decorate' },
        ],
        steps: [
          'Mix the flour, eggs, butter, sugar, liqueur, citrus zest and salt and knead into a smooth, soft dough. Wrap and rest for 30 minutes.',
          'Cut off pieces of dough and roll them into ropes about 1 cm thick, then cut into 1 cm pieces. Lay them on a floured tray so they don\'t stick.',
          'Heat the oil to 170 °C (340 °F). Fry the pieces in small batches for 2–3 minutes until light golden and puffed. Drain on paper towels.',
          'Warm the honey in a wide pan over low heat until very fluid. Take off the heat, add the fried struffoli and half the candied fruit and stir gently until evenly coated.',
          'Pile onto a serving plate as a mound or ring (wet hands help) and scatter with the remaining candied fruit, sprinkles and cherries.',
          'Leave to set for at least an hour. Serve at room temperature, breaking off a handful at a time.',
        ],
        tips: 'Keep the pieces small — they double in size when fried. Struffoli keep for up to a week, loosely covered, at room temperature.',
      },
    },
    {
      slug: 'spaghetti-alle-vongole',
      name: 'Spaghetti with clams',
      localName: 'Spaghetti alle vongole',
      course: 'MAIN',
      description: 'Spaghetti tossed with fresh clams, garlic, olive oil, white wine and parsley — a Christmas Eve classic in Naples and Rome.',
      story:
        'On the meatless Christmas Eve, spaghetti alle vongole is one of the most common first courses in Campania and Lazio, and fish markets fill with clams on the morning of 24 December. The dish is simple, so everything depends on fresh, well-cleaned clams and on cooking the pasta so it finishes in the clam juices. Many Neapolitan families serve it "in bianco" (without tomato); others add a few cherry tomatoes.',
      image: img.vongole,
      recipe: {
        servings: 4,
        prepMinutes: 20,
        cookMinutes: 15,
        difficulty: 'EASY',
        ingredients: [
          { quantity: '1 kg (2¼ lb)', item: 'fresh small clams (vongole veraci or Manila clams)' },
          { quantity: '320 g (11 oz)', item: 'spaghetti or vermicelli' },
          { quantity: '6 tbsp', item: 'extra-virgin olive oil' },
          { quantity: '3', item: 'garlic cloves, lightly crushed' },
          { quantity: '1 small', item: 'dried red chilli, crumbled (optional)' },
          { quantity: '100 ml (⅓ cup + 1 tbsp)', item: 'dry white wine' },
          { quantity: '1 small bunch', item: 'flat-leaf parsley, chopped' },
          { quantity: 'to taste', item: 'salt and black pepper' },
        ],
        steps: [
          'Soak the clams in cold salted water (about 10 g salt per litre) for 1–2 hours, changing the water once, to purge them of sand. Discard any with broken shells or that stay open when tapped.',
          'Bring a large pot of salted water to the boil and cook the spaghetti for 2 minutes less than the packet time.',
          'Meanwhile heat the oil in a wide pan with the garlic and chilli until the garlic is fragrant. Add the clams and the wine, cover and cook over high heat for 3–4 minutes, shaking the pan, until they open.',
          'Remove the garlic. Lift out about half the clams, take them out of their shells and return the meat to the pan. Discard any that have not opened.',
          'Drain the spaghetti, keeping a cup of the cooking water, and add it to the clam pan. Toss over high heat for 1–2 minutes, adding a splash of pasta water, until the sauce clings to the pasta.',
          'Stir in the parsley and plenty of black pepper and serve immediately — Italians do not add cheese to seafood pasta.',
        ],
        tips: 'Taste before adding salt: clams release salty juices. A drizzle of raw olive oil at the end gives extra fragrance.',
      },
    },
  ],
  greetings: [
    {
      language: 'Italian',
      phrase: 'Buon Natale!',
      translation: 'Merry Christmas!',
    },
    {
      language: 'Italian',
      phrase: 'Buon Natale e felice anno nuovo!',
      translation: 'Merry Christmas and a happy New Year!',
    },
    {
      language: 'Italian',
      phrase: 'Buone feste!',
      translation: 'Happy holidays!',
    },
  ],
  facts: [
    'St Francis of Assisi is credited with the first nativity re-enactment, held at Greccio on Christmas Eve 1223.',
    'Pandoro was patented in Verona in 1894 by the baker Domenico Melegatti.',
    'The popular Italian carol "Tu scendi dalle stelle" was written by St Alphonsus Liguori in the 18th century.',
    'In Italy 8 December, 25 and 26 December and 6 January (Epiphany) are all public holidays.',
  ],
  communityPosts: [
    {
      authorUsername: 'giulia_napoli',
      authorDisplayName: 'Giulia',
      authorBio: 'Neapolitan, primary-school teacher and lifelong presepe builder.',
      city: 'Naples',
      category: 'decoration',
      title: 'One new figure every year',
      body:
        'My father started our presepe the year I was born, with cork bark, moss and six figures from San Gregorio Armeno. Every December since, we have walked down that street together and chosen one new piece. There is the pizza maker, the woman selling fish, a tiny tavern with hams hanging from the ceiling — and, from the year Napoli won the league, a very small footballer hiding behind the stable.\n\nWe build it on 8 December. My father does the "engineering" — the little waterfall with a pump, the lights in the houses — and I place the figures. The Bambinello stays wrapped in tissue paper in a drawer until midnight on Christmas Eve, when the youngest person in the house puts him in the manger. This year it will be my son for the first time.\n\nThe presepe now covers half the living room. My mother says every year that it is too big. She also says every year that it is the most beautiful one yet.',
      images: [img.sanGregorio, img.presepe],
      comments: [
        {
          authorUsername: 'marco_roma',
          authorDisplayName: 'Marco',
          body: 'The footballer behind the stable is the most Neapolitan detail possible. Auguri to your son for his first Bambinello!',
        },
      ],
    },
    {
      authorUsername: 'rosaria_bari',
      authorDisplayName: 'Rosaria',
      authorBio: 'Grandmother of five in Bari. I cook for twenty on Christmas Eve and enjoy every minute.',
      city: 'Bari',
      category: 'food',
      title: 'Our Vigilia: fish, fried dough and a long table',
      body:
        'Christmas Eve in our house is the big night. No meat — that is how my mother did it and her mother before her. We start with raw seafood from the port, then spaghetti with clams, then fried baccalà and fried cauliflower, and for the end my pettole (little puffs of fried dough) and cartellate soaked in vincotto. I never count the dishes; I cook what the family loves.\n\nMy American cousins in New Jersey call this the "Feast of the Seven Fishes", and when they visited they asked me which seven fish I serve. I laughed — I have never counted! For us it is just "la Vigilia".\n\nAfter dinner we play tombola with dried beans as markers, and at midnight the grandchildren go with their parents to Mass. I stay at home, wash the pans and enjoy the quiet for ten minutes.',
      images: [img.vongole],
      comments: [
        {
          authorUsername: 'marco_roma',
          authorDisplayName: 'Marco',
          body: 'In Rome we also do fried baccalà and broccoli — and tombola until someone shouts "cinquina!"',
        },
        {
          authorUsername: 'giulia_napoli',
          authorDisplayName: 'Giulia',
          body: 'Pettole on Christmas Eve! In Naples my aunt makes zeppole just the same. Buon Natale, signora Rosaria!',
        },
      ],
    },
  ],
};

export default italy;
