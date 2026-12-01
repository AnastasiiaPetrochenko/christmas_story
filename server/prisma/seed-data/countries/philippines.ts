import type { SeedCountryProfile } from '../types.js';

const philippines: SeedCountryProfile = {
  iso2: 'PH',
  slug: 'philippines',
  tagline: 'Star lanterns, dawn Masses and a Christmas season that starts in September',
  summary:
    'The Philippines is famous for celebrating one of the longest Christmas seasons in the world. As soon as the "Ber months" begin in September, carols play in shopping malls, star-shaped parol lanterns appear in windows and families start planning their reunions. With a large Catholic majority shaped by more than three centuries of Spanish rule, the season blends church devotion with Filipino warmth, food and music.\n\n' +
    'At its heart Pasko (Christmas) is about family. Overseas workers fly home, relatives crowd into one house for Noche Buena, and children go door to door singing carols. The celebrations do not stop on 25 December: they continue through New Year and, for many families, until the Feast of the Three Kings in early January.',
  celebrationDates: '16 December – first Sunday of January (main days 24–25 December)',
  celebrationOverview:
    'The devotional heart of the season is Simbang Gabi, a novena of nine Masses held before dawn (or, increasingly, in the evening before) from 16 to 24 December. On Christmas Eve families attend a late Mass and then gather for Noche Buena, a midnight feast of ham, cheese, rice cakes and sweets. Christmas Day is for visiting relatives: children "mano" (press an elder\'s hand to their forehead as a sign of respect) to their godparents and often receive small gifts of money or sweets.\n\n' +
    'The season rolls on through Media Noche, the New Year\'s Eve feast, and traditionally closes with the Feast of the Three Kings (Tatlong Hari), celebrated on the first Sunday of January. In many places, the festive mood carries on until the Feast of the Santo Niño (the Child Jesus) on the third Sunday of January.',
  decorationsOverview:
    'The single most iconic decoration is the parol, a star-shaped lantern representing the Star of Bethlehem, hung in windows, along streets and in front of churches. Homes also display a belén (nativity scene) and a Christmas tree, often decorated from September onwards. Towns string capiz-shell lanterns and coloured lights across streets, malls compete with elaborate light shows, and in San Fernando, Pampanga, giant electric lanterns with thousands of bulbs dazzle visitors.',
  cover: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Simbang_Gabi_-_San_Agustin_Church.jpg/1280px-Simbang_Gabi_-_San_Agustin_Church.jpg',
    credit: 'Photo: Richmond Chi / Wikimedia Commons, CC BY-SA 4.0',
    alt: 'San Agustin Church in Intramuros, Manila, lit up at night during the Simbang Gabi season',
  },
  traditions: [
    {
      slug: 'ph-ber-months',
      title: 'The "Ber Months" Christmas Season',
      localName: 'Ber months',
      kind: 'CELEBRATION',
      prevalence: 'NATIONAL',
      summary:
        'For many Filipinos, the Christmas season unofficially begins on 1 September, the first of the "Ber months".',
      description:
        'In the Philippines, the months ending in "-ber" (September, October, November, December) are popularly treated as the Christmas countdown. From early September, carols play on the radio and in malls, decorations go up in shops and homes, and conversations turn to who will be home for the holidays.\n\n' +
        'The long build-up reflects how central Christmas is to Filipino family life. Many relatives working abroad plan their trips home around the season, and companies, schools and neighbourhoods hold Christmas parties throughout December.',
    },
    {
      slug: 'simbang-gabi',
      title: 'Simbang Gabi',
      localName: 'Simbang Gabi / Misa de Gallo',
      kind: 'CUSTOM',
      prevalence: 'NATIONAL',
      summary:
        'A novena of nine dawn Masses from 16 to 24 December, one of the most beloved Filipino Christmas devotions.',
      description:
        'Simbang Gabi ("night Mass") is a series of nine Masses celebrated before dawn from 16 to 24 December, often starting as early as 4 a.m. It dates back to the Spanish colonial period, when early-morning Masses allowed farmers to attend church before working in the fields. Many parishes now also hold "anticipated" evening Masses the night before for people who work or study.\n\n' +
        'There is a popular belief that someone who completes all nine Masses may have a special wish granted. Outside the church, vendors sell hot rice cakes such as bibingka and puto bumbong, along with salabat (ginger tea), so the walk home in the cool dawn air becomes part of the tradition.',
      image: {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Simbang_Gabi_at_Las_Pi%C3%B1as_Church_in_December_2024_01.jpg/1280px-Simbang_Gabi_at_Las_Pi%C3%B1as_Church_in_December_2024_01.jpg',
        credit: 'Photo: Sean Ronquillo (Ubediplomacy) / Wikimedia Commons, CC BY-SA 4.0',
        alt: 'Crowds gather in front of the illuminated Las Piñas Church for Simbang Gabi',
      },
    },
    {
      slug: 'parol-lantern',
      title: 'The Parol Star Lantern',
      localName: 'Parol',
      kind: 'DECORATION',
      prevalence: 'NATIONAL',
      summary:
        'A star-shaped lantern symbolising the Star of Bethlehem and the most recognisable symbol of Filipino Christmas.',
      description:
        'The parol (from the Spanish "farol", lantern) is a five-pointed star traditionally made from a bamboo frame covered with coloured Japanese paper and lit by a candle or bulb. It recalls the star that guided the Magi, and also the lanterns once carried by churchgoers to light their way to dawn Mass.\n\n' +
        'Today parols come in every material, from simple paper stars made in school to luminous capiz-shell lanterns and electric designs with flashing patterns. Hanging a parol in the window is a way for every household, rich or poor, to announce that Christmas has arrived.',
      image: {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Simple_capiz_parol.jpg/1280px-Simple_capiz_parol.jpg',
        credit: 'Photo: Eugene Alvin Villar (seav) / Wikimedia Commons, CC BY-SA 4.0',
        alt: 'A glowing star-shaped capiz-shell parol lantern hanging at night',
      },
    },
    {
      slug: 'giant-lantern-festival',
      title: 'Giant Lantern Festival of San Fernando',
      localName: 'Ligligan Parul',
      kind: 'CELEBRATION',
      prevalence: 'REGIONAL',
      summary:
        'Pampanga\'s capital hosts a competition of enormous electric lanterns that pulse with light in time to music.',
      description:
        'San Fernando in Pampanga is often called the "Christmas Capital of the Philippines" because of its lantern-making tradition. Every December, villages (barangays) compete in the Ligligan Parul, or Giant Lantern Festival, unveiling lanterns many metres across that contain thousands of bulbs.\n\n' +
        'The patterns of light are controlled by hand-operated rotors, a local craft passed down through families of lantern makers. The festival traces its roots to lantern processions in the early twentieth century and today draws visitors from across the country.',
      image: {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/GLFjf1416_06.JPG/1280px-GLFjf1416_06.JPG',
        credit: 'Photo: Ramon FVelasquez / Wikimedia Commons, CC BY-SA 3.0',
        alt: 'A huge circular giant lantern glowing in coloured patterns against the night sky in San Fernando, Pampanga',
      },
    },
    {
      slug: 'noche-buena',
      title: 'Noche Buena',
      localName: 'Noche Buena',
      kind: 'CUSTOM',
      prevalence: 'NATIONAL',
      summary:
        'The Christmas Eve family feast eaten around midnight, after the last Mass of Simbang Gabi.',
      description:
        'Noche Buena ("good night") is the high point of the Filipino Christmas. After the Christmas Eve Mass, families sit down together around midnight to share a feast. Classic dishes include hamon (sweet-glazed Christmas ham), queso de bola (a red-waxed ball of Edam cheese), Filipino-style sweet spaghetti, fruit salad, leche flan and rice cakes, and in some homes a whole roast pig (lechon).\n\n' +
        'The menu differs by region and budget, but the spirit is the same: the whole family, often several generations, staying up together to welcome Christmas Day.',
      image: {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Christmas_Noche_Buena_in_the_Philippines%2C_Dec_2025.jpg/1280px-Christmas_Noche_Buena_in_the_Philippines%2C_Dec_2025.jpg',
        credit: 'Photo: Ralff Nestor Nacor / Wikimedia Commons, CC BY-SA 4.0',
        alt: 'A home Noche Buena table with festive dishes beside a small Christmas tree',
      },
    },
  ],
  dishes: [
    {
      slug: 'bibingka',
      name: 'Bibingka',
      localName: 'Bibingka',
      course: 'BAKED',
      description:
        'A soft, slightly smoky rice cake baked in banana leaves and topped with salted egg, cheese, butter and grated coconut.',
      story:
        'Bibingka is traditionally cooked in a clay pot lined with banana leaves, with hot coals placed both below and on top so the cake bakes from both sides. It is the classic snack sold outside churches after Simbang Gabi, eaten warm with a cup of salabat (ginger tea) in the early morning. Toppings vary by region, but salted duck egg, white cheese and a brush of butter with sugar are typical.',
      image: {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Bibingka_%28Philippines%29.jpg/1280px-Bibingka_%28Philippines%29.jpg',
        credit: 'Photo: Obsidian Soul / Wikimedia Commons, CC0',
        alt: 'Two golden bibingka rice cakes in banana-leaf liners on a white plate',
      },
      featured: true,
      recipe: {
        servings: 6,
        prepMinutes: 20,
        cookMinutes: 25,
        difficulty: 'EASY',
        ingredients: [
          { quantity: '250 g (2 cups)', item: 'rice flour (not glutinous)' },
          { quantity: '1 tbsp', item: 'baking powder' },
          { quantity: '¼ tsp', item: 'salt' },
          { quantity: '3', item: 'eggs' },
          { quantity: '150 g (¾ cup)', item: 'white sugar, plus extra for sprinkling' },
          { quantity: '400 ml (1⅔ cups)', item: 'coconut milk' },
          { quantity: '60 g (4 tbsp)', item: 'butter, melted, plus extra for brushing' },
          { quantity: 'as needed', item: 'banana leaves, wilted briefly over a flame, to line the moulds' },
          { quantity: '1–2', item: 'salted duck eggs, sliced' },
          { quantity: '60 g', item: 'kesong puti or mild white cheese (or grated cheddar), sliced' },
          { quantity: '3 tbsp', item: 'grated fresh or desiccated coconut, to serve' },
        ],
        steps: [
          'Heat the oven to 200 °C (400 °F). Line six small tart tins or ramekins (about 10 cm / 4 in) with circles of banana leaf and brush them with butter.',
          'Whisk the rice flour, baking powder and salt together in a bowl.',
          'In a second bowl beat the eggs with the sugar until pale, then whisk in the coconut milk and melted butter.',
          'Pour the wet mixture into the dry ingredients and whisk until smooth. The batter should be pourable, like thick pancake batter.',
          'Divide the batter between the lined tins. Bake for 15 minutes, then lay slices of salted egg and cheese on top.',
          'Bake for another 8–10 minutes until puffed and golden and a skewer comes out clean. For a toasted top, finish for 1–2 minutes under the grill (broiler).',
          'Brush the hot cakes with butter, sprinkle with sugar and grated coconut, and serve warm.',
        ],
        tips: 'If you cannot find banana leaves, use baking paper; you will lose a little of the fragrance but the texture will be the same.',
      },
    },
    {
      slug: 'puto-bumbong',
      name: 'Puto Bumbong',
      localName: 'Puto bumbong',
      course: 'DESSERT',
      description:
        'Purple sticky-rice cakes steamed in bamboo tubes and served on banana leaves with butter, muscovado sugar and grated coconut.',
      story:
        'Puto bumbong takes its name from the bamboo tubes (bumbong) in which it is steamed. It is traditionally made from a purple heirloom glutinous rice called pirurutong, soaked and ground into a damp flour, though many cooks now add ube or food colouring for the striking violet colour. Like bibingka, it is closely tied to Simbang Gabi and is sold by vendors outside churches through the December dawn Masses.',
      image: {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Puto_Bumbong_outside_Our_Lady_of_the_Abandoned_Sta_Ana-2.jpg/1280px-Puto_Bumbong_outside_Our_Lady_of_the_Abandoned_Sta_Ana-2.jpg',
        credit: 'Photo: Churihan / Wikimedia Commons, CC BY-SA 4.0',
        alt: 'Purple puto bumbong topped with grated coconut and muscovado sugar on a banana leaf',
      },
    },
    {
      slug: 'leche-flan',
      name: 'Leche Flan',
      localName: 'Leche flan',
      course: 'DESSERT',
      description:
        'A rich, dense caramel custard made with egg yolks and condensed milk, a fixture of Filipino holiday tables.',
      story:
        'Leche flan came to the Philippines with Spanish colonial cooking, but the Filipino version is richer than its European cousins, using mostly egg yolks and canned milk. It is traditionally steamed in an oval tin mould called a llanera. No Noche Buena or Media Noche spread feels complete without at least one flan, and it is a favourite gift to bring to family gatherings.',
      image: {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Leche_flan_%28Philippines%29_01.jpg/1280px-Leche_flan_%28Philippines%29_01.jpg',
        credit: 'Photo: Obsidian Soul / Wikimedia Commons, CC0',
        alt: 'A round leche flan cut into wedges with caramel syrup in a dark dish',
      },
      recipe: {
        servings: 8,
        prepMinutes: 20,
        cookMinutes: 50,
        difficulty: 'MEDIUM',
        ingredients: [
          { quantity: '150 g (¾ cup)', item: 'white sugar, for the caramel' },
          { quantity: '3 tbsp', item: 'water' },
          { quantity: '10', item: 'egg yolks' },
          { quantity: '1 can (395 g / 14 oz)', item: 'sweetened condensed milk' },
          { quantity: '1 can (370 ml / 12 fl oz)', item: 'evaporated milk' },
          { quantity: '1 tsp', item: 'vanilla extract' },
          { quantity: '1 tsp', item: 'finely grated calamansi or lime zest (optional)' },
        ],
        steps: [
          'Put the sugar and water in a small pan over medium heat. Swirl (do not stir) until the sugar melts and turns a deep amber caramel.',
          'Immediately pour the caramel into a 20 cm (8 in) round tin or two llaneras, tilting to coat the base. It will harden as it cools.',
          'Gently whisk the egg yolks, condensed milk, evaporated milk, vanilla and zest together, trying not to create foam.',
          'Strain the custard through a fine sieve onto the set caramel. Cover tightly with foil.',
          'Steam over gently simmering water for 35–45 minutes, or bake in a water bath at 160 °C (325 °F) for about 50 minutes, until set with a slight wobble in the centre.',
          'Cool, then chill for at least 4 hours or overnight.',
          'Run a knife around the edge, place a serving plate on top and invert quickly so the caramel sauce flows over the flan.',
        ],
        tips: 'Keep the heat low: steam that boils too hard creates bubbles. Save the egg whites for meringues or silvanas.',
      },
    },
  ],
  greetings: [
    { language: 'Filipino (Tagalog)', phrase: 'Maligayang Pasko!', translation: 'Merry Christmas!' },
    { language: 'Cebuano', phrase: 'Malipayong Pasko!', translation: 'Merry Christmas!' },
    { language: 'Filipino (Tagalog)', phrase: 'Manigong Bagong Taon!', translation: 'Prosperous New Year!' },
  ],
  facts: [
    'The word "parol" comes from the Spanish "farol", meaning lantern.',
    'Simbang Gabi consists of nine Masses, from 16 to 24 December, echoing the nine days of a Catholic novena.',
    'San Fernando in Pampanga is widely known as the "Christmas Capital of the Philippines" because of its giant lantern tradition.',
    'Queso de bola, a staple of the Noche Buena table, is Edam cheese, imported to the islands for generations and recognisable by its red wax coating.',
  ],
  communityPosts: [
    {
      authorUsername: 'liza_sanfernando',
      authorDisplayName: 'Liza',
      authorBio: 'Teacher, mother of two, and a proud Kapampangan who can never resist a lantern stall.',
      city: 'San Fernando, Pampanga',
      category: 'decoration',
      title: 'Building our family parol with Lolo Ben',
      body:
        'Every year on the first weekend of December, my father (Lolo Ben to my kids) brings out his box of bamboo strips, wire and coloured cellophane. In our family we still make one parol by hand, even though the street outside is full of electric ones that flash in a hundred patterns.\n\n' +
        'Lolo cuts and ties the frame, my daughter chooses the colours, and my son is in charge of the glue (and of getting glue everywhere). It always takes the whole afternoon, with merienda of pancit and soft drinks in between.\n\n' +
        'When it is finished we hang it at the window and switch on the little bulb inside. It is never perfect, one point is always a bit crooked, but to us it is the most beautiful star in Pampanga.',
      images: [
        {
          url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Christmas_lanterns.jpg/1280px-Christmas_lanterns.jpg',
          credit: 'Photo: Lady01v / Wikimedia Commons, CC BY-SA 4.0',
          alt: 'A roadside stall at night covered with brightly lit star and flower lanterns',
        },
      ],
      comments: [
        {
          authorUsername: 'marco_quezoncity',
          authorDisplayName: 'Marco',
          body: 'This made me miss my lola. We used papel de Hapon every year and the parol never survived the January rain, haha.',
        },
        {
          authorUsername: 'jun_cebucity',
          authorDisplayName: 'Jun',
          body: 'A crooked point means it was made with love. Maligayang Pasko to your family!',
        },
      ],
    },
    {
      authorUsername: 'jun_cebucity',
      authorDisplayName: 'Jun',
      authorBio: 'Nurse working night shifts, early-morning Mass-goer, bibingka enthusiast.',
      city: 'Cebu City',
      category: 'food',
      title: 'Nine dawns, nine bibingkas',
      body:
        'Since high school my cousin and I have tried to complete all nine Simbang Gabi Masses. We meet outside the church gate at 3:45 a.m., half-asleep, with jackets because December mornings in Cebu are the only time it is a little cool.\n\n' +
        'Our reward is the same every time: one bibingka each from the same lady who has been selling outside our parish for years. She cooks them in clay pots with coals on top, and we eat them standing on the pavement, burning our fingers.\n\n' +
        'We have not made all nine every year, especially since I started working nights. But when we do, on the morning of the 24th, we treat ourselves to puto bumbong too. Malipayong Pasko, everyone!',
      images: [
        {
          url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Bibingka_%28Philippines%29_2.jpg/1280px-Bibingka_%28Philippines%29_2.jpg',
          credit: 'Photo: Obsidian Soul / Wikimedia Commons, CC0',
          alt: 'A plate of freshly baked bibingka rice cakes in banana-leaf cups',
        },
      ],
      comments: [
        {
          authorUsername: 'liza_sanfernando',
          authorDisplayName: 'Liza',
          body: 'The bibingka after Simbang Gabi always tastes better than any other time of year. Good luck completing all nine!',
        },
      ],
    },
  ],
};

export default philippines;
