import type { SeedCountryProfile } from '../types.js';

const mexico: SeedCountryProfile = {
  iso2: 'MX',
  slug: 'mexico',
  tagline: 'Nine nights of posadas, star piñatas and the scarlet flor de Nochebuena',
  summary:
    "Christmas in Mexico is a vibrant, neighbourly season that runs from the feast of the Virgin of Guadalupe on 12 December all the way to Candlemas on 2 February. Its heart is Las Posadas: nine nights of processions, songs, piñatas and steaming cups of fruit punch shared between families, friends and whole streets.\n\nHomes and churches display elaborate nacimientos (nativity scenes), markets overflow with poinsettias – a plant native to Mexico – and kitchens work overtime making tamales, romeritos and bacalao for Nochebuena, the long Christmas Eve dinner. The season continues with the Three Kings on 6 January, when families cut the rosca de reyes, and ends with yet more tamales on Día de la Candelaria.",
  celebrationDates: '16 December – 6 January',
  celebrationOverview:
    "From 16 to 24 December, communities hold Las Posadas, re-enacting Mary and Joseph's search for shelter in Bethlehem with candlelit processions, sung dialogues, prayers, piñatas and a party. On 24 December, Nochebuena, families attend the Misa de Gallo and gather late in the evening for the main Christmas dinner, which often lasts past midnight, when the baby Jesus is laid in the nativity scene and lulled to sleep with a carol. Christmas Day is a relaxed day of leftovers and visiting.\n\nOn the night of 5 January children leave their shoes out for the Three Kings, and on 6 January, Día de Reyes, families and offices share a rosca de reyes. Whoever finds the little figure of the baby Jesus hidden inside must host a tamales party on 2 February, Día de la Candelaria, which brings the season to a close.",
  decorationsOverview:
    "The nacimiento is the centrepiece of Mexican Christmas decorating, often set up with moss, hay, mirrors for lakes and dozens of clay figures. Bright red poinsettias – flores de Nochebuena – fill homes, churches and public squares, and many houses add a Christmas tree, colourful papel picado, paper lanterns, luminarias and lights. Town squares, such as Mexico City's Zócalo, are decorated with huge illuminated displays, and handmade star-shaped piñatas hang in markets throughout December.",
  cover: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Adornos_navide%C3%B1os_y_Nacimiento_en_Plaza_Vasco_de_Quiroga_en_P%C3%A1tzcuaro%2C_Michoac%C3%A1n_01.jpg/1280px-Adornos_navide%C3%B1os_y_Nacimiento_en_Plaza_Vasco_de_Quiroga_en_P%C3%A1tzcuaro%2C_Michoac%C3%A1n_01.jpg',
    credit: 'Photo: Isaacvp / Wikimedia Commons, CC BY-SA 4.0',
    alt: 'Dozens of colourful star piñatas strung above a street in Pátzcuaro, Michoacán',
  },
  traditions: [
    {
      slug: 'las-posadas',
      title: 'Las Posadas',
      localName: 'Las Posadas',
      kind: 'CELEBRATION',
      prevalence: 'NATIONAL',
      summary: 'For nine nights before Christmas, neighbours re-enact Mary and Joseph\'s search for an inn with songs, candles and a party.',
      description:
        "Each evening from 16 to 24 December – nine nights said to recall the nine months of Mary's pregnancy – a group of \"pilgrims\" carrying candles, and often figures of Mary and Joseph, walks to a host's house. Standing outside, they sing the verses of the traditional song asking for lodging (\"En el nombre del cielo, os pido posada...\"), while the family inside sings back refusing them, until at last the doors are opened and everyone is welcomed in.\n\nThe celebration that follows includes prayers, a star piñata for the children, sweets and fruit in little bags called aguinaldos, tamales, buñuelos and hot ponche. Posadas are held by families, parishes, neighbourhoods, schools and workplaces, and the custom dates back to the sixteenth-century Augustinian missions in New Spain.",
      image: {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Mariachi_en_Posada_navide%C3%B1a_en_Tlaxcala_01.jpg/1280px-Mariachi_en_Posada_navide%C3%B1a_en_Tlaxcala_01.jpg',
        credit: 'Photo: Isaacvp / Wikimedia Commons, CC BY-SA 4.0',
        alt: 'Mariachi musicians playing beside an illuminated Christmas tree during a posada in Tlaxcala',
      },
    },
    {
      slug: 'mexican-christmas-pinata',
      title: 'The Christmas Piñata',
      localName: 'Piñata de siete picos',
      kind: 'CUSTOM',
      prevalence: 'NATIONAL',
      summary: 'A seven-pointed star piñata, broken blindfolded at every posada, spills fruit and sweets for everyone.',
      description:
        "The classic Christmas piñata is a star with seven cone-shaped points, traditionally built around a clay pot and covered in brightly coloured tissue paper. In the religious interpretation taught by missionaries, the seven points represent the seven deadly sins, the blindfold stands for faith, and the stick for virtue: breaking the piñata symbolises the triumph over temptation, and the treats that pour out are the rewards of grace.\n\nChildren and adults take turns, blindfolded and spun around, while everyone sings \"Dale, dale, dale, no pierdas el tino...\". When it finally breaks, there is a joyful scramble for the contents: seasonal fruits such as tejocotes, guavas, mandarins and sugar cane, peanuts in their shells and sweets.",
      image: {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Pi%C3%B1ata_Artesanal_Navide%C3%B1a%2C_Acolman.jpg/1280px-Pi%C3%B1ata_Artesanal_Navide%C3%B1a%2C_Acolman.jpg',
        credit: 'Photo: Subsecretaría de Turismo. Estado de México / Wikimedia Commons, CC BY-SA 4.0',
        alt: 'A handmade star piñata with tissue-paper points in Acolman, State of Mexico',
      },
    },
    {
      slug: 'mexican-nacimientos',
      title: 'Nativity Scenes',
      localName: 'Nacimientos',
      kind: 'DECORATION',
      prevalence: 'NATIONAL',
      summary: 'Lovingly built nativity scenes with clay figures, moss and hay, where the baby Jesus is placed only on Christmas Eve.',
      description:
        "Almost every Mexican home sets up a nacimiento in December, from small tabletop sets to elaborate landscapes covering a whole corner of the living room. Families add new figures over the years: shepherds, animals, villagers and often charming local touches such as a woman making tortillas or a seller of tamales. Hand-painted clay figures from Tlaquepaque and other craft towns are especially prized.\n\nThe manger stays empty until the night of 24 December, when the baby Jesus is placed in it, often after being rocked in a blanket while the family sings a lullaby (arrullo). The Three Kings travel slowly across the room to arrive on 6 January, and on 2 February the baby Jesus figure is dressed in new clothes and taken to church to be blessed.",
      image: {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Nacimiento_Navide%C3%B1o_e_Iglesia_de_la_Merced_con_figuras_de_barro.jpg/1280px-Nacimiento_Navide%C3%B1o_e_Iglesia_de_la_Merced_con_figuras_de_barro.jpg',
        credit: 'Photo: Encogua / Wikimedia Commons, CC BY-SA 4.0',
        alt: 'A nativity scene framed with colourful Christmas lights outside a church',
      },
    },
    {
      slug: 'flor-de-nochebuena',
      title: 'The Poinsettia',
      localName: 'Flor de Nochebuena',
      kind: 'DECORATION',
      prevalence: 'NATIONAL',
      summary: 'The scarlet Christmas Eve flower, native to Mexico, decorates homes, churches and plazas across the country.',
      description:
        "The poinsettia grows wild in the forests of southern and western Mexico, and the Aztecs called it cuetlaxóchitl, using it for dyes and medicine. Franciscan friars in the colonial era began using its star-shaped red bracts to decorate churches at Christmas, and it became known as the flor de Nochebuena, the Christmas Eve flower.\n\nIts English name comes from Joel Roberts Poinsett, the first United States minister to Mexico, who sent cuttings home in the 1820s. In Mexico today, millions of potted plants in red, white and pink brighten homes, altars and public squares throughout December.",
      image: {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Euphorbia_pulcherrima_mexicana_%28Noche_Buena%29.jpg/1280px-Euphorbia_pulcherrima_mexicana_%28Noche_Buena%29.jpg',
        credit: 'Photo: Armando Olivo Martín del Campo / Wikimedia Commons, CC BY-SA 4.0',
        alt: 'Red and salmon-pink poinsettias in bloom',
      },
    },
    {
      slug: 'noche-de-rabanos',
      title: 'The Night of the Radishes',
      localName: 'Noche de Rábanos',
      kind: 'CELEBRATION',
      prevalence: 'REGIONAL',
      summary: 'Every 23 December, artisans in Oaxaca City fill the zócalo with scenes carved from giant radishes.',
      description:
        "Oaxaca City's Noche de Rábanos is one of Mexico's most unusual Christmas events. Farmers and artisans carve oversized radishes – grown especially for the occasion and sometimes weighing several kilos – into nativity scenes, saints, dancers, animals and scenes of Oaxacan life. Displays made from totomoxtle (dried corn husks) and dried flowers (flor inmortal) are judged alongside the radish carvings.\n\nThe custom grew out of the Christmas market held in the city's main square during the colonial period, where vendors carved radishes to attract buyers. The municipality formally established the contest in 1897, and today thousands of visitors queue for hours on the evening of 23 December to see the works before the radishes wilt.",
      image: {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Rabanos2014_068.JPG/1280px-Rabanos2014_068.JPG',
        credit: 'Photo: AlejandroLinaresGarcia / Wikimedia Commons, CC BY-SA 4.0',
        alt: 'Figures and lettering carved from giant red radishes at the Noche de Rábanos in Oaxaca',
      },
    },
  ],
  dishes: [
    {
      slug: 'mexican-christmas-tamales',
      name: 'Green Chicken Tamales',
      localName: 'Tamales verdes de pollo',
      course: 'MAIN',
      description: 'Fluffy corn masa wrapped around chicken in tangy tomatillo salsa, steamed in corn husks.',
      story:
        "Tamales have been made in Mexico since pre-Hispanic times, and at Christmas they are everywhere: served at posadas, eaten on Nochebuena and given as gifts. Making them is a communal task known as a tamalada, with relatives gathered around the table spreading masa and folding husks while they chat. Fillings vary across the country – red pork with guajillo chile, green chicken with tomatillo, sweet pink tamales with raisins – and the season ends with tamales again on 2 February, hosted by whoever found the figure in the rosca de reyes.",
      image: {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Tamales_calientitos.jpg/1280px-Tamales_calientitos.jpg',
        credit: 'Photo: Nancy Denisse Mendoza Quintana / Wikimedia Commons, CC BY-SA 4.0',
        alt: 'A steamer pot full of freshly steamed tamales in corn husks',
      },
      featured: true,
      recipe: {
        servings: 24,
        prepMinutes: 90,
        cookMinutes: 75,
        difficulty: 'MEDIUM',
        ingredients: [
          { quantity: '30', item: 'dried corn husks' },
          { quantity: '600 g (5 cups)', item: 'masa harina for tamales (or 1.2 kg fresh masa for tamales)' },
          { quantity: 'about 900 ml (3¾ cups)', item: 'warm chicken stock' },
          { quantity: '250 g (1 generous cup)', item: 'pork lard (or vegetable shortening), at room temperature' },
          { quantity: '1½ tsp', item: 'baking powder' },
          { quantity: '2 tsp', item: 'salt' },
          { quantity: '600 g (1¼ lb)', item: 'tomatillos, husked and rinsed' },
          { quantity: '3', item: 'serrano chillies (fewer for a milder salsa)' },
          { quantity: '1/2', item: 'white onion' },
          { quantity: '2', item: 'garlic cloves' },
          { quantity: '1 small bunch', item: 'coriander (cilantro)' },
          { quantity: '500 g (1 lb)', item: 'cooked chicken, shredded' },
          { quantity: '1 tbsp', item: 'vegetable oil' },
        ],
        steps: [
          'Soak the corn husks in very hot water for 30–60 minutes until pliable. Drain and pat dry.',
          'For the salsa, simmer the tomatillos and chillies in water for about 10 minutes until the tomatillos turn olive green. Drain and blend with the onion, garlic, coriander and 1 tsp salt.',
          'Heat the oil in a pan, pour in the salsa (it will splutter) and simmer for 10 minutes until slightly thickened. Stir in the shredded chicken and leave to cool.',
          'If using masa harina, mix it with about 750 ml of the warm stock to make a soft dough and leave for 10 minutes.',
          'Beat the lard with an electric mixer for 3–5 minutes until white and fluffy. Add the baking powder and remaining salt, then add the masa in portions, beating well and adding stock as needed, until the mixture is soft like thick hummus. It is ready when a small piece floats in a glass of cold water.',
          'Spread about 2–3 tbsp of masa in a thin layer over the smooth, wide part of a husk, leaving a border. Spoon 1 tbsp of filling down the centre, fold the sides over to enclose it, then fold the narrow end up.',
          'Stand the tamales upright, open end up, in a steamer (tamalera) over simmering water. Cover with extra husks and a clean tea towel, then the lid.',
          'Steam for 60–75 minutes, topping up with boiling water as needed. They are done when the masa comes away cleanly from the husk. Rest for 10 minutes before serving.',
        ],
        tips: 'Drop a coin into the water in the bottom of the steamer: as long as you can hear it rattling, there is still water in the pot.',
      },
    },
    {
      slug: 'ponche-navideno',
      name: 'Mexican Christmas Fruit Punch',
      localName: 'Ponche navideño',
      course: 'DRINK',
      description: 'A hot, fragrant punch of tejocotes, guavas, apples, sugar cane and prunes, sweetened with piloncillo and cinnamon.',
      story:
        "No posada is complete without a big pot of ponche simmering on the stove. Made with winter fruits – especially tejocotes, small golden fruits of a native hawthorn, and guavas – along with sugar cane, cinnamon and piloncillo (unrefined cane sugar), it fills the house with a sweet, spicy aroma. It is ladled into clay mugs with plenty of fruit in each cup, and adults sometimes add a splash of rum or brandy, known as \"con piquete\".",
      image: {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Ponche_de_frutas_navide%C3%B1o_-_2.jpg/1280px-Ponche_de_frutas_navide%C3%B1o_-_2.jpg',
        credit: 'Photo: ProtoplasmaKid / Wikimedia Commons, CC BY-SA 4.0',
        alt: 'Hot ponche navideño in a clay jarrito with a stick of sugar cane',
      },
      recipe: {
        servings: 12,
        prepMinutes: 25,
        cookMinutes: 45,
        difficulty: 'EASY',
        ingredients: [
          { quantity: '3 litres (12 cups)', item: 'water' },
          { quantity: '2', item: 'cinnamon sticks (Ceylon cinnamon if possible)' },
          { quantity: '250 g (9 oz)', item: 'piloncillo, roughly chopped (or dark brown sugar)' },
          { quantity: '300 g (about 15)', item: 'tejocotes, fresh, frozen or jarred (or 2 small firm crab apples per person)' },
          { quantity: '20 cm piece', item: 'sugar cane, peeled and cut into thin batons' },
          { quantity: '10 g (1/4 cup)', item: 'dried hibiscus flowers (flor de jamaica, optional)' },
          { quantity: '2', item: 'apples, cored and diced' },
          { quantity: '2', item: 'pears, cored and diced' },
          { quantity: '100 g (2/3 cup)', item: 'prunes, pitted' },
          { quantity: '75 g (1/2 cup)', item: 'raisins' },
          { quantity: '6', item: 'guavas, quartered' },
          { quantity: 'optional', item: 'rum or brandy, to serve' },
        ],
        steps: [
          'If using fresh tejocotes, simmer them in water for 5 minutes, drain, peel off the skins and cut in half, removing the seeds.',
          'Bring the 3 litres of water to the boil in a large pot with the cinnamon sticks and piloncillo, stirring until the sugar dissolves.',
          'Add the tejocotes, sugar cane and hibiscus (tied in a muslin bag if you like) and simmer for 15 minutes.',
          'Add the apples, pears, prunes and raisins and simmer for another 15 minutes.',
          'Add the guavas and cook for a final 10 minutes, until all the fruit is tender. Taste and add more piloncillo if needed.',
          'Serve hot in mugs, making sure each cup gets plenty of fruit, with a splash of rum or brandy for adults if desired.',
        ],
        tips: 'Ponche tastes even better the next day – keep the pot on a low simmer for guests during a posada and top up with hot water and fruit as it reduces.',
      },
    },
    {
      slug: 'bacalao-a-la-vizcaina',
      name: 'Biscayne-Style Salt Cod',
      localName: 'Bacalao a la vizcaína',
      course: 'MAIN',
      description: 'Salt cod stewed in a rich tomato sauce with olives, capers, potatoes, almonds and pickled güero chillies.',
      story:
        "Salt cod arrived with the Spanish, and the Basque-style bacalao a la vizcaína has been adapted in Mexico into a Christmas classic, especially in Mexico City and central Mexico. The Mexican version adds pickled yellow güero chillies, green olives, capers and almonds to the tomato sauce. It is a dish for Nochebuena, often prepared a day or two ahead so the flavours deepen, and the leftovers are famously eaten on Christmas Day stuffed into crusty bolillo rolls.",
      image: {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Bacalao_a_la_Vizca%C3%ADna.jpg/1280px-Bacalao_a_la_Vizca%C3%ADna.jpg',
        credit: 'Photo: Wotancito / Wikimedia Commons, CC BY-SA 4.0',
        alt: 'Close-up of bacalao a la vizcaína with flaked cod, tomato, green olives, almonds and potato',
      },
      recipe: {
        servings: 8,
        prepMinutes: 45,
        cookMinutes: 60,
        difficulty: 'MEDIUM',
        ingredients: [
          { quantity: '1 kg (2¼ lb)', item: 'dried salt cod' },
          { quantity: '1.2 kg (2½ lb)', item: 'ripe plum tomatoes (or 2 × 400 g tins)' },
          { quantity: '2', item: 'white onions, 1 halved, 1 finely chopped' },
          { quantity: '6', item: 'garlic cloves' },
          { quantity: '200 ml (3/4 cup)', item: 'olive oil' },
          { quantity: '2', item: 'bay leaves' },
          { quantity: '500 g (1 lb)', item: 'small new potatoes, boiled and peeled' },
          { quantity: '200 g (1¼ cups)', item: 'green manzanilla olives (some stuffed with pimiento)' },
          { quantity: '3 tbsp', item: 'capers, drained' },
          { quantity: '50 g (1/3 cup)', item: 'blanched almonds, slivered' },
          { quantity: '1 jar (about 200 g)', item: 'pickled güero chillies, drained' },
          { quantity: '1 small bunch', item: 'flat-leaf parsley, chopped' },
          { quantity: '', item: 'bolillos or crusty rolls, to serve' },
        ],
        steps: [
          'Soak the cod in plenty of cold water in the fridge for 24–48 hours, changing the water 3–4 times, until it tastes only lightly salty.',
          'Put the cod in a pan of fresh water, bring to a gentle simmer for 10 minutes, then drain. When cool enough to handle, remove the skin and bones and flake into large pieces.',
          'Blend the tomatoes with the halved onion and 2 garlic cloves until smooth, then strain.',
          'Heat the olive oil in a large casserole and gently fry the chopped onion and remaining garlic, finely chopped, until soft and translucent.',
          'Pour in the tomato purée, add the bay leaves and simmer for 15–20 minutes until thickened and darker in colour.',
          'Add the cod and simmer for 10 minutes, then add the potatoes, olives, capers, almonds, chillies and most of the parsley. Simmer gently for another 15 minutes. Taste before adding any salt.',
          'Rest for at least an hour, ideally overnight, then reheat and serve sprinkled with the remaining parsley and with bolillos on the side.',
        ],
        tips: 'Use a little of the pickling liquid from the güero chillies to brighten the sauce at the end.',
      },
    },
    {
      slug: 'rosca-de-reyes-mexico',
      name: 'Three Kings Bread',
      localName: 'Rosca de reyes',
      course: 'BAKED',
      description: 'A large oval ring of sweet bread decorated with strips of sugar paste, candied fruit and figs, with tiny baby Jesus figures hidden inside.',
      story:
        "On 6 January, Día de Reyes, families, schools and offices across Mexico gather to cut a rosca de reyes, usually with a cup of hot chocolate or atole. Its oval shape is said to represent a crown, the candied fruit its jewels, and the little plastic or porcelain baby Jesus figures hidden in the dough recall the Holy Family hiding Jesus from King Herod. Everyone cuts their own slice, and whoever finds a figure becomes the \"godparent\" of the Child and must host a tamales party on 2 February, Día de la Candelaria.",
      image: {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Rosca_de_Reyes%2C_casera%2C_M%C3%A9xico_02.jpg/1280px-Rosca_de_Reyes%2C_casera%2C_M%C3%A9xico_02.jpg',
        credit: 'Photo: Petrvs III / Wikimedia Commons, CC BY-SA 4.0',
        alt: 'A homemade Mexican rosca de reyes decorated with sugar-paste strips, candied figs and pecans',
      },
    },
  ],
  greetings: [
    { language: 'Spanish', phrase: '¡Feliz Navidad!', translation: 'Merry Christmas!' },
    { language: 'Spanish', phrase: '¡Felices fiestas y próspero Año Nuevo!', translation: 'Happy holidays and a prosperous New Year!' },
  ],
  facts: [
    'The poinsettia is native to Mexico; its English name honours Joel Roberts Poinsett, the first US minister to Mexico, who introduced it to the United States in the 1820s.',
    'Las Posadas are held on the nine nights from 16 to 24 December.',
    'Oaxaca City\'s Noche de Rábanos (Night of the Radishes) has been held every 23 December since 1897.',
    'Whoever finds the baby Jesus figure in the rosca de reyes on 6 January traditionally hosts a tamales party on Día de la Candelaria, 2 February.',
  ],
  communityPosts: [
    {
      authorUsername: 'lupita_puebla',
      authorDisplayName: 'Lupita',
      authorBio: 'Architect, mother of twins and organiser of our street\'s posadas for the last ten years.',
      city: 'Puebla',
      category: 'family-celebration',
      title: 'Nine nights, nine houses, one very long street',
      body:
        "On our street in Puebla, the nine posadas are shared between nine families, and every year we draw lots in November to decide who gets which night. The last one, on the 23rd, is always the biggest because everyone is already on holiday.\n\nAt eight o'clock the children line up with candles and the little figures of Mary and Joseph on a tray, and we walk along the pavement singing. The host family sings from behind the door – my neighbour Don Ernesto refuses to open until we have sung every single verse, even when it is raining. When the door finally opens, everyone rushes in for ponche and tamales.\n\nThen comes the piñata. My twins are eight and have very strong opinions about technique. Last year the piñata was a seven-pointed star that my mother made with a clay pot, the old way, and when it broke there were tejocotes and peanuts everywhere. That is the sound of Christmas for me.",
      images: [
        {
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Pi%C3%B1atas_navide%C3%B1as_en_Mercado_Cerritos%2C_Orizaba_01.jpg/1280px-Pi%C3%B1atas_navide%C3%B1as_en_Mercado_Cerritos%2C_Orizaba_01.jpg',
          credit: 'Photo: Isaacvp / Wikimedia Commons, CC BY-SA 4.0',
          alt: 'Christmas piñatas hanging in a market in Orizaba',
        },
      ],
      comments: [
        {
          authorUsername: 'sofia_cdmx',
          authorDisplayName: 'Sofía',
          body: 'Every street needs a Don Ernesto! In our building it is the lady on the third floor who makes us sing everything twice.',
        },
        {
          authorUsername: 'rafa_monterrey',
          authorDisplayName: 'Rafa',
          body: 'A clay-pot piñata is so much harder to break. Respect to your mother, and to the twins.',
        },
      ],
    },
    {
      authorUsername: 'diego_oaxaca',
      authorDisplayName: 'Diego',
      authorBio: 'Agronomy student from Oaxaca who spends every December up to his elbows in radishes.',
      city: 'Oaxaca de Juárez',
      category: 'tradition',
      title: 'My grandfather\'s radishes',
      body:
        "My grandfather started carving radishes for the Noche de Rábanos when he was a young man, and now three generations of our family enter the contest together. We grow our own radishes in a field outside the city, and they get huge and twisted, which is exactly what you want – the strange shapes give you ideas.\n\nWe harvest a few days before the 23rd and work almost without sleep, keeping the carvings sprayed with water so they do not wilt. This year we made a calenda, a Oaxacan street procession, with a band, dancers and giant puppets, all from radishes, with dried corn husk for the clothes.\n\nWhen the zócalo opens in the evening and the queues of people go around the square, my grandfather sits by our stand and tells everybody how it was in his time. Win or lose, that night is our family's Christmas.",
      images: [
        {
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Noche_r%C3%A1bano.jpg/1280px-Noche_r%C3%A1bano.jpg',
          credit: 'Photo: Gonzografia / Wikimedia Commons, CC BY-SA 4.0',
          alt: 'Visitors admiring carved radish figures at night during the Noche de Rábanos',
        },
      ],
      comments: [
        {
          authorUsername: 'ana_guadalajara',
          authorDisplayName: 'Ana',
          body: 'I visited Oaxaca for the Noche de Rábanos two years ago and it was unforgettable. The detail is incredible!',
        },
      ],
    },
  ],
};

export default mexico;
