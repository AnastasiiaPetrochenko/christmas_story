import type { SeedCountryProfile } from '../types.js';

const sweden: SeedCountryProfile = {
  iso2: 'SE',
  slug: 'sweden',
  tagline: 'Candlelit Lucia mornings, saffron buns and a groaning julbord',
  summary:
    "In Sweden, Christmas (jul) is a festival of light in the darkest time of the year. From the first Sunday of Advent, windows glow with star-shaped paper lanterns and electric candle arches, and towns open Christmas markets selling straw ornaments, smoked sausage and hot glögg.\n\nThe season builds through the luminous Lucia celebrations on 13 December to Christmas Eve, julafton, which is the main day of celebration. Families gather for the julbord buffet, watch Donald Duck at three o'clock and wait for the tomte to knock on the door with a sack of presents. The festivities linger until Saint Knut's Day on 13 January, when the tree is traditionally danced out of the house.",
  celebrationDates: '13 December (Lucia), 24 December (Christmas Eve)',
  celebrationOverview:
    "Advent Sundays are marked by lighting candles one by one, and on 13 December schools, churches and workplaces hold Lucia processions before dawn. Christmas Eve (24 December) is the high point: many families eat a julbord buffet of ham, herring, meatballs and Jansson's temptation in the early afternoon, gather in front of the television at 15:00 for Donald Duck, and exchange presents in the evening, often delivered by a family member dressed as the jultomte. Christmas Day (juldagen) was traditionally the day for julotta, an early-morning church service, and is today a quiet day of rest.\n\nBoxing Day (annandag jul) is a public holiday too, and the season officially ends on 13 January, tjugondag Knut, when the last sweets are eaten from the tree before it is carried out.",
  decorationsOverview:
    "Swedish homes are decorated with light and natural materials: an adventsljusstake (electric candle arch) and a paper adventsstjärna (Advent star) in almost every window, red tulips and amaryllis, straw ornaments and a julbock (Yule goat) under the tree. Christmas trees are usually brought in only a few days before Christmas Eve and trimmed with straw stars, red apples, small Swedish flags and garlands of lights. Town squares host Christmas markets, such as the one in Stockholm's Gamla stan, which has been held at Stortorget for well over a century.",
  cover: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Julmarknad_p%C3%A5_Stortorget%2C_Gamla_stan%2C_Stockholm%2C_2017k.jpg/1280px-Julmarknad_p%C3%A5_Stortorget%2C_Gamla_stan%2C_Stockholm%2C_2017k.jpg',
    credit: 'Photo: Bysmon / Wikimedia Commons, CC BY-SA 4.0',
    alt: 'Wooden Christmas market stalls on Stortorget in Stockholm\'s old town',
  },
  traditions: [
    {
      slug: 'sweden-lucia',
      title: 'Lucia',
      localName: 'Luciadagen',
      kind: 'CELEBRATION',
      prevalence: 'NATIONAL',
      summary: 'On 13 December processions of singers in white gowns, led by Lucia with a crown of candles, bring light to the winter darkness.',
      description:
        "Before dawn on 13 December, a procession enters a darkened room: Lucia, wearing a white gown with a red sash and a crown of candles, followed by attendants (tärnor) holding candles, star boys (stjärngossar) in tall pointed hats, and often little tomtar and gingerbread children. They sing the Neapolitan-born song \"Sankta Lucia\" and other Advent songs, and serve saffron buns, gingerbread biscuits and coffee or glögg.\n\nThe day honours Saint Lucy of Syracuse, but it also echoes older beliefs about the long, dangerous night around the old winter solstice. Lucia processions take place in homes, schools, nursing homes, churches and workplaces across the country, and are broadcast on national television.",
      image: {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Lucia_p%C3%A5_Naturhistoriska_riksmuseet.jpg/1280px-Lucia_p%C3%A5_Naturhistoriska_riksmuseet.jpg',
        credit: 'Photo: IngimarE / Wikimedia Commons, CC BY-SA 4.0',
        alt: 'A Lucia procession in white gowns with candles, led by Lucia wearing a crown of candles',
      },
    },
    {
      slug: 'swedish-tomte',
      title: 'The Tomte',
      localName: 'Jultomten',
      kind: 'FOLKLORE',
      prevalence: 'NATIONAL',
      summary: 'A small, bearded farm guardian from folklore who became Sweden\'s Christmas gift-bringer.',
      description:
        "In Scandinavian folklore the tomte (or nisse) was a small, grey-bearded spirit who looked after a farm and its animals – as long as he was treated with respect. On Christmas Eve he was given a bowl of rice porridge with a knob of butter, and many families still leave one out today. Forget it, and the tomte might play tricks on the household all year.\n\nDuring the nineteenth century, artists such as Jenny Nyström helped transform this figure into the friendly jultomte with a red cap who brings presents. On Christmas Eve he typically knocks at the door in person (often while a parent or uncle has popped out \"to buy a newspaper\") and asks: \"Finns det några snälla barn här?\" – \"Are there any good children here?\"",
      image: {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Julemotiv_tegnet_av_Jenny_Nystr%C3%B8m_%2824207693358%29.jpg/1280px-Julemotiv_tegnet_av_Jenny_Nystr%C3%B8m_%2824207693358%29.jpg',
        credit: 'Illustration: Jenny Nyström (restored by Adam Cuerden) / Wikimedia Commons, Public domain',
        alt: 'A Jenny Nyström Christmas card showing red-capped tomtar wrapping parcels by lantern light',
      },
    },
    {
      slug: 'swedish-straw-decorations-julbock',
      title: 'Straw Ornaments and the Julbock',
      localName: 'Halmprydnader och julbock',
      kind: 'DECORATION',
      prevalence: 'NATIONAL',
      summary: 'Straw stars, hearts and goats tied with red thread are the classic decorations of a Swedish Christmas.',
      description:
        "Straw, left over from the grain harvest, has decorated Swedish homes at Christmas for centuries. Today it appears as delicate stars, angels and hearts tied with red thread hanging on the tree, and above all as the julbock, the Yule goat, which stands beneath the tree or by the door in sizes from a few centimetres to a metre tall.\n\nThe goat is far older than the tomte as a Christmas figure. In earlier times young people dressed up as a goat went from house to house at Christmas, and in some traditions it was the julbock, not the tomte, who delivered gifts. The straw goat is a gentle reminder of that rural past.",
      image: {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Julbockar_004.jpg/1280px-Julbockar_004.jpg',
        credit: 'Photo: Bernt Fransson / Wikimedia Commons, CC BY-SA 4.0',
        alt: 'Straw Yule goats tied with red ribbon on a Christmas table',
      },
    },
    {
      slug: 'gavle-goat',
      title: 'The Gävle Goat',
      localName: 'Gävlebocken',
      kind: 'CUSTOM',
      prevalence: 'REGIONAL',
      summary: 'A giant straw Yule goat raised in the city of Gävle every Advent – and famously the target of arsonists.',
      description:
        "Since 1966 the city of Gävle, north of Stockholm, has erected a giant straw julbock in its Castle Square at the start of Advent. Standing around 13 metres tall, it is a beloved local landmark, followed on webcams by fans around the world.\n\nThe goat is also notorious: over the years it has been burned, knocked down or otherwise destroyed many times, despite guards, fences and fire-retardant treatments. Whether the goat survives until the new year has become a running national joke and a small news story every December.",
      image: {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/G%C3%A4vle_goat_on_December_21%2C_2009.jpg/1280px-G%C3%A4vle_goat_on_December_21%2C_2009.jpg',
        credit: 'Photo: Seppo Laine / Wikimedia Commons, CC BY 2.0',
        alt: 'The giant straw Gävle goat covered in snow and lit up at night',
      },
    },
    {
      slug: 'kalle-anka-christmas-eve',
      title: 'Donald Duck at Three O\'Clock',
      localName: 'Kalle Anka och hans vänner önskar God Jul',
      kind: 'CUSTOM',
      prevalence: 'MODERN',
      summary: 'Every Christmas Eve at 15:00, much of the country sits down to watch the same Disney cartoon special on television.',
      description:
        "Since 1959, Swedish public television (SVT) has shown the Disney special \"From All of Us to All of You\", known in Sweden as Kalle Anka och hans vänner önskar God Jul (\"Donald Duck and his friends wish you a Merry Christmas\"), on Christmas Eve. Broadcast at 15:00, it has become one of the most firmly fixed rituals of the day, with families planning the julbord around it.\n\nThe programme has changed remarkably little over the decades: Ferdinand the Bull, Chip 'n' Dale, Mickey and Donald, and Jiminy Cricket singing \"When You Wish Upon a Star\". Its unchanging familiarity is exactly the point – for many Swedes it simply would not be Christmas without it.",
    },
  ],
  dishes: [
    {
      slug: 'lussekatter',
      name: 'Saffron Buns',
      localName: 'Lussekatter',
      course: 'BAKED',
      description: 'Soft, golden yeast buns flavoured with saffron, shaped into curled S-shapes and studded with raisins.',
      story:
        "Lussekatter, \"Lucia cats\", are baked across Sweden in the run-up to 13 December and served at Lucia processions with coffee or glögg. Saffron has been used in Swedish baking for centuries as a festive luxury, and its golden colour suits a celebration of light. The classic S-shape with curled ends, each holding a raisin, is called a julgalt (Yule boar), though bakers also make crosses, wreaths and more elaborate shapes.",
      image: {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Lussekatter_1_%28316623726%29.jpg/1280px-Lussekatter_1_%28316623726%29.jpg',
        credit: 'Photo: erik forsberg from Helsingborg, Sweden / Wikimedia Commons, CC BY 2.0',
        alt: 'Golden saffron buns shaped into S-curls with raisins',
      },
      featured: true,
      recipe: {
        servings: 30,
        prepMinutes: 120,
        cookMinutes: 10,
        difficulty: 'MEDIUM',
        ingredients: [
          { quantity: '0.5 g (1 sachet)', item: 'saffron threads' },
          { quantity: '150 g (2/3 cup)', item: 'caster sugar, plus 1 tsp for grinding the saffron' },
          { quantity: '175 g (3/4 cup)', item: 'unsalted butter' },
          { quantity: '500 ml (2 cups)', item: 'whole milk' },
          { quantity: '50 g fresh or 14 g instant dried', item: 'yeast' },
          { quantity: '1/2 tsp', item: 'salt' },
          { quantity: 'about 900 g (7 cups)', item: 'plain wheat flour' },
          { quantity: '60', item: 'raisins' },
          { quantity: '1', item: 'egg, beaten, for glazing' },
        ],
        steps: [
          'Grind the saffron with 1 tsp sugar in a mortar until fine.',
          'Melt the butter in a pan, add the milk and warm to about 37 °C (body temperature).',
          'If using fresh yeast, crumble it into a large bowl and stir in a little of the warm milk until dissolved; if using dried, mix it with the flour instead. Add the rest of the milk mixture, the saffron, sugar and salt.',
          'Work in the flour a little at a time and knead for about 10 minutes, until the dough is smooth, shiny and slightly sticky. Cover and leave to rise for 30–45 minutes.',
          'Turn the dough onto a lightly floured surface, divide into about 30 pieces and roll each into a rope about 20 cm long. Curl the ends in opposite directions to form an S and press a raisin into the centre of each curl.',
          'Place on lined baking trays, cover and leave to rise for another 30 minutes. Heat the oven to 225 °C (205 °C fan / 435 °F).',
          'Brush the buns with beaten egg and bake one tray at a time for 7–9 minutes until golden. Cool under a clean tea towel to keep them soft.',
        ],
        tips: 'Soak the raisins in warm water for 10 minutes and pat dry before using, so they do not burn in the hot oven. The buns freeze very well.',
      },
    },
    {
      slug: 'swedish-glogg',
      name: 'Glögg',
      localName: 'Glögg',
      course: 'DRINK',
      description: 'Warm spiced red wine with cinnamon, cloves, cardamom and orange, served in small cups with raisins and blanched almonds.',
      story:
        "Glögg is the Swedish take on mulled wine, its name derived from glödga, \"to heat until glowing\". It is served throughout Advent, at Lucia, at Christmas markets and at glöggmingel, informal December gatherings with friends and neighbours. Each small cup is traditionally poured over a few raisins and blanched almonds, eaten with a teaspoon at the end, and accompanied by thin, crisp pepparkakor (gingerbread biscuits). Alcohol-free versions made from blackcurrant or grape juice are just as popular.",
      image: {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Gl%C3%B6gg_kastrull.JPG/1280px-Gl%C3%B6gg_kastrull.JPG',
        credit: 'Photo: Mr.choppers / Wikimedia Commons, CC BY-SA 3.0',
        alt: 'A pot of homemade glögg with cinnamon, orange peel and spices',
      },
      recipe: {
        servings: 8,
        prepMinutes: 10,
        cookMinutes: 75,
        difficulty: 'EASY',
        ingredients: [
          { quantity: '750 ml (1 bottle)', item: 'full-bodied red wine' },
          { quantity: '100 ml (scant 1/2 cup)', item: 'port or brandy (optional)' },
          { quantity: '100 g (1/2 cup)', item: 'sugar' },
          { quantity: '1', item: 'cinnamon stick' },
          { quantity: '10', item: 'whole cloves' },
          { quantity: '6', item: 'cardamom pods, lightly crushed' },
          { quantity: '2 slices', item: 'fresh ginger' },
          { quantity: '1 strip', item: 'dried bitter orange peel or fresh orange zest' },
          { quantity: '50 g', item: 'raisins, to serve' },
          { quantity: '50 g', item: 'blanched almonds, to serve' },
        ],
        steps: [
          'Put the wine, port or brandy, sugar and all the spices into a pan.',
          'Warm gently over low heat, stirring until the sugar has dissolved. Do not let it boil, or the alcohol will evaporate and the spices will turn bitter.',
          'Remove from the heat, cover and leave to infuse for at least 1 hour (or overnight in the fridge for a stronger flavour).',
          'Strain out the spices and reheat gently until steaming.',
          'Place a few raisins and almonds in small cups or glasses, pour over the hot glögg and serve with gingerbread biscuits.',
        ],
        tips: 'For an alcohol-free glögg, replace the wine and port with 850 ml blackcurrant or red grape juice and reduce the sugar to taste.',
      },
    },
    {
      slug: 'janssons-frestelse',
      name: 'Jansson\'s Temptation',
      localName: 'Janssons frestelse',
      course: 'SIDE',
      description: 'A creamy gratin of potato matchsticks, sweet onions and Swedish spiced sprats, baked until golden.',
      story:
        "Jansson's temptation is a fixture of the julbord, the Christmas Eve buffet, and also appears on Easter and Midsummer tables. The origin of the name is debated – one popular story links it to a nineteenth-century opera singer, Pelle Janzon, but this is uncertain. Its key ingredient is Swedish \"ansjovis\": sprats cured in a sweet, spiced brine, quite different from salty Mediterranean anchovies, which give the creamy gratin its gentle, savoury sweetness.",
      image: {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Janssons_frestelse.jpg/1280px-Janssons_frestelse.jpg',
        credit: 'Photo: Andejons / Wikimedia Commons, CC BY-SA 3.0',
        alt: 'A dish of golden Jansson\'s temptation potato gratin',
      },
      recipe: {
        servings: 6,
        prepMinutes: 25,
        cookMinutes: 55,
        difficulty: 'EASY',
        ingredients: [
          { quantity: '1 kg (2¼ lb)', item: 'firm potatoes, peeled and cut into thin matchsticks' },
          { quantity: '2 large', item: 'yellow onions, thinly sliced' },
          { quantity: '2 tins (125 g each)', item: 'Swedish ansjovis (spiced sprat fillets), with their brine' },
          { quantity: '300 ml (1¼ cups)', item: 'double (heavy) cream' },
          { quantity: '100 ml (scant 1/2 cup)', item: 'whole milk' },
          { quantity: '2 tbsp', item: 'butter' },
          { quantity: '2 tbsp', item: 'dried breadcrumbs' },
          { quantity: '', item: 'white pepper, to taste' },
        ],
        steps: [
          'Heat the oven to 200 °C (180 °C fan / 400 °F). Butter an ovenproof dish of about 2 litres.',
          'Fry the onions gently in 1 tbsp butter for about 10 minutes until soft and golden but not browned.',
          'Layer half the potatoes in the dish, then the onions and sprat fillets, then the rest of the potatoes. Season with white pepper – no extra salt is usually needed.',
          'Mix the cream and milk with 2–3 tbsp of the brine from the tins and pour over the potatoes.',
          'Scatter with breadcrumbs, dot with the remaining butter and bake for 45–55 minutes, until the potatoes are tender and the top is golden.',
        ],
        tips: 'Look for Swedish-style "ansjovis" in Scandinavian shops or online; Mediterranean salted anchovies are far saltier and will change the flavour.',
      },
    },
    {
      slug: 'swedish-christmas-ham',
      name: 'Christmas Ham',
      localName: 'Julskinka',
      course: 'MAIN',
      description: 'A boiled or oven-baked cured ham, glazed with mustard, egg and breadcrumbs – the centrepiece of the julbord.',
      story:
        "The julskinka sits at the heart of the julbord, surrounded by pickled herring, meatballs, prince sausages, red cabbage and Jansson's temptation. Pork has long been the festive meat in Sweden, and the ham is traditionally brushed with a mixture of mustard and egg, sprinkled with breadcrumbs and briefly browned in the oven. The broth left from boiling the ham is not wasted: on Christmas Eve families take part in dopp i grytan, dipping slices of bread into it.",
      image: {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Christmas_ham.jpg/1280px-Christmas_ham.jpg',
        credit: 'Photo: Santeri Viinamäki / Wikimedia Commons, CC BY-SA 4.0',
        alt: 'A breadcrumb-glazed Christmas ham, partly carved, on a festive table',
      },
    },
  ],
  greetings: [
    { language: 'Swedish', phrase: 'God jul och gott nytt år!', translation: 'Merry Christmas and a happy New Year!' },
    { language: 'Finnish', phrase: 'Hyvää joulua!', translation: 'Merry Christmas!' },
  ],
  facts: [
    'The Disney special known in Sweden as "Kalle Anka och hans vänner önskar God Jul" has been shown on Swedish television on Christmas Eve since 1959.',
    'The giant straw Gävle goat was first built in 1966 and has been burned or destroyed many times since.',
    'In Sweden the main Christmas celebration, including presents and the julbord, takes place on Christmas Eve, 24 December.',
    'The Christmas season traditionally ends on 13 January, tjugondag Knut, twenty days after Christmas.',
  ],
  communityPosts: [
    {
      authorUsername: 'astrid_uppsala',
      authorDisplayName: 'Astrid',
      authorBio: 'Librarian, mother of two, and very early riser every 13 December.',
      city: 'Uppsala',
      category: 'tradition',
      title: 'Lucia at six in the morning, in our kitchen',
      body:
        "In our house Lucia starts the night before, with a big bowl of saffron dough on the kitchen table and flour everywhere. My children shape the buns themselves, so we get some very creative lussekatter: snakes, snails and once something my son insisted was a reindeer.\n\nAt six the next morning they creep into our bedroom in white nightgowns that are getting too short, my daughter with a battery candle crown and my son as a star boy with a paper cone hat. They sing \"Sankta Lucia\" – usually only the first verse, then a lot of humming – and bring us a tray of buns and coffee. It is the one morning of the year I do not mind being woken in the dark.\n\nLater they do it all again properly at school with the whole class, but the kitchen version is the one I will remember.",
      images: [
        {
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Lussekatter_med_parlsocker.JPG/1280px-Lussekatter_med_parlsocker.JPG',
          credit: 'Photo: Moberg / Wikimedia Commons, CC BY-SA 3.0',
          alt: 'Homemade saffron buns topped with pearl sugar',
        },
      ],
      comments: [
        {
          authorUsername: 'linnea_malmo',
          authorDisplayName: 'Linnéa',
          body: 'The humming after verse one is universal! Our Lucia morning is exactly the same, just with more glitter.',
        },
        {
          authorUsername: 'oskar_umea',
          authorDisplayName: 'Oskar',
          body: 'A reindeer lussekatt sounds like a masterpiece. Long live creative bakers.',
        },
      ],
    },
    {
      authorUsername: 'erik_gavle',
      authorDisplayName: 'Erik',
      authorBio: 'Engineer, grandfather and lifelong Gävle resident who checks on the goat every morning.',
      city: 'Gävle',
      category: 'family-celebration',
      title: 'Julafton by the clock',
      body:
        "Our Christmas Eve runs like a train timetable. In the morning my wife and I take the grandchildren into town to see the goat – it is a matter of local pride to check that it is still standing. Lunch is rice porridge, and whoever finds the hidden almond is supposed to marry within the year, which causes great embarrassment for the teenagers.\n\nAt three o'clock everything stops for Kalle Anka. Nobody speaks, everybody knows the lines, and my son-in-law, who is from Finland, still finds it hilarious that a whole country does this. Then comes the julbord: ham, herring in three kinds, meatballs, Jansson's and red cabbage, with a dip in the ham broth for good luck.\n\nAround six, I usually \"go out to buy a newspaper\", and a few minutes later the tomte knocks at the door. The little ones have not worked it out yet. Please nobody tell them.",
      images: [
        {
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/Gavle_goat_2019.jpg/1280px-Gavle_goat_2019.jpg',
          credit: 'Photo: Sinikka Halme / Wikimedia Commons, CC BY-SA 4.0',
          alt: 'The Gävle straw goat with its illuminated horns at dusk',
        },
      ],
      comments: [
        {
          authorUsername: 'maja_goteborg',
          authorDisplayName: 'Maja',
          body: 'My father also always had to buy a newspaper on Christmas Eve. I was twelve before I realised no shop was open!',
        },
      ],
    },
  ],
};

export default sweden;
