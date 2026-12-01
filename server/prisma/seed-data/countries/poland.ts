import type { SeedCountryProfile, SeedImage } from '../types.js';

const img = {
  cover: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/02023_0386_Old_Town_Square_Christmas_Market_2023_in_Krak%C3%B3w.jpg/1280px-02023_0386_Old_Town_Square_Christmas_Market_2023_in_Krak%C3%B3w.jpg',
    credit: 'Photo: Silar / Wikimedia Commons, CC BY-SA 4.0',
    alt: 'Christmas market stalls on Kraków\'s Main Market Square with St Mary\'s Basilica behind',
  },
  wigilia: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Stol_wigilijny.JPG/1280px-Stol_wigilijny.JPG',
    credit: 'Photo: Diabetes / Wikimedia Commons, Public domain',
    alt: 'A table set for Wigilia with a white cloth, candle, opłatek and Christmas tree',
  },
  oplatek: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Op%C5%82atek_-_Christmas_Wafer%2C_Gastronom%C3%ADa_polaca%2C_Gniezno%2C_Polonia1.jpg/1280px-Op%C5%82atek_-_Christmas_Wafer%2C_Gastronom%C3%ADa_polaca%2C_Gniezno%2C_Polonia1.jpg',
    credit: 'Photo: Diego Delso / Wikimedia Commons, CC BY-SA 3.0',
    alt: 'Embossed opłatek Christmas wafers on a glass dish',
  },
  szopka: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Szopka_krakowska_w_PME.jpg/1280px-Szopka_krakowska_w_PME.jpg',
    credit: 'Photo: Marta Malina Moraczewska / Wikimedia Commons, CC BY-SA 4.0',
    alt: 'An ornate, towered Kraków szopka nativity scene on display',
  },
  koledy: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Pasterka_2009_-_Ko%C5%9Bci%C3%B3%C5%82_St_Kostki_-_Aleksandr%C3%B3w_%C5%81%C3%B3dzki.jpg/1280px-Pasterka_2009_-_Ko%C5%9Bci%C3%B3%C5%82_St_Kostki_-_Aleksandr%C3%B3w_%C5%81%C3%B3dzki.jpg',
    credit: 'Photo: Mateusz War., edited by Poeticbent / Wikimedia Commons, CC BY-SA 3.0',
    alt: 'Worshippers at Pasterka midnight Mass before an illuminated nativity scene',
  },
  barszcz: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/041_Barszcz_z_uszkami_-_Wieczerza_wigilijna_w_Polsce.jpg/1280px-041_Barszcz_z_uszkami_-_Wieczerza_wigilijna_w_Polsce.jpg',
    credit: 'Photo: Marek Ślusarczyk (Tupungato) / Wikimedia Commons, CC BY 3.0',
    alt: 'A bowl of clear red barszcz with mushroom uszka dumplings',
  },
  pierogi: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Pierogi%2C_Gniezno%2C_Polonia3.jpg/1280px-Pierogi%2C_Gniezno%2C_Polonia3.jpg',
    credit: 'Photo: Diego Delso / Wikimedia Commons, CC BY-SA 3.0',
    alt: 'Rows of freshly shaped pierogi on a floured board with a bowl of filling',
  },
  carp: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Polnisches_Weihnachtsessen-_Karpfen_und_Sauerkraut_mit_Pilzen.jpg/1280px-Polnisches_Weihnachtsessen-_Karpfen_und_Sauerkraut_mit_Pilzen.jpg',
    credit: 'Photo: Klischka / Wikimedia Commons, CC BY-SA 4.0',
    alt: 'Fried carp served with sauerkraut and mushrooms and boiled potatoes',
  },
  makowiec: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Poppyseed_roulade.jpg/1280px-Poppyseed_roulade.jpg',
    credit: 'Photo: Janet Hudson / Wikimedia Commons, CC BY 2.0',
    alt: 'A glazed poppy-seed roll sliced to show its spiral filling',
  },
} satisfies Record<string, SeedImage>;

const poland: SeedCountryProfile = {
  iso2: 'PL',
  slug: 'poland',
  tagline: 'Wafer, first star and an empty chair for the unexpected guest',
  summary:
    'For most Polish families the most important moment of Christmas is not Christmas Day but Wigilia, the Christmas Eve supper on 24 December. Children watch for the first star in the sky, the family shares a thin wafer called opłatek with heartfelt wishes, and the table carries a meatless feast — often twelve dishes — with an extra place set for an unexpected guest.\n\nThe celebrations combine deep Catholic faith with old rural customs: hay under the tablecloth, carp swimming in the bathtub before the feast, carols sung late into the night and Midnight Mass, known as Pasterka. Kraków adds a unique craft of its own — the glittering szopka nativity scenes, recognised by UNESCO as part of humanity\'s intangible cultural heritage.',
  celebrationDates: '24–26 December',
  celebrationOverview:
    'Wigilia on 24 December is a day of preparation and, for many, of fasting until the evening. When the first star appears the family gathers, reads the Nativity story or says a prayer, and breaks the opłatek, wishing each other health and happiness. Supper follows: beetroot barszcz or mushroom soup, pierogi, carp and other fish, cabbage with mushrooms, kutia in eastern regions, poppy-seed cake and dried-fruit kompot. Gifts are opened afterwards — brought, depending on the region, by Gwiazdor, the Little Angel (Aniołek), Baby Jesus (Dzieciątko) or Święty Mikołaj — and many families then go to Pasterka, the Midnight Mass.\n\nBoth 25 and 26 December are public holidays, and since 2025 Christmas Eve has been a statutory day off as well. Christmas Day is traditionally quiet and spent at home, while 26 December, St Stephen\'s Day, is for visiting relatives and friends. Carol singing continues well into January, and in many homes the tree stays up until 2 February, the feast of the Presentation (Candlemas).',
  decorationsOverview:
    'The Christmas tree is usually decorated on 24 December or a few days before, with glass baubles (Poland has a long tradition of hand-blown ornaments), straw and paper decorations, apples, nuts and gingerbread. A little hay is often placed under the white tablecloth on Christmas Eve to recall the manger, and some rural homes still keep a sheaf of grain (snop) in the corner or hang a podłaźniczka — a decorated fir top — from the ceiling. Churches build large nativity scenes, and in Kraków glittering szopki in the shape of the city\'s churches are displayed every December.',
  cover: img.cover,
  traditions: [
    {
      slug: 'poland-wigilia',
      title: 'Wigilia, the Christmas Eve supper',
      localName: 'Wigilia',
      kind: 'CELEBRATION',
      prevalence: 'NATIONAL',
      summary: 'The family sits down to a meatless Christmas Eve feast as soon as the first star appears in the sky.',
      description:
        'The name Wigilia comes from the Latin vigilia, "a watch" or "vigil". The meal traditionally begins when the first star is seen, in memory of the Star of Bethlehem, so children are often sent to the window to watch for it. A little hay is placed under the white tablecloth, and the number of dishes is traditionally odd or, most commonly, twelve — usually linked to the twelve apostles or the twelve months of the year. Every dish should be at least tasted to bring good luck for the coming year.\n\nThe menu is meatless and varies by region: beetroot barszcz with uszka or mushroom soup, several kinds of fish including carp and herring, pierogi with cabbage and mushrooms, cabbage with peas, kutia in the east of the country, kluski z makiem, makowiec and kompot of dried fruit. After supper the family opens gifts and sings carols, and many go to Midnight Mass.',
      image: img.wigilia,
    },
    {
      slug: 'poland-oplatek',
      title: 'Sharing the opłatek wafer',
      localName: 'Dzielenie się opłatkiem',
      kind: 'CUSTOM',
      prevalence: 'NATIONAL',
      summary: 'Before supper everyone breaks a thin Christmas wafer with each other and exchanges personal wishes.',
      description:
        'Opłatek is a thin, unleavened wafer made from flour and water and embossed with Christmas scenes such as the Nativity. It is usually blessed in church and bought from the parish during Advent. On Christmas Eve, before anyone eats, each person holds a piece and goes round the room, breaking off a little of everyone else\'s wafer while wishing them health, happiness and whatever they most need in the year ahead.\n\nFor many families this is the most emotional moment of Christmas — a chance to forgive, thank and say things that usually go unsaid. Pieces are often posted to relatives far away, workplaces and schools hold "opłatek" meetings in December, and in some rural areas coloured wafers were also given to farm animals.',
      image: img.oplatek,
    },
    {
      slug: 'poland-extra-place-setting',
      title: 'A place for the unexpected guest',
      localName: 'Dodatkowe nakrycie',
      kind: 'CUSTOM',
      prevalence: 'NATIONAL',
      summary: 'An extra plate is set at the Christmas Eve table for a wanderer, a lonely neighbour or absent loved ones.',
      description:
        'Many Polish families lay one more place at the Wigilia table than there are people expected. The custom is explained in different ways: as a welcome for a stranger or traveller who may knock at the door, since no one should be alone on Christmas Eve; as a remembrance of family members who have died or who are far away; or as a place for the Holy Family looking for shelter.\n\nThe saying "Gość w dom, Bóg w dom" — "A guest in the home is God in the home" — sums up the spirit of the tradition. In recent years charities and parishes have used the custom to encourage people to invite someone living alone to their Christmas Eve table.',
    },
    {
      slug: 'szopka-krakowska',
      title: 'Kraków nativity scenes',
      localName: 'Szopka krakowska',
      kind: 'DECORATION',
      prevalence: 'REGIONAL',
      summary: 'Glittering, tower-like nativity scenes inspired by Kraków\'s churches, inscribed on UNESCO\'s intangible heritage list in 2018.',
      description:
        'A szopka krakowska is not a simple stable: it is a tall, colourful, multi-storey structure covered in shiny foil, its towers and domes copying the architecture of Kraków — especially the uneven spires of St Mary\'s Basilica and the Wawel Cathedral. Inside, the Holy Family is surrounded by figures from Polish history and legend, and modern makers add contemporary characters too. The craft grew out of the 19th century, when local craftsmen made portable szopki and carried them from house to house, sometimes as puppet theatres.\n\nSince 1937 Kraków has held an annual nativity scene contest. On the first Thursday of December the makers carry their works to the Main Market Square and set them around the Adam Mickiewicz monument, before the best are exhibited at the Museum of Kraków. In 2018 the tradition was inscribed on UNESCO\'s Representative List of the Intangible Cultural Heritage of Humanity.',
      image: img.szopka,
    },
    {
      slug: 'poland-koledy-pasterka',
      title: 'Kolędy and Midnight Mass',
      localName: 'Kolędy i Pasterka',
      kind: 'MUSIC',
      prevalence: 'NATIONAL',
      summary: 'Poland has a rich tradition of Christmas carols, sung at home after supper and at the Midnight Mass called Pasterka.',
      description:
        'Polish kolędy are known for their warmth and variety — from solemn hymns such as "Bóg się rodzi" to lullabies like "Lulajże, Jezuniu" and lively pastorałki about shepherds. Families sing them around the tree after Wigilia, and carols are heard in churches until early February.\n\nPasterka, the "Shepherds\' Mass", is celebrated at midnight on Christmas Eve, recalling the shepherds who hurried to Bethlehem. In villages and towns, groups of carollers (kolędnicy) dressed as kings, angels, a devil, Death and the turoń — a horned, shaggy beast — still go from house to house in the days after Christmas, especially in the south of the country.',
      image: img.koledy,
    },
  ],
  dishes: [
    {
      slug: 'barszcz-z-uszkami',
      name: 'Red borscht with mushroom dumplings',
      localName: 'Barszcz czerwony z uszkami',
      course: 'SOUP',
      description: 'A clear, ruby-red beetroot broth, sweet-sour and peppery, served with tiny "little ear" dumplings filled with wild mushrooms.',
      story:
        'Clear barszcz is the soup most associated with Polish Christmas Eve. It is made without meat for Wigilia, and its depth comes from beetroot, vegetables and dried wild mushrooms, often soured with beetroot zakwas (fermented beet juice) that some cooks start a week before Christmas. The uszka — "little ears" — are filled with the same mushrooms that flavour the broth. In some regions, especially in the south and west, mushroom soup takes its place instead.',
      image: img.barszcz,
      featured: true,
      recipe: {
        servings: 6,
        prepMinutes: 60,
        cookMinutes: 90,
        difficulty: 'MEDIUM',
        ingredients: [
          { quantity: '1 kg (2¼ lb)', item: 'raw beetroot, peeled and thinly sliced' },
          { quantity: '1 each', item: 'carrot, parsley root, small celeriac piece and leek (white part)' },
          { quantity: '1 medium', item: 'onion, halved and charred in a dry pan' },
          { quantity: '30 g (1 oz)', item: 'dried wild mushrooms (porcini or bay boletes)' },
          { quantity: '3 each', item: 'bay leaves and allspice berries' },
          { quantity: '2 litres (2 qt)', item: 'water' },
          { quantity: '2–4 tbsp', item: 'lemon juice or beetroot zakwas, to taste' },
          { quantity: '1–2', item: 'garlic cloves, crushed' },
          { quantity: 'to taste', item: 'salt, pepper, sugar and dried marjoram' },
          { quantity: '200 g (1½ cups)', item: 'plain flour (for the uszka dough)' },
          { quantity: '100 ml', item: 'warm water + 1 tbsp oil (for the dough)' },
          { quantity: '1 small', item: 'onion, finely chopped, and 1 tbsp butter or oil (for the filling)' },
          { quantity: '1 tbsp', item: 'breadcrumbs (for the filling)' },
        ],
        steps: [
          'Rinse the dried mushrooms, cover with 500 ml water and soak for at least 2 hours (or overnight). Simmer them in the soaking water for 30 minutes until tender. Lift out the mushrooms and keep the stock.',
          'Put the vegetables, charred onion, bay and allspice in a large pot with 2 litres of water and simmer for 30 minutes.',
          'Add the beetroot and simmer gently for 30–40 minutes without boiling hard — boiling dulls the colour.',
          'Strain the broth, add the mushroom stock (strained through a fine cloth), then season with lemon juice or zakwas, garlic, salt, pepper, a pinch of sugar and marjoram until sweet, sour and peppery.',
          'For the filling, fry the chopped onion until golden, add the finely chopped cooked mushrooms and the breadcrumbs, season and cool.',
          'For the uszka, knead the flour with the warm water and oil into a smooth dough, rest 20 minutes, roll out thinly and cut into 4 cm squares. Put ½ tsp filling on each, fold into a triangle, seal and join the two corners to form a little ear.',
          'Cook the uszka in salted boiling water for 2–3 minutes after they float. Put 5–6 in each bowl and pour over the hot barszcz.',
        ],
        tips: 'Reheat barszcz only until steaming — never boil it after souring, or it will turn brown. Leftover uszka can be frozen before cooking.',
      },
    },
    {
      slug: 'pierogi-z-kapusta-i-grzybami',
      name: 'Pierogi with sauerkraut and mushrooms',
      localName: 'Pierogi z kapustą i grzybami',
      course: 'MAIN',
      description: 'Half-moon dumplings filled with tangy sauerkraut and forest mushrooms, served with fried onion.',
      story:
        'Pierogi are on almost every Polish Christmas Eve table, and the classic Wigilia filling is sauerkraut with wild mushrooms — ingredients that once came from the family\'s own barrel of cabbage and the autumn mushroom harvest. They are made in large batches by the whole family in the days before Christmas, and leftovers are fried in butter on Christmas Day.',
      image: img.pierogi,
      recipe: {
        servings: 6,
        prepMinutes: 75,
        cookMinutes: 40,
        difficulty: 'MEDIUM',
        ingredients: [
          { quantity: '500 g (4 cups)', item: 'plain flour' },
          { quantity: '250 ml (1 cup)', item: 'hot water' },
          { quantity: '2 tbsp', item: 'vegetable oil or melted butter' },
          { quantity: '1 tsp', item: 'salt' },
          { quantity: '500 g (1 lb)', item: 'sauerkraut, drained' },
          { quantity: '30 g (1 oz)', item: 'dried wild mushrooms, soaked for 2 hours' },
          { quantity: '2 medium', item: 'onions, chopped' },
          { quantity: '3 tbsp', item: 'oil or butter for frying' },
          { quantity: 'to taste', item: 'salt, pepper and a bay leaf' },
        ],
        steps: [
          'Simmer the soaked mushrooms in their soaking water for 30 minutes. In another pot, cover the sauerkraut with water, add the bay leaf and cook for 30 minutes, then drain and squeeze well.',
          'Fry the onions in the oil until golden. Chop the mushrooms and sauerkraut finely (or mince them), mix with half the onion and season well with salt and pepper. Cool.',
          'Mix the flour and salt, pour in the hot water and oil and knead into a smooth, elastic dough. Cover and rest for 20 minutes.',
          'Roll the dough out to about 2 mm thick and cut circles with a 7–8 cm glass.',
          'Place a teaspoon of filling in the centre of each circle, fold over and pinch the edges firmly together.',
          'Cook in batches in salted boiling water for 2–3 minutes after they rise to the surface.',
          'Serve with the remaining fried onion, or fry the cooked pierogi in butter until golden.',
        ],
        tips: 'Keep the rolled dough covered with a cloth while you work so it doesn\'t dry out. Pierogi freeze very well before boiling.',
      },
    },
    {
      slug: 'karp-smazony',
      name: 'Fried Christmas carp',
      localName: 'Karp smażony',
      course: 'MAIN',
      description: 'Slices of carp coated in flour or breadcrumbs and fried until golden — the best-known fish of the Polish Christmas Eve.',
      story:
        'Carp became the symbol of Polish Wigilia mainly in the second half of the twentieth century, when state fish farms made it widely available in December. Many families used to buy a live carp a few days before Christmas and keep it in the bathtub, a memory shared by generations of Polish children; today most people buy fillets, and some release the fish instead. A carp scale tucked into the wallet is said to bring money in the year ahead.',
      image: img.carp,
      recipe: {
        servings: 4,
        prepMinutes: 20,
        cookMinutes: 20,
        difficulty: 'EASY',
        ingredients: [
          { quantity: '1 kg (2¼ lb)', item: 'carp, cleaned and cut into 2–3 cm steaks or fillet portions' },
          { quantity: '1', item: 'lemon' },
          { quantity: '4 tbsp', item: 'plain flour' },
          { quantity: '2', item: 'eggs, beaten (optional)' },
          { quantity: '6 tbsp', item: 'fine breadcrumbs (optional)' },
          { quantity: '100 ml', item: 'oil or clarified butter, for frying' },
          { quantity: 'to taste', item: 'salt and pepper' },
        ],
        steps: [
          'Rinse and dry the fish, sprinkle with salt, pepper and lemon juice and leave in the fridge for at least 1 hour, or overnight.',
          'Pat dry. Dust the pieces with flour — or, for a crunchier crust, dip in flour, then beaten egg, then breadcrumbs.',
          'Heat the oil or clarified butter in a wide frying pan over medium heat.',
          'Fry the carp for 5–7 minutes on each side, depending on thickness, until golden and cooked through.',
          'Drain on paper towels and serve hot with lemon wedges.',
        ],
        tips: 'Marinating overnight with salt, lemon and a little onion helps soften the earthy flavour carp can sometimes have.',
      },
    },
    {
      slug: 'makowiec',
      name: 'Poppy-seed roll',
      localName: 'Makowiec',
      course: 'BAKED',
      description: 'A sweet yeast dough rolled around a thick spiral of poppy seeds, honey, nuts and dried fruit.',
      story:
        'Poppy seeds are a symbol of abundance and good fortune across Central and Eastern Europe, and makowiec is the most popular Polish Christmas cake. It is usually baked a day or two before Wigilia and sliced to show the dark spiral inside. In some homes the poppy seeds also go into kluski z makiem (noodles with poppy seeds) or kutia.',
      image: img.makowiec,
    },
  ],
  greetings: [
    {
      language: 'Polish',
      phrase: 'Wesołych Świąt!',
      translation: 'Merry Christmas! (literally: happy holidays)',
    },
    {
      language: 'Polish',
      phrase: 'Wesołych Świąt Bożego Narodzenia!',
      translation: 'Merry Christmas! (literally: happy feast of God\'s Birth)',
    },
  ],
  facts: [
    'Kraków\'s nativity scene tradition, szopkarstwo, was inscribed on UNESCO\'s Representative List of the Intangible Cultural Heritage of Humanity in 2018.',
    'Kraków\'s annual nativity scene contest has been held since 1937, with makers presenting their szopki in the Main Market Square on the first Thursday of December.',
    'Since 2025 Christmas Eve (24 December) has been a public holiday in Poland, in addition to 25 and 26 December.',
    'Many Polish children call Christmas Eve "Gwiazdka" — "the little star" — after the first star that marks the start of supper.',
  ],
  communityPosts: [
    {
      authorUsername: 'kasia_krakow',
      authorDisplayName: 'Kasia',
      authorBio: 'Architect from Kraków, collector of glass baubles, chief pierogi-pincher in my family.',
      city: 'Kraków',
      category: 'food',
      title: 'The pierogi assembly line at Babcia\'s',
      body:
        'Every year on 22 December my whole family squeezes into my grandmother\'s kitchen in Nowa Huta for what we call "the factory". Babcia rolls the dough, my uncle cuts the circles with the same glass he has used for 30 years, the children fill, and I pinch. Babcia inspects every single one; if the edge is too thin, it goes back to me.\n\nOur filling is sauerkraut with mushrooms that my dad picks in September and dries on strings above the radiator. We make about two hundred pierogi, freeze half and argue every year about whether that is too many. It never is.\n\nOn Wigilia we have twelve dishes, but if you ask my nephews, there are only two: pierogi and makowiec.',
      images: [img.pierogi],
      comments: [
        {
          authorUsername: 'ania_poznan',
          authorDisplayName: 'Ania',
          body: 'The same glass for 30 years — we have one of those too! Our "factory" day is the 23rd.',
        },
        {
          authorUsername: 'tomek_wroclaw',
          authorDisplayName: 'Tomek',
          body: 'Two hundred is definitely not too many. Fried leftovers on the 25th are the best breakfast of the year.',
        },
      ],
    },
    {
      authorUsername: 'marek_gdansk',
      authorDisplayName: 'Marek',
      authorBio: 'Retired ship engineer in Gdańsk. Grandfather of four and keeper of the family carol book.',
      city: 'Gdańsk',
      category: 'family-celebration',
      title: 'The year the empty chair was filled',
      body:
        'Like my parents, we always set one extra plate on Christmas Eve. For years it stayed empty and we thought of it as a place for those we had lost. Then, about ten years ago, our neighbour Pani Zofia mentioned she would be alone because her son could not fly home. My wife simply said: "Then you are our guest."\n\nShe came with a jar of herring and a small bag of opłatek from her parish. When we shared the wafer she wished my youngest grandson patience with his maths homework, and we all laughed. Since then she has been with us every Wigilia, and the children call her Ciocia Zosia.\n\nWe still set one more plate than we need. Now the grandchildren ask every year: "Who might come this time?"',
      images: [img.oplatek],
      comments: [
        {
          authorUsername: 'ania_poznan',
          authorDisplayName: 'Ania',
          body: 'This is exactly what that empty place is for. Thank you for sharing — it made me call my neighbour.',
        },
      ],
    },
  ],
};

export default poland;
