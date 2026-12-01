import type { SeedCountryProfile } from '../types.js';

const ethiopia: SeedCountryProfile = {
  iso2: 'ET',
  slug: 'ethiopia',
  tagline: 'Candlelit vigils in white, a 43-day fast and a feast on the 7th of January',
  summary:
    'In Ethiopia, Christmas is called Genna (ገና) or Lidet (ልደት, "birth"), and it is celebrated on 7 January according to the ancient Ethiopian calendar. For followers of the Ethiopian Orthodox Tewahedo Church, one of the oldest Christian churches in the world, it is a deeply spiritual feast: it follows weeks of fasting, is welcomed with an all-night church service, and is celebrated with family, food and, in some places, a lively traditional game.\n\n' +
    'Ethiopia is a country of great diversity, home to dozens of peoples and languages and to large Muslim, Protestant and Catholic communities as well as Orthodox Christians. Genna is a national public holiday, and in cities neighbours of different faiths often share in the festive atmosphere. Christmas is one part of a winter season of feasts that culminates twelve days later in Timkat, the celebration of Epiphany.',
  celebrationDates: '6–7 January (Tahsas 29 in the Ethiopian calendar)',
  celebrationOverview:
    'Genna falls on Tahsas 29 in the Ethiopian calendar, which corresponds to 7 January in the Gregorian calendar (the church observes it on Tahsas 28 in years when the Ethiopian leap-year cycle shifts the dates, so that it remains on 7 January). It is preceded by Tsome Nebiyat, the 43-day Fast of the Prophets, during which observant Orthodox Christians eat no meat, dairy or eggs.\n\n' +
    'On the eve of Genna, worshippers wrapped in white netela or gabi shawls go to church for a vigil that lasts through the night, with chanting, prayers and the liturgy ending in the early hours of the morning. Families then return home to break the fast together, often with doro wat, injera and festive bread, followed by visits to relatives and neighbours and a traditional coffee ceremony. Gift-giving plays a smaller role than in many countries; the emphasis is on worship, family and hospitality. Twelve days later, on 19 January (20 January in leap years), the season reaches its climax with Timkat, the Ethiopian Epiphany, when priests carry the tabots (sacred replicas of the Ark of the Covenant) in colourful processions to rivers and pools, where the water is blessed at dawn in memory of Christ\'s baptism.',
  decorationsOverview:
    'Genna is not traditionally a festival of elaborate decorations. Churches are the focus: they are crowded with worshippers in white, lit by candles and hung with colourful embroidered fabrics and processional umbrellas. Homes are cleaned and the floor of the house may be strewn with fresh grass for the holiday and coffee ceremony. In Addis Ababa and other cities, Christmas trees, lights and Western-style decorations have become popular in hotels, shops and some homes in recent decades.',
  cover: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Christmas_Vigil_Lalibela.jpg/1280px-Christmas_Vigil_Lalibela.jpg',
    credit: 'Photo: Tanjagari / Wikimedia Commons, CC BY-SA 4.0',
    alt: 'Hundreds of pilgrims in white holding candles during the Christmas vigil in Lalibela at night',
  },
  traditions: [
    {
      slug: 'tsome-nebiyat',
      title: 'Tsome Nebiyat: the Fast of the Prophets',
      localName: 'ጾመ ነቢያት (Tsome Nebiyat)',
      kind: 'CUSTOM',
      prevalence: 'NATIONAL',
      summary:
        'A 43-day Advent fast, during which Orthodox Christians abstain from all animal products before Genna.',
      description:
        'Tsome Nebiyat, the "Fast of the Prophets", is the Ethiopian Orthodox Advent. It begins in late November and lasts 43 days, ending on the eve of Genna. During the fast, observant believers eat no meat, dairy products or eggs; the most devout also delay their first meal of the day.\n\n' +
        'Fasting is a central part of Ethiopian Orthodox life, and Ethiopian cooks have developed a rich vegan cuisine for these periods, including shiro (a spiced chickpea stew), misir wat (spicy red lentils) and gomen (braised greens), all eaten with injera. The fast makes the Christmas meal, with its first meat and butter in weeks, all the more joyful.',
    },
    {
      slug: 'genna-vigil-netela',
      title: 'The All-Night Genna Vigil',
      localName: 'የገና ዋዜማ (Ye-Genna wazema)',
      kind: 'CELEBRATION',
      prevalence: 'NATIONAL',
      summary:
        'Dressed in white, worshippers spend Christmas Eve night in church, with chanting and liturgy lasting until dawn.',
      description:
        'On the evening of 6 January, churches across the country fill with worshippers. Most wear white: women wrap themselves in the netela, a fine cotton shawl with a coloured woven border (tibeb), and men wear a gabi or shamma. Many hold candles, and those who cannot fit inside stand in the churchyard, following the service through the night.\n\n' +
        'Priests and deacons in richly embroidered vestments lead the liturgy in Ge\'ez, the ancient liturgical language, accompanied by the sacred chant (zema) traditionally attributed to the sixth-century Saint Yared, the beat of kebero drums and the shimmer of sistra. The service culminates in the early hours of 7 January, and the faithful then return home to break their fast.',
      image: {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Pilgrims_Gather_-_Lalibela_-_Ethiopia_%288734161071%29.jpg/1280px-Pilgrims_Gather_-_Lalibela_-_Ethiopia_%288734161071%29.jpg',
        credit: 'Photo: Adam Jones from Kelowna, BC, Canada / Wikimedia Commons, CC BY-SA 2.0',
        alt: 'Worshippers wrapped in white shawls gather on the rocky ground outside the churches of Lalibela',
      },
    },
    {
      slug: 'lalibela-genna-pilgrimage',
      title: 'Genna Pilgrimage to Lalibela',
      localName: 'ላሊበላ',
      kind: 'CELEBRATION',
      prevalence: 'REGIONAL',
      summary:
        'Pilgrims from across Ethiopia travel to the rock-hewn churches of Lalibela to celebrate Christmas.',
      description:
        'Lalibela, in the northern highlands, is home to eleven medieval churches carved directly out of the volcanic rock, traditionally attributed to King Lalibela of the Zagwe dynasty in the late twelfth and early thirteenth centuries. The site, a UNESCO World Heritage Site since 1978, is one of the holiest places in Ethiopian Orthodox Christianity, and Genna is its greatest festival.\n\n' +
        'In the days before Christmas, pilgrims arrive from all over Ethiopia, many on foot, and camp on the hillsides. On Christmas Eve the trenches and courtyards around the churches fill with people in white holding candles, while clergy chant from the rock ledges above. The celebrations continue through the morning of Genna with processions and hymns.',
      image: {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Bete_Giyorgis_01.jpg/1280px-Bete_Giyorgis_01.jpg',
        credit: 'Photo: Bernard Gagnon / Wikimedia Commons, CC BY-SA 3.0',
        alt: 'The cross-shaped rock-hewn church of Bete Giyorgis in Lalibela, seen from above',
      },
    },
    {
      slug: 'genna-game',
      title: 'The Game of Genna',
      localName: 'የገና ጨዋታ (Ye-Genna chewata)',
      kind: 'FOLKLORE',
      prevalence: 'REGIONAL',
      summary:
        'A fast, hockey-like game played with curved sticks and a wooden ball, which shares its name with Christmas.',
      description:
        'Genna is also the name of a traditional team game, played mostly by young men and boys in the countryside around Christmas time. Players use long sticks with a curved end to drive a small wooden ball (ruur) towards the opposing side\'s goal, and matches between neighbouring villages can be noisy, energetic affairs.\n\n' +
        'According to popular legend, shepherds were playing this game when they heard the news of Christ\'s birth, so it has been played at Christmas ever since. The game is less common in cities today, but it remains part of the festive season in many rural communities and has been promoted as a traditional sport.',
    },
    {
      slug: 'et-ketema-holiday-coffee',
      title: 'Fresh Grass and the Holiday Coffee Ceremony',
      localName: 'ቄጠማ (Ketema) / ቡና (Buna)',
      kind: 'DECORATION',
      prevalence: 'NATIONAL',
      summary:
        'For Genna, homes are adorned with freshly cut grass and flowers, and guests are welcomed with a festive coffee ceremony.',
      description:
        'Instead of tinsel and baubles, the traditional Ethiopian way of dressing a home for a holiday is to scatter ketema, long fresh-cut grass, across the floor and around the coffee corner, sometimes with flowers or fragrant leaves. The green carpet brings the freshness of the countryside indoors and signals that a celebration is under way.\n\n' +
        'At the centre of this decoration sits the coffee ceremony (buna). The host roasts green coffee beans in a pan, passes them around so everyone can enjoy the aroma, grinds them and brews the coffee in a clay pot called a jebena, while frankincense smoulders nearby. Three rounds are served in small cups, often with popcorn or dabo, and on Genna the ceremony may be repeated many times as relatives and neighbours drop by.',
      image: {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Ethiopian_Coffee_Ceremony_011.jpg/1280px-Ethiopian_Coffee_Ceremony_011.jpg',
        credit: 'Photo: Steve Evans / Wikimedia Commons, CC BY 2.0',
        alt: 'A coffee ceremony set out on a floor strewn with fresh grass and red flowers, with beans roasting in a pan and small cups on a tray',
      },
    },
  ],
  dishes: [
    {
      slug: 'doro-wat',
      name: 'Doro Wat',
      localName: 'ዶሮ ወጥ',
      course: 'MAIN',
      description:
        'A deep red, slow-cooked chicken stew rich with onions, berbere spice and spiced butter, served with hard-boiled eggs.',
      story:
        'Doro wat is the festive dish of Ethiopia, and for many families it is the very first meal eaten after the long Advent fast. Preparing it is a labour of love: mountains of red onions are cooked slowly without oil until they melt into a thick base, before niter kibbeh (clarified spiced butter) and the fiery berbere spice blend are added. The chicken is traditionally cut into exactly twelve pieces, and whole hard-boiled eggs simmer in the sauce. It is served on injera and shared from a common platter.',
      image: {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Injera_and_doro_wat.jpg/1280px-Injera_and_doro_wat.jpg',
        credit: 'Photo: Edsel Little / Wikimedia Commons, CC BY-SA 2.0',
        alt: 'A piece of chicken and a hard-boiled egg in rich doro wat sauce on spongy injera',
      },
      featured: true,
      recipe: {
        servings: 6,
        prepMinutes: 45,
        cookMinutes: 120,
        difficulty: 'HARD',
        ingredients: [
          { quantity: '1.5 kg (3¼ lb)', item: 'whole chicken, skinned and cut into 12 pieces' },
          { quantity: '1', item: 'lemon, juiced, for washing the chicken' },
          { quantity: '1 kg (2¼ lb)', item: 'red onions, very finely chopped' },
          { quantity: '120 g (½ cup)', item: 'niter kibbeh (Ethiopian spiced butter), or ghee' },
          { quantity: '4–5 tbsp', item: 'berbere spice blend' },
          { quantity: '4', item: 'garlic cloves, finely chopped' },
          { quantity: '1 tbsp', item: 'grated fresh ginger' },
          { quantity: '500 ml (2 cups)', item: 'chicken stock or water' },
          { quantity: '½ tsp', item: 'ground korerima (Ethiopian cardamom) or green cardamom' },
          { quantity: '6', item: 'eggs, hard-boiled and peeled' },
          { quantity: 'to taste', item: 'salt' },
          { quantity: 'to serve', item: 'injera' },
        ],
        steps: [
          'Rinse the chicken pieces in cold water with the lemon juice and a pinch of salt, then let them soak for 15 minutes and drain.',
          'Put the onions in a heavy, dry pot over medium-low heat with no oil. Cook for 30–40 minutes, stirring often and adding a splash of water if they catch, until soft, deep brown and jammy.',
          'Stir in half of the niter kibbeh until melted, then add the berbere and cook for 5 minutes, stirring, adding a little water if needed to stop it scorching.',
          'Add the garlic, ginger and the rest of the butter and cook for another 5 minutes until the sauce is dark red and glossy.',
          'Add the chicken and stock, stir to coat, cover and simmer gently for 40–50 minutes, stirring occasionally, until the chicken is very tender and the sauce is thick.',
          'Score the boiled eggs lightly all over with a knife so they absorb the sauce, add them to the pot with the korerima and simmer for 10 more minutes. Season with salt.',
          'Serve hot on injera, with a piece of chicken and an egg for each person.',
        ],
        tips: 'Do not rush the onions; their slow cooking is what gives doro wat its velvety body. Berbere varies in heat, so start with less and add more to taste.',
      },
    },
    {
      slug: 'injera',
      name: 'Injera',
      localName: 'እንጀራ',
      course: 'SIDE',
      description:
        'A large, soft, spongy flatbread with a gentle sour tang, made from fermented teff flour.',
      story:
        'Injera is the foundation of nearly every Ethiopian meal. It is made from teff, a tiny grain native to the Ethiopian highlands, mixed with water and left to ferment for several days, then poured onto a wide clay griddle called a mitad. The bread is used as both plate and cutlery: stews are served on top and torn pieces of injera are used to scoop them up. At Genna, the whole family gathers around a shared platter of injera topped with doro wat and other dishes.',
      image: {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Injera_from_ivory_teff.jpg/1280px-Injera_from_ivory_teff.jpg',
        credit: 'Photo: Edsel Little / Wikimedia Commons, CC BY-SA 2.0',
        alt: 'Several rounds of spongy injera stacked on a woven basket',
      },
      recipe: {
        servings: 8,
        prepMinutes: 20,
        cookMinutes: 30,
        difficulty: 'MEDIUM',
        ingredients: [
          { quantity: '500 g (about 3⅓ cups)', item: 'teff flour (ivory or brown)' },
          { quantity: '750–900 ml (3–3¾ cups)', item: 'lukewarm water, unchlorinated if possible' },
          { quantity: '¼ tsp', item: 'dried yeast (optional, to help start the fermentation)' },
          { quantity: '½ tsp', item: 'salt' },
          { quantity: 'a little', item: 'oil, for wiping the pan' },
        ],
        steps: [
          'Mix the teff flour, yeast (if using) and 750 ml water into a smooth, thick batter in a large glass or ceramic bowl.',
          'Cover loosely with a cloth and leave at warm room temperature for 2–3 days. Bubbles will appear and a layer of liquid will form on top; the batter should smell pleasantly sour.',
          'Pour off most of the dark liquid on top. Stir in the salt and enough fresh water to make a batter about as thin as single cream. Leave for 30 minutes.',
          'Heat a large non-stick frying pan (or a mitad) over medium heat and wipe it with a thin film of oil.',
          'Pour a ladleful of batter in a spiral from the outside in, tilting to cover the pan thinly. Bubbles ("eyes") will form across the surface.',
          'When the surface is covered in holes and no longer looks wet, cover the pan with a lid for 30–60 seconds to steam the top. Do not flip.',
          'Slide the injera onto a clean cloth to cool. Repeat with the remaining batter, stacking the injera only once they have cooled.',
        ],
        tips: 'Teff ferments faster in a warm kitchen. If the first injera is too thick or does not form holes, thin the batter with a little more water.',
      },
    },
    {
      slug: 'ethiopian-holiday-dabo',
      name: 'Holiday Dabo',
      localName: 'ዳቦ (Dabo)',
      course: 'BAKED',
      description:
        'A large, round festive bread scented with spices, blessed and broken at the start of the holiday meal.',
      story:
        'Dabo simply means "bread" in Amharic, but on holidays families bake a special large loaf, often flavoured with spices such as korerima, black cumin (tikur azmud) or fenugreek. In the countryside the dough may be wrapped in leaves and baked slowly in a covered pan over embers, producing the huge defo dabo. At Genna the bread is blessed, often with a prayer, and the head of the household or an honoured guest cuts the first slices to share with everyone.',
      image: {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Mesob_and_Dabo.jpg/1280px-Mesob_and_Dabo.jpg',
        credit: 'Photo: Betselot Yergalem / Wikimedia Commons, CC BY-SA 4.0',
        alt: 'A round golden dabo loaf being cut inside a colourful woven mesob basket',
      },
      recipe: {
        servings: 10,
        prepMinutes: 30,
        cookMinutes: 45,
        difficulty: 'MEDIUM',
        ingredients: [
          { quantity: '600 g (4¾ cups)', item: 'strong white bread flour' },
          { quantity: '7 g (1 sachet)', item: 'fast-action dried yeast' },
          { quantity: '2 tbsp', item: 'sugar' },
          { quantity: '1½ tsp', item: 'salt' },
          { quantity: '1 tsp', item: 'ground korerima (Ethiopian cardamom) or green cardamom' },
          { quantity: '1 tsp', item: 'ground coriander' },
          { quantity: '½ tsp', item: 'black cumin (tikur azmud / nigella seeds), plus extra for the top' },
          { quantity: '60 ml (¼ cup)', item: 'vegetable oil or melted niter kibbeh' },
          { quantity: '330–360 ml (about 1½ cups)', item: 'lukewarm water' },
        ],
        steps: [
          'Mix the flour, yeast, sugar, salt and spices in a large bowl.',
          'Add the oil and most of the water and mix to a soft dough, adding the rest of the water if it seems dry.',
          'Knead for 10 minutes until smooth and elastic. Cover and leave in a warm place for about 1 hour, until doubled in size.',
          'Knock back the dough, shape it into a large round and place it in an oiled 25–28 cm (10–11 in) cake tin or on a lined baking tray. Press a cross or wheel pattern into the top with the back of a knife and sprinkle with black cumin.',
          'Cover and leave to rise again for 30–40 minutes. Meanwhile heat the oven to 190 °C (375 °F).',
          'Bake for 40–45 minutes until deep golden and the loaf sounds hollow when tapped underneath. Cover loosely with foil if it browns too quickly.',
          'Cool on a rack before cutting into wedges to share.',
        ],
      },
    },
  ],
  greetings: [
    {
      language: 'Amharic',
      phrase: 'መልካም ገና',
      transliteration: 'Melkam Genna',
      translation: 'Merry Christmas',
    },
    {
      language: 'Amharic',
      phrase: 'እንኳን አደረሳችሁ',
      transliteration: 'Enkwan aderesachihu',
      translation: 'Congratulations on reaching the holiday (a common festive greeting)',
    },
    {
      language: 'Tigrinya',
      phrase: 'ርሑስ በዓል ልደት',
      transliteration: 'Ruhus be\'al lidet',
      translation: 'Happy Feast of the Nativity',
    },
  ],
  facts: [
    'The Ethiopian calendar has thirteen months: twelve of thirty days and a short thirteenth month, Pagume, of five or six days.',
    'Christianity became the state religion of the Kingdom of Aksum, in what is now northern Ethiopia, in the fourth century under King Ezana.',
    'The rock-hewn churches of Lalibela were designated a UNESCO World Heritage Site in 1978.',
    'Timkat, which follows twelve days after Genna, was inscribed on UNESCO\'s Representative List of the Intangible Cultural Heritage of Humanity in 2019.',
  ],
  communityPosts: [
    {
      authorUsername: 'selam_addis',
      authorDisplayName: 'Selam',
      authorBio: 'Pharmacist in Addis Ababa. My grandmother taught me everything I know about wat.',
      city: 'Addis Ababa',
      category: 'family-celebration',
      title: 'Breaking the fast at my grandmother\'s house',
      body:
        'In our family my grandmother keeps the whole 43-day fast, and so do most of the adults. By the first week of January everyone is dreaming about her doro wat. On the 6th she starts cooking in the afternoon: the onions alone take hours, and the whole compound smells of berbere and kibbeh.\n\n' +
        'In the evening we put on our white netelas and walk together to our parish church. We stay most of the night, singing and praying, and the little ones fall asleep on our laps. Around three in the morning we walk home in the cold, and my grandmother blesses the dabo and cuts the first piece.\n\n' +
        'Then we finally eat, all of us around one big platter of injera, with the eggs from the wat shared out fairly so nobody complains. After a few hours of sleep, the coffee ceremony starts and the neighbours begin to arrive. Melkam Genna!',
      images: [
        {
          url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Injera_and_doro_wat_-_49337093131.jpg/1280px-Injera_and_doro_wat_-_49337093131.jpg',
          credit: 'Photo: Edsel Little / Wikimedia Commons, CC BY-SA 2.0',
          alt: 'Close-up of freshly made injera laid out on a woven basket',
        },
      ],
      comments: [
        {
          authorUsername: 'dawit_gondar',
          authorDisplayName: 'Dawit',
          body: 'Three in the morning doro wat is the best meal of the year. Enkwan aderesachihu to your whole family!',
        },
        {
          authorUsername: 'hana_mekelle',
          authorDisplayName: 'Hana',
          body: 'Sharing out the eggs fairly is a serious responsibility in our house too!',
        },
      ],
    },
    {
      authorUsername: 'dawit_gondar',
      authorDisplayName: 'Dawit',
      authorBio: 'History teacher from Gondar who still cannot resist a game of genna.',
      city: 'Gondar',
      category: 'story',
      title: 'Genna sticks and Timkat crowds',
      body:
        'When I was a boy in a village outside Gondar, the best part of Christmas afternoon was the genna game. My father cut my first stick from a bent branch, and we played on the dry fields against the boys from the next village until the sun went down. Nobody kept the score properly and everyone claimed to have won.\n\n' +
        'Now I live in the city and the game is rarer, but every Genna my cousins and I take the children back to the village to play at least once.\n\n' +
        'And in Gondar Christmas is only the beginning: twelve days later comes Timkat. The whole city follows the tabots to the Fasilides bath, the clergy in their bright robes, and the next morning, after the blessing, people jump into the water. If you can only visit Ethiopia once in January, come for both.',
      images: [
        {
          url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Timkat_priests.jpg/1280px-Timkat_priests.jpg',
          credit: 'Photo: Jean Rebiffé / Wikimedia Commons, CC BY 4.0',
          alt: 'A line of Ethiopian Orthodox clergy in white robes and turbans holding staffs during Timkat',
        },
      ],
      comments: [
        {
          authorUsername: 'selam_addis',
          authorDisplayName: 'Selam',
          body: 'My brothers still have scars on their shins from genna games! Timkat in Gondar is on my list for next year.',
        },
      ],
    },
  ],
};

export default ethiopia;
