import type { SeedCountryProfile, SeedImage } from '../types.js';

const img = {
  cover: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/%D0%A4%D0%B5%D1%81%D1%82%D0%B8%D0%B2%D0%B0%D0%BB%D1%8C_%D0%B2%D0%BE_%D0%9B%D1%8C%D0%B2%D0%BE%D0%B2%D0%B5_%D0%BD%D0%B0_%D0%A0%D0%BE%D0%B6%D0%B4%D0%B5%D1%81%D1%82%D0%B2%D0%BE.jpg/1280px-%D0%A4%D0%B5%D1%81%D1%82%D0%B8%D0%B2%D0%B0%D0%BB%D1%8C_%D0%B2%D0%BE_%D0%9B%D1%8C%D0%B2%D0%BE%D0%B2%D0%B5_%D0%BD%D0%B0_%D0%A0%D0%BE%D0%B6%D0%B4%D0%B5%D1%81%D1%82%D0%B2%D0%BE.jpg',
    credit: 'Photo: Александр Водолазский / Wikimedia Commons, CC BY-SA 4.0',
    alt: 'Carollers in embroidered costumes carrying Christmas stars through a square in Lviv',
  },
  holySupper: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Twelve-dish_Christmas_Eve_supper.jpg/500px-Twelve-dish_Christmas_Eve_supper.jpg',
    credit: 'Photo: Oleh Petriv / Wikimedia Commons, Public domain',
    alt: 'Candlelit table with kutia, uzvar and other Christmas Eve dishes',
  },
  didukh: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/%D0%A3%D0%BA%D1%80%D0%B0%D1%97%D0%BD%D1%81%D1%8C%D0%BA%D0%B8%D0%B9_%D1%82%D1%80%D0%B0%D0%B4%D0%B8%D1%86%D1%96%D0%B9%D0%BD%D0%B8%D0%B9_%D0%94%D1%96%D0%B4%D1%83%D1%85-%D0%BE%D0%B1%D0%B5%D1%80%D1%96%D0%B3_-_Ukrainian_traditional_Didukh-amulet.jpg/1280px-%D0%A3%D0%BA%D1%80%D0%B0%D1%97%D0%BD%D1%81%D1%8C%D0%BA%D0%B8%D0%B9_%D1%82%D1%80%D0%B0%D0%B4%D0%B8%D1%86%D1%96%D0%B9%D0%BD%D0%B8%D0%B9_%D0%94%D1%96%D0%B4%D1%83%D1%85-%D0%BE%D0%B1%D0%B5%D1%80%D1%96%D0%B3_-_Ukrainian_traditional_Didukh-amulet.jpg',
    credit: 'Photo: Ifen Igor / Wikimedia Commons, CC BY-SA 4.0',
    alt: 'A didukh sheaf of wheat ears tied with ribbons and flowers',
  },
  stars: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Bright_stars_against_the_background_of_the_Lviv_town_hall.jpg/1280px-Bright_stars_against_the_background_of_the_Lviv_town_hall.jpg',
    credit: 'Photo: Halyna Kuchmanych / Wikimedia Commons, CC BY-SA 4.0',
    alt: 'Colourful carollers\' stars raised in front of the Lviv town hall tower',
  },
  vertep: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Vertep_%26_Koza.jpg/1280px-Vertep_%26_Koza.jpg',
    credit: 'Photo: Аимаина хикари / Wikimedia Commons, CC0',
    alt: 'A wooden vertep puppet-theatre box beside a costumed Christmas goat',
  },
  kutia: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Kutia_in_traditional_ukrainian_bowl_2023.jpg/1280px-Kutia_in_traditional_ukrainian_bowl_2023.jpg',
    credit: 'Photo: Віщун / Wikimedia Commons, CC BY-SA 4.0',
    alt: 'Kutia of wheat, poppy seeds and nuts in a painted ceramic bowl on an embroidered cloth',
  },
  varenyky: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Varenyky_with_Potatoes_-_2026_-01.jpg/1280px-Varenyky_with_Potatoes_-_2026_-01.jpg',
    credit: 'Photo: DemieK07 / Wikimedia Commons, CC BY-SA 4.0',
    alt: 'Potato varenyky on a clay plate with a bowl of sour cream',
  },
  uzvar: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Ukrainian_uzvar.jpg/1280px-Ukrainian_uzvar.jpg',
    credit: 'Photo: Ijon / Wikimedia Commons, CC BY 4.0',
    alt: 'A glass of amber uzvar dried-fruit drink',
  },
  pampushky: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Pampushky.jpg/1280px-Pampushky.jpg',
    credit: 'Photo: Kagor at Ukrainian Wikipedia / Wikimedia Commons, CC BY-SA 3.0',
    alt: 'Sugar-dusted pampushky, one cut open to show a jam filling',
  },
} satisfies Record<string, SeedImage>;

const ukraine: SeedCountryProfile = {
  iso2: 'UA',
  slug: 'ukraine',
  tagline: 'Twelve dishes, the first evening star and carols sung door to door',
  summary:
    'Christmas in Ukraine (Rizdvo) is a season rather than a single day. It begins with Holy Supper on Christmas Eve, when families wait for the first star to appear before sitting down to twelve meatless dishes, and it carries on through carolling, nativity plays and New Year to the feast of Vodokhreshche (Theophany). Many customs are far older than Christianity and are tied to the farming year, the memory of ancestors and wishes for a good harvest.\n\nThe festive calendar has recently changed. In 2023 the Orthodox Church of Ukraine and the Ukrainian Greek Catholic Church moved to the Revised Julian calendar, and the state made 25 December the official Christmas holiday. Most Ukrainians now celebrate on 24–25 December, while some parishes, communities and families keep the older date of 6–7 January. Both dates share the same traditions, and for many people the change has also become an expression of cultural identity.',
  celebrationDates: '24–25 December (some communities keep 6–7 January)',
  celebrationOverview:
    'The heart of Christmas is Sviatyi Vechir, Holy Evening, on 24 December. The day is often spent fasting and cooking; when the first star appears in the sky — a reminder of the Star of Bethlehem — the family gathers around a table laid with an embroidered cloth, a little hay beneath it, and twelve meatless dishes beginning with kutia. A candle is lit, prayers are said and departed relatives are remembered; in some homes a spoonful of kutia or an empty place is left for them. Many people then go to a night or morning church service.\n\nOn Christmas Day and the days that follow, groups of carollers go from house to house singing koliadky, often carrying a large star or performing a vertep nativity play, and are rewarded with sweets, coins or donations. The season continues with Shchedryi Vechir (Generous Evening) on 31 December, when New Year songs called shchedrivky are sung, and closes with Vodokhreshche (Theophany), which most churches now mark on 6 January.',
  decorationsOverview:
    'The most traditional decoration is the didukh, a sheaf of wheat, rye or oats that stands in a corner of the main room and symbolises the harvest and the spirits of ancestors. Homes are also dressed with embroidered towels (rushnyky), straw ornaments and candles, and carollers carry a colourful many-pointed Christmas star on a pole. The decorated tree (yalynka) became widespread in the twentieth century and today stands in most homes and city squares, while cities such as Lviv and Kyiv hold Christmas fairs, light displays and parades of star-bearers.',
  cover: img.cover,
  traditions: [
    {
      slug: 'ukraine-sviata-vecheria',
      title: 'Holy Supper and the first star',
      localName: 'Свята вечеря (Sviata vecheria)',
      kind: 'CUSTOM',
      prevalence: 'NATIONAL',
      summary: 'On Christmas Eve families wait for the first star, then share twelve meatless dishes in memory of the twelve apostles.',
      description:
        'Holy Supper is the most important family meal of the Ukrainian year. Traditionally no one eats during the day, and children watch the window for the first evening star, which signals that the meal can begin. The table is covered with an embroidered cloth, sometimes with hay or garlic placed underneath for prosperity and protection, and a candle is often set in a round kolach bread in the centre. The twelve dishes are meatless and dairy-free — kutia, borshch with mushroom dumplings, fish, varenyky, holubtsi, beans, mushrooms and uzvar are typical — and the number is most often linked to the twelve apostles.\n\nThe meal begins with a prayer and the words "Khrystos narodyvsia!" ("Christ is born!"), and kutia is tasted first. Departed family members are remembered, and in many homes a place is set or a spoonful of food is left for them. After supper, families sing carols together and many go to church.',
      image: img.holySupper,
    },
    {
      slug: 'ukraine-didukh',
      title: 'The didukh harvest sheaf',
      localName: 'Дідух (Didukh)',
      kind: 'DECORATION',
      prevalence: 'NATIONAL',
      summary: 'A decorated sheaf of grain, "the grandfather", is brought into the home on Christmas Eve to honour ancestors and the harvest.',
      description:
        'The name didukh comes from the word for grandfather or forefather. Traditionally it was made from the last sheaf gathered at harvest time, kept until Christmas Eve and then carried into the house by the head of the family, who greeted the household with it before placing it in the place of honour, often near the icons. Folk belief held that the spirits of ancestors were present in the grain during the holidays.\n\nThe didukh stayed in the home until after the New Year festivities, when it was traditionally burned or the grain was returned to the fields. Today many families buy small decorative didukhs with ribbons and dried flowers, and large ones are set up in town squares alongside the Christmas tree.',
      image: img.didukh,
    },
    {
      slug: 'ukraine-koliadky',
      title: 'Koliadky carols and the Christmas star',
      localName: 'Колядки (Koliadky)',
      kind: 'MUSIC',
      prevalence: 'NATIONAL',
      summary: 'Groups of carollers carrying a bright star go from house to house singing koliadky and wishing the household a good year.',
      description:
        'Koliadky are Christmas carols, some with Christian lyrics and some preserving much older verses about the creation of the world, the farmstead and the family. Carollers — children, students, church choirs or groups of friends — go door to door from Christmas Day onwards, asking permission to sing and rewarding the household with blessings. In return they receive sweets, money or treats, and today many groups collect donations for charity.\n\nThe group is often led by a star-bearer carrying a large, many-pointed star on a pole, recalling the Star of Bethlehem. Lviv holds a well-known parade of star-bearers in the Christmas season. Around New Year, carols give way to shchedrivky, "generous" songs that wish wealth and health — including "Shchedryk", the melody behind the English "Carol of the Bells".',
      image: img.stars,
    },
    {
      slug: 'ukraine-vertep',
      title: 'Vertep nativity plays',
      localName: 'Вертеп (Vertep)',
      kind: 'FOLKLORE',
      prevalence: 'NATIONAL',
      summary: 'A travelling folk drama tells the Christmas story with angels, shepherds, King Herod, a goat and a cheeky devil.',
      description:
        'The vertep began centuries ago as a puppet theatre: a two-storey wooden box in which puppets acted out the Nativity on the upper level and the story of King Herod, along with comic folk scenes, on the lower one. Over time the puppets were often replaced by live actors, and today vertep groups in costume go from home to home, perform in churches and squares, and compete at festivals.\n\nThe cast mixes the sacred and the humorous: angels, shepherds and the Magi appear alongside Herod, Death, a devil, a Cossack and the goat (koza), whose dance is linked to wishes for a fertile year. Performances usually end with carols and good wishes for the hosts.',
      image: img.vertep,
    },
    {
      slug: 'ukraine-christmas-on-25-december',
      title: 'Christmas on 25 December',
      kind: 'CELEBRATION',
      prevalence: 'MODERN',
      summary: 'Since 2023 most Ukrainians celebrate Christmas on 25 December, while some still keep the older date of 7 January.',
      description:
        'For most of the twentieth century Christmas in Ukraine was celebrated on 7 January, following the Julian calendar used by Orthodox and Greek Catholic churches. In 2023 the Orthodox Church of Ukraine and the Ukrainian Greek Catholic Church switched their fixed feasts to the Revised Julian calendar, and parliament moved the official public holiday to 25 December. For many people the change is also a way of distancing Ukrainian traditions from the Russian Orthodox Church.\n\nNot everyone celebrates on the same day. Some parishes and believers keep the Julian date, and older relatives may feel most at home with 7 January, so some families mark both evenings. The customs themselves — the first star, the twelve dishes, carols and vertep — remain the same whichever date a family chooses.',
    },
  ],
  dishes: [
    {
      slug: 'kutia',
      name: 'Kutia',
      localName: 'Кутя',
      course: 'DESSERT',
      description: 'Boiled wheat berries mixed with poppy seeds, honey, walnuts and dried fruit — the first and most sacred dish of Holy Supper.',
      story:
        'Kutia is one of the oldest dishes in Ukrainian cuisine, and its ingredients are symbolic: wheat stands for life and renewal, poppy seeds for abundance and honey for a sweet year to come. On Christmas Eve it is the first dish tasted after the prayer, and in some regions a spoonful used to be thrown up to the ceiling — the more grains that stuck, the better the harvest would be. Kutia is also eaten on the eve of Theophany and at memorial meals for the dead.',
      image: img.kutia,
      featured: true,
      recipe: {
        servings: 8,
        prepMinutes: 30,
        cookMinutes: 90,
        difficulty: 'MEDIUM',
        ingredients: [
          { quantity: '250 g (1¼ cups)', item: 'whole wheat berries, soaked overnight in cold water' },
          { quantity: '150 g (1 cup)', item: 'blue poppy seeds' },
          { quantity: '100–150 g (⅓–½ cup)', item: 'runny honey, to taste' },
          { quantity: '80 g (¾ cup)', item: 'walnuts, toasted and chopped' },
          { quantity: '60 g (½ cup)', item: 'raisins' },
          { quantity: '40 g', item: 'dried apricots or prunes, chopped (optional)' },
          { quantity: '1 pinch', item: 'salt' },
          { quantity: '150–200 ml', item: 'uzvar or warm boiled water, to loosen' },
        ],
        steps: [
          'Drain the soaked wheat, cover with fresh water by 3 cm, add a pinch of salt and simmer gently for 1–1½ hours until the grains are tender and some have burst. Drain and cool.',
          'Meanwhile pour boiling water over the poppy seeds, cover and leave for 30 minutes. Drain well.',
          'Grind the poppy seeds in a mortar or in a food processor (or pass twice through a fine mincer) until they release a milky liquid and turn pale grey.',
          'Soak the raisins in hot water for 10 minutes, then drain.',
          'Dissolve the honey in a little warm uzvar or water and stir it into the ground poppy seeds.',
          'Combine the wheat with the poppy-seed mixture, walnuts, raisins and dried fruit. Add more uzvar or water until the kutia is moist but not soupy.',
          'Taste and add more honey if you like, then chill for at least an hour so the flavours blend. Serve cold or at room temperature as the first dish of Holy Supper.',
        ],
        tips: 'Pearl barley or rice can replace wheat if whole wheat berries are hard to find. Kutia keeps for 2–3 days in the fridge; loosen with a spoonful of uzvar before serving.',
      },
    },
    {
      slug: 'ukraine-varenyky-potato',
      name: 'Varenyky with potato and fried onion',
      localName: 'Вареники з картоплею',
      course: 'MAIN',
      description: 'Soft boiled dumplings filled with mashed potato, served with plenty of golden fried onion — a Lenten favourite on the Christmas Eve table.',
      story:
        'Varenyky are among the best-loved dishes in Ukraine, and on Holy Evening they are always made without dairy or meat: potato, cabbage, mushroom or prune fillings are common, and the dough is made with water and oil instead of eggs and milk. Making them is a family job — one person rolls, others fill and pinch — and in some homes a coin or a bean is hidden in one dumpling to bring luck to whoever finds it.',
      image: img.varenyky,
      recipe: {
        servings: 6,
        prepMinutes: 60,
        cookMinutes: 30,
        difficulty: 'MEDIUM',
        ingredients: [
          { quantity: '400 g (3¼ cups)', item: 'plain flour, plus extra for rolling' },
          { quantity: '200 ml (¾ cup + 1 tbsp)', item: 'warm water' },
          { quantity: '2 tbsp', item: 'sunflower oil (for the dough)' },
          { quantity: '1 tsp', item: 'salt (for the dough)' },
          { quantity: '700 g (1½ lb)', item: 'floury potatoes, peeled and cut into chunks' },
          { quantity: '3 medium', item: 'onions, finely chopped' },
          { quantity: '5 tbsp', item: 'sunflower oil (for frying)' },
          { quantity: 'to taste', item: 'salt and black pepper' },
        ],
        steps: [
          'Mix the flour and salt in a bowl, add the warm water and 2 tbsp oil and knead for 8–10 minutes into a smooth, soft dough. Cover and rest for 30 minutes.',
          'Boil the potatoes in salted water until tender, drain and mash until smooth.',
          'Fry the onions in the oil over medium heat for 15 minutes until deep golden. Stir a third of the onion into the mash and season well; keep the rest for serving.',
          'Roll the dough out thinly (about 2 mm) on a floured surface and cut out 7 cm circles with a glass.',
          'Put a heaped teaspoon of filling on each circle, fold into a half-moon and pinch the edges firmly to seal.',
          'Cook the varenyky in batches in a large pot of gently boiling salted water. Once they float, cook for another 2–3 minutes.',
          'Lift out with a slotted spoon and toss with the remaining fried onion and its oil. Serve hot.',
        ],
        tips: 'Uncooked varenyky freeze well: freeze them on a floured tray, then bag them and cook from frozen, adding 2 minutes. For the rest of the year, serve them with sour cream.',
      },
    },
    {
      slug: 'uzvar',
      name: 'Uzvar',
      localName: 'Узвар',
      course: 'DRINK',
      description: 'A smoky, gently sweet drink made by simmering dried apples, pears and prunes — the traditional drink of Holy Supper.',
      story:
        'Uzvar (from a word meaning "to boil down") is usually the last of the twelve dishes. It is made from fruit dried in summer and autumn, often over a stove or in the sun, which gives it a deep, slightly smoky flavour. Kutia and uzvar are paired so closely in Ukrainian tradition that the eve of Christmas was sometimes simply called "kutia", and a glass of uzvar is often added to kutia to loosen it.',
      image: img.uzvar,
      recipe: {
        servings: 10,
        prepMinutes: 10,
        cookMinutes: 30,
        difficulty: 'EASY',
        ingredients: [
          { quantity: '150 g (5 oz)', item: 'dried apples' },
          { quantity: '100 g (3½ oz)', item: 'dried pears' },
          { quantity: '100 g (3½ oz)', item: 'prunes (preferably smoked)' },
          { quantity: '50 g (⅓ cup)', item: 'raisins' },
          { quantity: '3 litres (3 qt)', item: 'water' },
          { quantity: '3–4 tbsp', item: 'honey, to taste' },
          { quantity: 'optional', item: 'a few dried rosehips or cherries' },
        ],
        steps: [
          'Rinse the dried fruit well in several changes of warm water.',
          'Put the apples and pears in a large pot with the water, bring to the boil and simmer gently for 15 minutes.',
          'Add the prunes, raisins and rosehips and simmer for another 10–15 minutes.',
          'Take off the heat, cover and leave to infuse for at least 3 hours, ideally overnight.',
          'When the uzvar has cooled to warm, stir in honey to taste (honey is added off the heat to keep its flavour). Serve warm or cold, with or without the fruit.',
        ],
        tips: 'Sweeten with honey rather than sugar for the traditional taste, and use smoked prunes if you can find them — they give uzvar its characteristic smoky note.',
      },
    },
    {
      slug: 'pampushky',
      name: 'Pampushky with poppy-seed or jam filling',
      localName: 'Пампушки',
      course: 'BAKED',
      description: 'Small fried yeast buns, often filled with poppy seeds, jam or cherries and dusted with sugar.',
      story:
        'Sweet pampushky are one of the treats that can appear among the twelve dishes, especially in western Ukraine, where they are often fried in oil so that they stay Lenten. They are made a day ahead along with the rest of the feast and are shared with carollers who come to the door. The same name is also used for the savoury garlic buns served with borshch during the rest of the year.',
      image: img.pampushky,
    },
  ],
  greetings: [
    {
      language: 'Ukrainian',
      phrase: 'Христос народився! — Славімо Його!',
      transliteration: 'Khrystos narodyvsia! — Slavimo Yoho!',
      translation: 'Christ is born! — Let us glorify Him! (the traditional greeting and reply)',
    },
    {
      language: 'Ukrainian',
      phrase: 'З Різдвом Христовим!',
      transliteration: 'Z Rizdvom Khrystovym!',
      translation: 'Merry Christmas! (literally: with the Nativity of Christ)',
    },
    {
      language: 'Ukrainian',
      phrase: 'Веселих свят!',
      transliteration: 'Veselykh sviat!',
      translation: 'Happy holidays!',
    },
  ],
  facts: [
    'The tune of "Carol of the Bells" comes from "Shchedryk", a Ukrainian New Year song arranged by composer Mykola Leontovych; the English lyrics were written by Peter J. Wilhousky in the 1930s.',
    'In 2023 Ukraine moved its official Christmas public holiday from 7 January to 25 December.',
    'The name of the didukh, a decorated sheaf of grain, comes from the Ukrainian word for "grandfather", reflecting its link with the family\'s ancestors.',
    'Kutia is traditionally the first of the twelve dishes tasted on Holy Evening, and the same dish appears again on the eve of Theophany.',
  ],
  communityPosts: [
    {
      authorUsername: 'olena_lviv',
      authorDisplayName: 'Olena',
      authorBio: 'Teacher and mum of two in Lviv. I keep my grandmother\'s recipe notebook in the kitchen drawer.',
      city: 'Lviv',
      category: 'food',
      title: 'Grinding poppy seeds with Grandma\'s makitra',
      body:
        'In our family the kutia is always made in my grandmother\'s makitra — a big clay bowl — with a wooden pestle, the makohin. My daughter and son take turns grinding the poppy seeds until their arms ache and the seeds turn white and milky. Grandma used to say you can hear when the poppy is ready: the sound changes from a crunch to a soft swish.\n\nWe have never managed twelve "perfect" dishes, and that is fine. Some years there are eleven, some years fourteen, because my husband insists that his mum\'s mushroom gravy counts. What matters for us is that everyone is at the table when the first star appears, and that the kids are the ones who spot it.\n\nThis year we lit an extra candle for my cousin, who is away serving. We set out a spoon for him next to the kutia, as Grandma did for those who could not be home.',
      images: [img.kutia],
      comments: [
        {
          authorUsername: 'marta_ternopil',
          authorDisplayName: 'Marta',
          body: 'The sound of the makohin! My mum says exactly the same thing. Wishing your cousin a safe return home.',
        },
        {
          authorUsername: 'andriy_dnipro',
          authorDisplayName: 'Andriy',
          body: 'We use a blender now, I confess — but my grandfather still checks the colour before he lets anyone add the honey.',
        },
      ],
    },
    {
      authorUsername: 'taras_poltava',
      authorDisplayName: 'Taras',
      authorBio: 'Engineer, amateur bandura player and the loudest voice in our street\'s carol group.',
      city: 'Poltava',
      category: 'tradition',
      title: 'Two Christmas Eves in one family',
      body:
        'Since 2023 our family celebrates Holy Supper on 24 December, like most of our friends. My parents moved over straight away and said it felt right. My grandmother Halyna, who is 86, prefers to keep 6 January, the date she has known her whole life — so we simply do both. On the 24th we cook at our flat; on the 6th we drive to her village and the whole thing happens again around her table.\n\nOn both evenings my children go carolling. Last year they made a star from cardboard, foil and a bicycle wheel hub so it could spin, and they practised "Nova radist stala" for weeks. The neighbours gave them sweets and a few hryvnias, which they put towards a fundraiser at school.\n\nI used to think having two dates would split us. In our family it has turned out the other way: two Christmas Eves, twice the kutia, and Grandma gets to tell the kids how carolling worked in her village when she was their age.',
      images: [img.stars],
      comments: [
        {
          authorUsername: 'iryna_kharkiv',
          authorDisplayName: 'Iryna',
          body: 'A spinning star with a bicycle hub — brilliant! Our neighbours also keep both dates for their parents.',
        },
      ],
    },
  ],
};

export default ukraine;
