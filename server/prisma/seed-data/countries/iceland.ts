import type { SeedCountryProfile } from '../types.js';

const iceland: SeedCountryProfile = {
  iso2: 'IS',
  slug: 'iceland',
  tagline: 'Thirteen mischievous Yule Lads, a hungry cat and a flood of new books',
  summary:
    "Icelandic Christmas, jól, arrives in the darkest weeks of the year, when the sun barely clears the horizon and towns are lit by candles, Advent lights and the occasional dance of the northern lights. It is a season rich in folklore: thirteen troll-like Yule Lads come down from the mountains one by one, their terrifying mother Grýla hunts for naughty children, and a giant Yule Cat prowls for anyone without new clothes.\n\nAlongside the trolls are gentler pleasures: families cutting intricate patterns into thin leaf bread, the smell of smoked lamb, and the much-loved Jólabókaflóð, the Christmas book flood, when new books are given on Christmas Eve and read late into the night.",
  celebrationDates: '24–26 December (season 12 December – 6 January)',
  celebrationOverview:
    "The Christmas season stretches over twenty-six days. From 12 December, children place a shoe on the windowsill each night, and one Yule Lad visits after another, leaving a small gift – or a potato if the child has misbehaved. The main celebration begins precisely at 18:00 on Christmas Eve (aðfangadagur), when church bells ring and the evening service is broadcast on national radio. Families then sit down to a festive dinner, open their presents and spend the evening reading new books.\n\nChristmas Day and Boxing Day are quiet days for family gatherings and big lunches of hangikjöt. The season ends on 6 January, þrettándinn (the thirteenth day), with bonfires, fireworks and elves' processions, as the last Yule Lad heads back to the mountains.",
  decorationsOverview:
    "In the long darkness, light is the main decoration. Homes display electric Advent candle arches and stars in their windows, and many families place lights on the graves of loved ones in the churchyard before Christmas. Christmas trees are decorated with lights, small heart-shaped paper baskets and homemade ornaments, and Reykjavík's Laugavegur and Austurvöllur square are hung with lights and greenery. Wreaths with four Advent candles sit on many tables throughout December.",
  cover: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/Snowy_Reykjav%C3%ADk_-_panoramio.jpg/1280px-Snowy_Reykjav%C3%ADk_-_panoramio.jpg',
    credit: 'Photo: Petr Kraumann / Wikimedia Commons, CC BY 3.0',
    alt: 'A snowy Reykjavík street glowing under streetlights at night, with Hallgrímskirkja church at the end',
  },
  traditions: [
    {
      slug: 'icelandic-yule-lads',
      title: 'The Thirteen Yule Lads',
      localName: 'Jólasveinarnir',
      kind: 'FOLKLORE',
      prevalence: 'NATIONAL',
      summary: 'Thirteen troll brothers come to town one by one in the nights before Christmas, each with his own mischievous habit.',
      description:
        "Iceland's Christmas visitors are not one Santa but thirteen jólasveinar, sons of the troll Grýla. From the night of 11–12 December one arrives each night: Stekkjastaur (Sheep-Cote Clod), who harasses sheep; Giljagaur (Gully Gawk); Stúfur (Stubby); Þvörusleikir (Spoon-Licker); Pottaskefill (Pot-Scraper); Askasleikir (Bowl-Licker); Hurðaskellir (Door-Slammer); Skyrgámur (Skyr-Gobbler); Bjúgnakrækir (Sausage-Swiper); Gluggagægir (Window-Peeper); Gáttaþefur (Doorway-Sniffer); Ketkrókur (Meat-Hook); and finally Kertasníkir (Candle-Stealer) on 24 December. From Christmas Day they leave again in the same order, one per day, until 6 January.\n\nIn older folklore they were frightening pranksters and thieves; their number and names were settled for most people by Jóhannes úr Kötlum's 1932 poem \"Jólasveinarnir\". Today they are friendlier, dress in red, and leave small gifts in the shoes children put on their windowsills – but a naughty child may still find a raw potato.",
      image: {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/%D2%90%D1%80%D1%96%D0%BB%D0%B0_%28%D1%96%D1%81%D0%BB%D0%B0%D0%BD%D0%B4%D1%81%D1%8C%D0%BA%D0%B8%D0%B9_%D0%BF%D0%B5%D1%80%D1%81%D0%BE%D0%BD%D0%B0%D0%B6%29_%D0%BD%D0%B0_%D0%BB%D0%B5%D1%82%D0%BE%D0%B2%D0%B8%D1%89%D1%96_%D0%9A%D0%B5%D0%BF%D0%BB%D0%B0%D0%B2%D1%96%D0%BA.jpg/1280px-%D2%90%D1%80%D1%96%D0%BB%D0%B0_%28%D1%96%D1%81%D0%BB%D0%B0%D0%BD%D0%B4%D1%81%D1%8C%D0%BA%D0%B8%D0%B9_%D0%BF%D0%B5%D1%80%D1%81%D0%BE%D0%BD%D0%B0%D0%B6%29_%D0%BD%D0%B0_%D0%BB%D0%B5%D1%82%D0%BE%D0%B2%D0%B8%D1%89%D1%96_%D0%9A%D0%B5%D0%BF%D0%BB%D0%B0%D0%B2%D1%96%D0%BA.jpg',
        credit: 'Photo: Andrii Gladii / Wikimedia Commons, CC BY-SA 4.0',
        alt: 'Sculptures of the troll Grýla stirring her cooking pot beside one of her Yule Lad sons',
      },
    },
    {
      slug: 'gryla-and-the-yule-cat',
      title: 'Grýla and the Yule Cat',
      localName: 'Grýla og Jólakötturinn',
      kind: 'FOLKLORE',
      prevalence: 'NATIONAL',
      summary: 'A child-eating troll mother and her giant cat, who devours anyone who has not received new clothes for Christmas.',
      description:
        "Grýla is one of the oldest figures in Icelandic folklore: a huge, hideous troll woman who lives in the mountains with her lazy husband Leppalúði and her thirteen sons, and who comes down at Christmas to carry off misbehaving children in her sack and boil them into stew. The tales of Grýla and her sons were once so frightening that a public decree in 1746 is said to have forbidden parents from using the Yule Lads to scare their children.\n\nHer pet, Jólakötturinn (the Yule Cat), is a monstrous black cat that roams the snowy countryside on Christmas Eve and eats anyone who has not received a new piece of clothing before Christmas. The tale is often linked to the old custom of rewarding farm workers who finished processing the autumn wool with new clothes. Today it is the reason many Icelandic children are still sure to get at least a new pair of socks.",
      image: {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Gato_de_Yule_em_Reykjav%C3%ADk_%28cropped%29.jpg/1280px-Gato_de_Yule_em_Reykjav%C3%ADk_%28cropped%29.jpg',
        credit: 'Photo: Christine Rondeau / Wikimedia Commons, CC BY 2.0',
        alt: 'The giant illuminated Yule Cat (Jólakötturinn) light sculpture with glowing red eyes in central Reykjavík',
      },
    },
    {
      slug: 'jolabokaflod',
      title: 'The Christmas Book Flood',
      localName: 'Jólabókaflóð',
      kind: 'CUSTOM',
      prevalence: 'NATIONAL',
      summary: 'Most new Icelandic books are published before Christmas, given as gifts on Christmas Eve and read that very night.',
      description:
        "Books are among the most popular Christmas presents in Iceland, and the publishing year revolves around them: most new titles appear in the autumn, in time for the jólabókaflóð, the \"Christmas book flood\". Each year a catalogue of new books, Bókatíðindi, is sent to homes across the country, and families pore over it to choose gifts.\n\nThe custom took hold during and after the Second World War, when imported goods were scarce but paper was not, making books the ideal gift. On Christmas Eve, after dinner and presents, many Icelanders curl up with their new book, a mug of hot chocolate and a few chocolates, and read late into the night.",
      image: {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/B%C3%B3kab%C3%BA%C3%B0_%282517085346%29.jpg/1280px-B%C3%B3kab%C3%BA%C3%B0_%282517085346%29.jpg',
        credit: 'Photo: Helgi Halldórsson from Reykjavík, Iceland / Wikimedia Commons, CC BY-SA 2.0',
        alt: 'Crowded shelves and stacks of books in a Reykjavík bookshop',
      },
    },
    {
      slug: 'iceland-christmas-at-six',
      title: 'Christmas Rings In at Six',
      localName: 'Jólin hringd inn',
      kind: 'CELEBRATION',
      prevalence: 'NATIONAL',
      summary: 'At exactly 18:00 on Christmas Eve, church bells ring across the country and the holy evening officially begins.',
      description:
        "In Iceland, as in much of the Nordic region, the most important moment of Christmas is the evening of 24 December. Following an old tradition that a holy day begins at sunset the evening before, Christmas is \"rung in\" at precisely six o'clock. National radio broadcasts the bells and the evening service (aftansöngur) from Reykjavík Cathedral, and at that moment families across the country wish each other \"Gleðileg jól\".\n\nShops and businesses close early in the afternoon, streets fall quiet, and households sit down to their Christmas dinner – often hamborgarhryggur (glazed smoked pork loin), rjúpa (ptarmigan) or roast lamb – before opening presents.",
      image: {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/Lighting_of_the_Oslo_Christmas_Tree_%283078663810%29.jpg/1280px-Lighting_of_the_Oslo_Christmas_Tree_%283078663810%29.jpg',
        credit: 'Photo: Helgi Halldórsson from Reykjavík, Iceland / Wikimedia Commons, CC BY-SA 2.0',
        alt: 'Reykjavík Cathedral at night beside a tall Christmas tree strung with lights',
      },
    },
    {
      slug: 'icelandic-advent-lights',
      title: 'Advent Lights in the Darkness',
      localName: 'Aðventuljós',
      kind: 'DECORATION',
      prevalence: 'NATIONAL',
      summary: 'Candle arches, stars and strings of light fill windows and churchyards through the darkest weeks of the year.',
      description:
        "With only four or five hours of daylight in Reykjavík around the winter solstice, Icelanders decorate generously with light. From the first Sunday of Advent, windows across the country glow with electric candle arches and illuminated stars, and homes and gardens are strung with lights that often stay up well into January. An Advent wreath with four candles, one lit each Sunday, is found in many homes.\n\nA particularly moving custom is the lighting of graves: before Christmas many families visit the churchyard to place a small lit cross or lantern on the grave of a loved one, so that cemeteries such as Fossvogur in Reykjavík glow softly through the holidays.",
    },
  ],
  dishes: [
    {
      slug: 'laufabraud',
      name: 'Leaf Bread',
      localName: 'Laufabrauð',
      course: 'BAKED',
      description: 'Paper-thin rounds of dough cut into intricate leaf-like patterns and quickly fried until crisp.',
      story:
        "Laufabrauð originated in northern Iceland, possibly because flour was once so scarce that the bread had to be rolled as thin as possible to feed everyone. It has since spread across the country, and making it is a festive family occasion in early December: the dough is rolled out until you can almost read through it, then each member of the family cuts their own patterns with a small knife or a brass laufabrauð roller, folding back the cut strips into leaves, stars and zigzags. The crisp rounds are eaten with hangikjöt and butter over Christmas.",
      image: {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Various_laufabrau%C3%B0_designs.jpg/1280px-Various_laufabrau%C3%B0_designs.jpg',
        credit: 'Photo: Surya Mjöll / Wikimedia Commons, CC BY 4.0',
        alt: 'Six rounds of fried laufabrauð with intricate cut star and leaf patterns',
      },
      featured: true,
      recipe: {
        servings: 20,
        prepMinutes: 90,
        cookMinutes: 30,
        difficulty: 'MEDIUM',
        ingredients: [
          { quantity: '500 g (4 cups)', item: 'plain flour, plus extra for rolling' },
          { quantity: '1 tsp', item: 'baking powder' },
          { quantity: '1 tbsp', item: 'sugar' },
          { quantity: '1/2 tsp', item: 'salt' },
          { quantity: '300 ml (1¼ cups)', item: 'whole milk' },
          { quantity: '25 g (2 tbsp)', item: 'butter' },
          { quantity: 'about 1 litre', item: 'vegetable oil or traditionally tallow, for frying' },
        ],
        steps: [
          'Mix the flour, baking powder, sugar and salt in a bowl.',
          'Heat the milk and butter until just boiling, pour over the dry ingredients and stir, then knead into a smooth, firm dough. Keep it covered with a damp cloth so it does not dry out.',
          'Divide the dough into about 20 pieces. Roll each piece out on a floured surface until very thin (1–2 mm) and cut out a round about 20 cm across, using a plate as a guide.',
          'Fold each round in half and cut parallel V-shaped or straight slits with a small sharp knife (or run a laufabrauð roller across it). Unfold, then fold every other strip back on itself to create a pattern. Prick the uncut parts with a fork.',
          'Heat the oil to about 180 °C (350 °F) in a wide, deep pan. Fry the rounds one at a time for 5–10 seconds per side, until golden and crisp.',
          'Lift out, drain briefly and press each round flat under a pan lid or board lined with kitchen paper while it is still hot. Store in an airtight tin.',
        ],
        tips: 'Make it a family event: one person rolls, everyone else cuts patterns, and an adult handles the frying. Stack the rolled rounds between sheets of baking paper while you work.',
      },
    },
    {
      slug: 'hangikjot',
      name: 'Smoked Lamb',
      localName: 'Hangikjöt',
      course: 'MAIN',
      description: 'Lamb smoked over birch or dried sheep dung, boiled and served with potatoes in white sauce, peas, red cabbage and laufabrauð.',
      story:
        "Hangikjöt means \"hung meat\": traditionally lamb or mutton was hung in the rafters of the turf-house kitchen to be smoked by the fire. Today it is smoked over birch wood or, for the classic flavour, dried sheep dung. It is the quintessential Icelandic Christmas Day dish, served hot or cold with boiled potatoes in uppstúfur (a sweet white sauce), green peas, pickled red cabbage and laufabrauð, and thin slices are eaten on flatbread throughout the season.",
      image: {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Hangikj%C3%B6t.jpg/1280px-Hangikj%C3%B6t.jpg',
        credit: 'Photo: Martin Sønderlev Christensen / Wikimedia Commons, CC BY-SA 2.0',
        alt: 'A plate of hangikjöt with potatoes in white sauce, green peas and red cabbage',
      },
      recipe: {
        servings: 6,
        prepMinutes: 20,
        cookMinutes: 120,
        difficulty: 'EASY',
        ingredients: [
          { quantity: '2 kg (4½ lb)', item: 'hangikjöt (Icelandic smoked lamb leg), bone in' },
          { quantity: '1 kg (2¼ lb)', item: 'small potatoes' },
          { quantity: '40 g (3 tbsp)', item: 'butter' },
          { quantity: '40 g (1/3 cup)', item: 'plain flour' },
          { quantity: '500 ml (2 cups)', item: 'whole milk' },
          { quantity: '1–2 tbsp', item: 'sugar' },
          { quantity: '1 pinch', item: 'each salt and grated nutmeg' },
          { quantity: '300 g', item: 'green peas, to serve' },
          { quantity: '1 jar', item: 'pickled red cabbage, to serve' },
          { quantity: '', item: 'laufabrauð and butter, to serve' },
        ],
        steps: [
          'Put the lamb in a large pot, cover with cold water and bring slowly to the boil, skimming off any foam.',
          'Reduce the heat and simmer gently, covered, for about 45 minutes per kilo (about 1½ hours for a 2 kg leg).',
          'Turn off the heat and leave the meat to rest in the cooking water for 30 minutes so it stays juicy. (For serving cold, let it cool completely in the water.)',
          'Meanwhile boil the potatoes until tender, then peel them.',
          'For the uppstúfur, melt the butter in a pan, stir in the flour and cook for 1 minute. Gradually whisk in the milk and simmer for 5 minutes until smooth and thick. Season with sugar, salt and nutmeg, then fold in the potatoes.',
          'Slice the lamb thinly and serve with the creamed potatoes, peas, red cabbage and laufabrauð.',
        ],
        tips: 'Hangikjöt is quite salty; if yours is very salty, soak it in cold water for a few hours before cooking.',
      },
    },
    {
      slug: 'icelandic-mondlugrautur',
      name: 'Christmas Rice Pudding with a Hidden Almond',
      localName: 'Möndlugrautur',
      course: 'DESSERT',
      description: 'Creamy rice pudding in which a single whole almond is hidden – whoever finds it wins a prize.',
      story:
        "Rice pudding with a hidden almond is shared across the Nordic countries, and in Iceland it is often served at lunchtime on Christmas Eve or as dessert after the Christmas dinner, sometimes folded with whipped cream in the Danish style as ris à l'amande. Everyone eats carefully, and the person who finds the single whole almond receives the möndlugjöf, the almond gift – often a marzipan pig, a board game or a box of chocolates. Sharp-eyed children have been known to hide the almond in their cheek until everyone else has finished.",
      image: {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Risalamande%2C_a_Danish_Christmas_dessert.jpg/1280px-Risalamande%2C_a_Danish_Christmas_dessert.jpg',
        credit: 'Photo: Lorie Shaull / Wikimedia Commons, CC BY-SA 4.0',
        alt: 'Christmas rice pudding folded with cream, served with cherry sauce',
      },
      recipe: {
        servings: 6,
        prepMinutes: 10,
        cookMinutes: 50,
        difficulty: 'EASY',
        ingredients: [
          { quantity: '200 g (1 cup)', item: 'short-grain pudding rice' },
          { quantity: '250 ml (1 cup)', item: 'water' },
          { quantity: '1 litre (4 cups)', item: 'whole milk' },
          { quantity: '1/2 tsp', item: 'salt' },
          { quantity: '1', item: 'vanilla pod, split (or 1 tsp vanilla extract)' },
          { quantity: '1', item: 'whole blanched almond' },
          { quantity: '3 tbsp', item: 'sugar mixed with 1 tsp ground cinnamon, to serve' },
          { quantity: '', item: 'cold milk or whipped cream, to serve' },
        ],
        steps: [
          'Bring the rice and water to the boil in a heavy-based pan and simmer for 2–3 minutes until the water is almost absorbed.',
          'Add the milk, salt and vanilla pod, bring back to the boil, stirring, then lower the heat.',
          'Simmer very gently for 40–45 minutes, stirring often so it does not catch on the bottom, until thick and creamy.',
          'Remove the vanilla pod and stir the whole almond into the pot.',
          'Serve warm in bowls with cinnamon sugar and a splash of cold milk – or let it cool and fold in whipped cream. Whoever finds the almond wins the almond gift.',
        ],
        tips: 'Make sure there is only one almond in the pot – and count the guests before deciding on the prize!',
      },
    },
  ],
  greetings: [
    { language: 'Icelandic', phrase: 'Gleðileg jól!', translation: 'Merry Christmas!' },
    { language: 'Icelandic', phrase: 'Gleðileg jól og farsælt komandi ár!', translation: 'Merry Christmas and a prosperous coming year!' },
  ],
  facts: [
    'Iceland has thirteen Yule Lads rather than one Santa; their now-standard names were popularised by Jóhannes úr Kötlum\'s 1932 poem "Jólasveinarnir".',
    'Christmas in Iceland officially begins at 18:00 on 24 December, when the evening service from Reykjavík Cathedral is broadcast on national radio.',
    'Each year the Bókatíðindi catalogue of newly published books is distributed to Icelandic homes ahead of the Christmas book flood.',
    'The Christmas season lasts until þrettándinn, 6 January, which is celebrated with bonfires and fireworks.',
  ],
  communityPosts: [
    {
      authorUsername: 'sigga_akureyri',
      authorDisplayName: 'Sigga',
      authorBio: 'Nurse, knitter and the fastest laufabrauð cutter in my family (my claim, not theirs).',
      city: 'Akureyri',
      category: 'food',
      title: 'Laufabrauð day at my grandmother\'s house',
      body:
        "Every year on the first Saturday of December, the whole family squeezes into my grandmother's kitchen in Akureyri for laufabrauð day. She makes the dough in the morning, my uncles roll it out so thin you can see the pattern of the tablecloth through it, and the rest of us sit around the table with our knives and the old brass roller that belonged to her mother.\n\nEveryone has their own signature pattern. Mine is a row of little fir trees, my cousin always does her initials, and my youngest son just cuts zigzags and is very proud. Grandmother does the frying herself and nobody is allowed near the pot.\n\nWe make well over a hundred rounds and they are packed into tins, each family taking some home. On Christmas Day, eating them with hangikjöt, I can always tell who cut which one.",
      images: [
        {
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Laufabrau%C3%B0_before_and_after_frying.jpg/1280px-Laufabrau%C3%B0_before_and_after_frying.jpg',
          credit: 'Photo: Surya Mjöll / Wikimedia Commons, CC BY 4.0',
          alt: 'A laufabrauð round before and after frying',
        },
      ],
      comments: [
        {
          authorUsername: 'helga_isafjordur',
          authorDisplayName: 'Helga',
          body: 'The brass roller from great-grandmother! We have one too and it is the most precious thing in the kitchen.',
        },
        {
          authorUsername: 'jon_selfoss',
          authorDisplayName: 'Jón',
          body: 'Little fir trees is very ambitious. I can only manage straight lines and I still tear half of them.',
        },
      ],
    },
    {
      authorUsername: 'bjarni_reykjavik',
      authorDisplayName: 'Bjarni',
      authorBio: 'Secondary school teacher, father of three, reader of far too many crime novels.',
      city: 'Reykjavík',
      category: 'story',
      title: 'Christmas Eve is for reading',
      body:
        "When I was a boy, the rule in our house was simple: after dinner and presents on Christmas Eve, you could stay up as late as you wanted, as long as you were reading. I have kept the rule with my own children. Every one of them gets at least one book, and by ten o'clock the living room is completely silent apart from pages turning and the occasional rustle of a chocolate wrapper.\n\nIn November we sit around the kitchen table with the book catalogue and everybody circles what they hope for. My eldest has started circling things for me too, which is how I ended up reading a fantasy trilogy last year – and loving it.\n\nWe also make sure everyone gets something new to wear, even just socks. My youngest still believes that the Yule Cat is out there, and honestly, it is a very good excuse for a new pair of socks.",
      images: [
        {
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/B%C3%B3kab%C3%BA%C3%B0_%282517085346%29.jpg/1280px-B%C3%B3kab%C3%BA%C3%B0_%282517085346%29.jpg',
          credit: 'Photo: Helgi Halldórsson from Reykjavík, Iceland / Wikimedia Commons, CC BY-SA 2.0',
          alt: 'Books piled high in a Reykjavík bookshop',
        },
      ],
      comments: [
        {
          authorUsername: 'helga_isafjordur',
          authorDisplayName: 'Helga',
          body: 'Reading until two in the morning on aðfangadagur is the best part of the whole year. Gleðileg jól!',
        },
      ],
    },
  ],
};

export default iceland;
