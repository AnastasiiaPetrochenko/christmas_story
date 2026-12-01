import type { SeedCountryProfile } from '../types.js';

const unitedKingdom: SeedCountryProfile = {
  iso2: 'GB',
  slug: 'united-kingdom',
  tagline: 'Paper crowns, flaming puddings and carols by candlelight',
  summary:
    "Christmas in the United Kingdom blends Victorian traditions with newer family rituals. From late November, high streets light up, carol services fill churches and school halls, and kitchens start preparing rich fruit puddings and mince pies weeks ahead of the big day.\n\nChristmas Day itself centres on a long, festive lunch – roast turkey with all the trimmings, crackers pulled around the table and paper hats worn with good humour – followed for many by the monarch's broadcast at 3 pm. The celebrations spill into Boxing Day on 26 December, a day for leftovers, walks, sport and visiting family, while the theatres stage their much-loved pantomimes throughout the season.",
  celebrationDates: '24–26 December',
  celebrationOverview:
    "Advent is busy with nativity plays, office parties and carol concerts. On Christmas Eve children hang up stockings for Father Christmas and often leave out a mince pie and a drink for him, with a carrot for the reindeer; many families attend a carol service or Midnight Mass. Christmas Day (25 December) begins with stockings and presents, followed by Christmas dinner, usually eaten in the early afternoon, and the King's Christmas broadcast at 3 pm.\n\nBoxing Day (26 December) is a public holiday across the UK, traditionally associated with giving gifts to those who served the household. Today it is a day for cold-meat leftovers, long country walks, football matches and the start of the winter sales. In Scotland, Hogmanay (New Year's Eve) has historically been celebrated even more exuberantly than Christmas itself.",
  decorationsOverview:
    "Homes are decorated with a Christmas tree – a fashion popularised in the 1840s by Queen Victoria and Prince Albert – along with tinsel, fairy lights, Christmas cards strung along walls, holly and a wreath on the front door; mistletoe is hung for a festive kiss. Towns and cities hold lights switch-on events in November, with London's Regent Street and Oxford Street among the best known, and a tall Norwegian spruce stands in Trafalgar Square every December.",
  cover: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Regent_Street_Christmas_Lights_2016_-_geograph.org.uk_-_5233956.jpg/1280px-Regent_Street_Christmas_Lights_2016_-_geograph.org.uk_-_5233956.jpg',
    credit: 'Photo: Oast House Archive / Wikimedia Commons, CC BY-SA 2.0',
    alt: 'Angel-shaped Christmas lights above Regent Street in London, with red buses and black cabs',
  },
  traditions: [
    {
      slug: 'uk-christmas-crackers',
      title: 'Christmas Crackers',
      kind: 'CUSTOM',
      prevalence: 'NATIONAL',
      summary: 'Paper tubes pulled with a bang at the dinner table, each releasing a paper crown, a small gift and a groan-worthy joke.',
      description:
        "No British Christmas dinner table is complete without crackers. Two people each take an end and pull until the cracker splits with a sharp snap. Inside are a tissue-paper crown, a tiny toy or trinket and a slip of paper with a joke or riddle – the worse the pun, the better. Everyone then wears their paper hat for the rest of the meal, however serious the company.\n\nCrackers were invented in Victorian London by the confectioner Tom Smith, who began by wrapping sweets in twists of paper with love mottoes and later added the snap and the hats. Today they range from cheap supermarket boxes to luxury versions with silverware inside.",
      image: {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/ChristmasCrackers_2.jpg/1280px-ChristmasCrackers_2.jpg',
        credit: 'Photo: en:User:Cgros841 / Wikimedia Commons, Public domain',
        alt: 'Two foil-wrapped Christmas crackers decorated with poinsettias',
      },
    },
    {
      slug: 'kings-christmas-broadcast',
      title: 'The King\'s Christmas Broadcast',
      kind: 'CUSTOM',
      prevalence: 'NATIONAL',
      summary: 'At 3 pm on Christmas Day the monarch addresses the nation and the Commonwealth with a short reflective message.',
      description:
        "The royal Christmas message began in 1932, when King George V spoke on BBC radio from Sandringham, reading words partly written by Rudyard Kipling. Queen Elizabeth II gave the message for seventy years, first on television in 1957, and it became a fixed point of Christmas afternoon in millions of homes. Since 2022 it has been delivered by King Charles III.\n\nThe broadcast is shown at 3 pm on Christmas Day on television, radio and online. Families often time Christmas dinner around it, or settle down with tea and pudding to watch, while others cheerfully ignore it – either way it remains one of the most recognisable rhythms of the British Christmas Day.",
    },
    {
      slug: 'uk-pantomime',
      title: 'Pantomime',
      localName: 'Panto',
      kind: 'CELEBRATION',
      prevalence: 'NATIONAL',
      summary: 'Riotous family theatre shows based on fairy tales, full of slapstick, songs, cross-dressing and audience participation.',
      description:
        "Every winter, theatres across the UK stage pantomimes: comic musical versions of stories such as Cinderella, Aladdin, Jack and the Beanstalk or Dick Whittington. A panto has its own rules – a pantomime dame played by a man in outrageous costumes, a principal boy traditionally played by a young woman, a villain to be booed and a good fairy to be cheered.\n\nThe audience is part of the show, shouting \"He's behind you!\" and \"Oh no it isn't!\" / \"Oh yes it is!\", singing along and catching sweets thrown from the stage. For many families, going to the panto is the first trip to the theatre and an annual Christmas outing.",
    },
    {
      slug: 'nine-lessons-and-carols',
      title: 'Carol Services and Nine Lessons and Carols',
      localName: 'A Festival of Nine Lessons and Carols',
      kind: 'MUSIC',
      prevalence: 'NATIONAL',
      summary: 'Candlelit services of Bible readings and carols, most famously broadcast from King\'s College, Cambridge on Christmas Eve.',
      description:
        "Carol services take place in churches, cathedrals and schools all through December, combining readings that tell the Christmas story with carols such as \"O Come, All Ye Faithful\", \"Hark! The Herald Angels Sing\" and \"Once in Royal David's City\". Carol singers also go door to door or sing in town squares to raise money for charity.\n\nThe best-known service is A Festival of Nine Lessons and Carols at King's College Chapel, Cambridge, first held in 1918. It traditionally opens with a solo chorister singing the first verse of \"Once in Royal David's City\", and its broadcast on BBC radio on Christmas Eve is, for many listeners around the world, the moment Christmas begins.",
      image: {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/20130215_Kings_College_Chapel_Hi-res_01.jpg/1280px-20130215_Kings_College_Chapel_Hi-res_01.jpg',
        credit: 'Photo: Dmitry Tonkonog / Wikimedia Commons, CC BY-SA 3.0',
        alt: 'King\'s College Chapel in Cambridge',
      },
    },
    {
      slug: 'trafalgar-square-christmas-tree',
      title: 'The Trafalgar Square Christmas Tree',
      kind: 'DECORATION',
      prevalence: 'NATIONAL',
      summary: 'Every year since 1947, the city of Oslo has given London a towering Norwegian spruce as a thank-you for wartime support.',
      description:
        "In early December a tall Norway spruce, felled in the forests around Oslo, is raised in Trafalgar Square and decorated in the Norwegian style with simple vertical strings of white lights. The gift has been sent every year since 1947 as a token of gratitude for Britain's support for Norway during the Second World War, and the tree-lighting ceremony is followed by carol singing beneath its branches.\n\nThe tree reflects a wider British love of Christmas trees, popularised in the 1840s when an illustration of Queen Victoria, Prince Albert and their children around a decorated tree at Windsor was widely published. Today almost every town has its own civic tree and lights switch-on.",
      image: {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Christmas_Tree_in_Trafalgar_Square_-_geograph.org.uk_-_2197843.jpg/1280px-Christmas_Tree_in_Trafalgar_Square_-_geograph.org.uk_-_2197843.jpg',
        credit: 'Photo: Paul Gillett / Wikimedia Commons, CC BY-SA 2.0',
        alt: 'The Norwegian Christmas tree in Trafalgar Square, with the National Gallery behind',
      },
    },
  ],
  dishes: [
    {
      slug: 'uk-christmas-pudding',
      name: 'Christmas Pudding',
      localName: 'Plum pudding',
      course: 'DESSERT',
      description: 'A dark, rich steamed pudding of dried fruit, suet, spices and brandy, set alight at the table and served with brandy butter or custard.',
      story:
        "Christmas pudding descends from medieval spiced pottages and became a fixture of the Victorian Christmas. It is traditionally made on Stir-up Sunday, the last Sunday before Advent, named after the opening words of that day's Anglican collect, \"Stir up, we beseech thee, O Lord...\". Every member of the household takes a turn to stir the mixture from east to west and make a wish, and a silver coin is sometimes hidden inside for luck. After weeks of maturing, the pudding is steamed again on Christmas Day, crowned with a sprig of holly, doused in warm brandy and carried flaming to the table.",
      image: {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Christmas_pudding_%2811927643275%29.jpg/1280px-Christmas_pudding_%2811927643275%29.jpg',
        credit: 'Photo: James Petts from London, England / Wikimedia Commons, CC BY-SA 2.0',
        alt: 'A dark, fruity Christmas pudding on a plate beside a jug of custard',
      },
      featured: true,
      recipe: {
        servings: 8,
        prepMinutes: 40,
        cookMinutes: 480,
        difficulty: 'MEDIUM',
        ingredients: [
          { quantity: '100 g (2/3 cup)', item: 'raisins' },
          { quantity: '100 g (2/3 cup)', item: 'sultanas' },
          { quantity: '100 g (2/3 cup)', item: 'currants' },
          { quantity: '50 g', item: 'chopped mixed candied peel' },
          { quantity: '75 ml (5 tbsp)', item: 'brandy or dark rum, plus 3 tbsp to flame' },
          { quantity: '1', item: 'orange, zest and juice' },
          { quantity: '1 small', item: 'cooking apple, peeled and grated' },
          { quantity: '100 g (3/4 cup)', item: 'shredded suet (beef or vegetable) or chilled grated butter' },
          { quantity: '100 g (1/2 cup)', item: 'dark muscovado sugar' },
          { quantity: '75 g (1½ cups)', item: 'fresh white breadcrumbs' },
          { quantity: '50 g (1/3 cup)', item: 'self-raising flour' },
          { quantity: '50 g', item: 'chopped almonds' },
          { quantity: '1½ tsp', item: 'ground mixed spice' },
          { quantity: '2', item: 'eggs, beaten' },
          { quantity: '1 tbsp', item: 'black treacle (molasses)' },
          { quantity: '', item: 'butter for greasing; baking paper, foil and string' },
        ],
        steps: [
          'The day before, put the dried fruit and peel in a bowl with the brandy, orange zest and juice. Cover and leave to soak overnight.',
          'Add the grated apple, suet, sugar, breadcrumbs, flour, almonds and spice to the fruit. Stir in the eggs and treacle until evenly combined. Let everyone in the house take a turn to stir and make a wish.',
          'Grease a 1.2-litre (2-pint) pudding basin and spoon in the mixture, pressing it down lightly.',
          'Cover with a sheet of baking paper and a sheet of foil, folded together with a pleat in the middle to allow the pudding to expand. Tie tightly under the rim with string, making a string handle across the top.',
          'Stand the basin on an upturned saucer in a large pan, add boiling water to come halfway up the sides, cover and steam gently for 6 hours, topping up with boiling water regularly so the pan never boils dry.',
          'Cool, replace the paper and foil with fresh ones and store in a cool, dark place until Christmas (up to two months).',
          'On Christmas Day, steam the pudding again for 2 hours. Turn it out onto a warm plate.',
          'Warm 3 tbsp brandy in a small pan, pour it over the pudding and carefully light it. Serve with brandy butter, custard or cream.',
        ],
        tips: 'Never leave a steaming pan unattended for long – set a timer to top up the water every 45 minutes. A slow cooker on high also works well for the long steaming.',
      },
    },
    {
      slug: 'uk-mince-pies',
      name: 'Mince Pies',
      course: 'BAKED',
      description: 'Small, crumbly shortcrust pies filled with mincemeat – a spiced mixture of dried fruit, apple, citrus peel and suet.',
      story:
        "Mince pies began as medieval pies of minced meat, fruit and spices; over the centuries the meat disappeared, leaving the sweet, spiced \"mincemeat\" known today. They are eaten throughout Advent and Christmas, offered to visitors with a glass of mulled wine, and traditionally left out on Christmas Eve for Father Christmas. An old saying holds that eating a mince pie on each of the twelve days of Christmas brings twelve happy months.",
      image: {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Mince_pies_on_a_plate.jpg/1280px-Mince_pies_on_a_plate.jpg',
        credit: 'Photo: christmasstockimages.com / Wikimedia Commons, CC BY 3.0',
        alt: 'A plate of mince pies dusted with icing sugar',
      },
      recipe: {
        servings: 12,
        prepMinutes: 40,
        cookMinutes: 20,
        difficulty: 'EASY',
        ingredients: [
          { quantity: '225 g (1¾ cups)', item: 'plain flour' },
          { quantity: '125 g (1/2 cup + 1 tbsp)', item: 'cold unsalted butter, cubed' },
          { quantity: '25 g (2 tbsp)', item: 'caster sugar' },
          { quantity: '1', item: 'egg yolk' },
          { quantity: '2–3 tbsp', item: 'ice-cold water' },
          { quantity: '400 g (about 1 jar)', item: 'mincemeat' },
          { quantity: '1 small', item: 'egg, beaten, or a little milk, for glazing' },
          { quantity: '', item: 'icing sugar, to dust' },
        ],
        steps: [
          'Rub the butter into the flour with your fingertips until it looks like fine breadcrumbs, then stir in the sugar.',
          'Mix the egg yolk with 2 tbsp cold water, add to the bowl and bring together into a dough, adding a little more water if needed. Wrap and chill for 30 minutes.',
          'Heat the oven to 200 °C (180 °C fan / 400 °F). Lightly grease a 12-hole bun or muffin tin.',
          'Roll out the pastry to about 3 mm thick. Cut 12 rounds with a 7.5 cm (3 in) cutter and press them into the tin.',
          'Fill each case with a heaped teaspoon of mincemeat – do not overfill.',
          'Re-roll the trimmings and cut 12 lids or stars with a 6 cm cutter. Place on top, pressing the edges of full lids to seal, and cut a small steam hole in each.',
          'Brush with beaten egg and bake for 18–20 minutes until golden. Cool in the tin for 5 minutes, then transfer to a rack. Dust with icing sugar to serve.',
        ],
        tips: 'Stir a little orange zest and a splash of brandy into shop-bought mincemeat to make it taste homemade. Serve warm with brandy butter or cream.',
      },
    },
    {
      slug: 'british-christmas-dinner',
      name: 'Roast Turkey Christmas Dinner',
      course: 'MAIN',
      description: 'Roast turkey with roast potatoes, stuffing, pigs in blankets, Brussels sprouts, cranberry and bread sauce, and plenty of gravy.',
      story:
        "The Christmas dinner, usually eaten around lunchtime on 25 December, is the centrepiece of the British Christmas. For centuries roast goose or beef was the festive meat of choice; turkey became widespread over the twentieth century as it grew more affordable and could feed a large family. The trimmings are almost as important as the bird: crisp roast potatoes, sage-and-onion stuffing, small sausages wrapped in bacon known as pigs in blankets, roasted parsnips, Brussels sprouts, cranberry sauce and a clove-scented bread sauce. Leftovers fill sandwiches and curries on Boxing Day.",
      image: {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Christmas_Dinner_2014_Stuffed_Roast_Turkey_leg%2C_roast_potatoes%2C_parsnips%2C_brussel_sprouts%2C_pigs_in_blankets%2C_cranberry_sauce_%26_gravy_%2848122315877%29.jpg/1280px-Christmas_Dinner_2014_Stuffed_Roast_Turkey_leg%2C_roast_potatoes%2C_parsnips%2C_brussel_sprouts%2C_pigs_in_blankets%2C_cranberry_sauce_%26_gravy_%2848122315877%29.jpg',
        credit: 'Photo: CharmaineZoe\'s Marvelous Melange from England / Wikimedia Commons, CC BY 2.0',
        alt: 'A plate of Christmas dinner with turkey, stuffing, pigs in blankets, roast potatoes, parsnips and sprouts',
      },
    },
  ],
  greetings: [
    { language: 'English', phrase: 'Merry Christmas and a Happy New Year!', translation: 'Merry Christmas and a Happy New Year!' },
    { language: 'Welsh', phrase: 'Nadolig Llawen!', translation: 'Merry Christmas!' },
    { language: 'Scottish Gaelic', phrase: 'Nollaig Chridheil!', translation: 'Merry Christmas!' },
  ],
  facts: [
    'The first royal Christmas broadcast was made on the radio by King George V in 1932; Queen Elizabeth II gave the first televised message in 1957.',
    'The Christmas tree in Trafalgar Square has been a gift from the city of Oslo every year since 1947, in gratitude for British support during the Second World War.',
    'Stir-up Sunday takes its name from the collect read in Anglican churches on the last Sunday before Advent, which begins "Stir up, we beseech thee, O Lord".',
    'A Festival of Nine Lessons and Carols was first held at King\'s College, Cambridge, in 1918.',
  ],
  communityPosts: [
    {
      authorUsername: 'priya_leicester',
      authorDisplayName: 'Priya',
      authorBio: 'Pharmacist, home cook and self-appointed head of the Christmas roast potatoes.',
      city: 'Leicester',
      category: 'food',
      title: 'Our Christmas dinner has a bit of a kick',
      body:
        "My parents came to Leicester in the seventies and, like lots of families round here, we do a full British Christmas dinner – just with our own accent. The turkey gets a yoghurt, garlic and garam masala rub the night before, the sprouts are stir-fried with mustard seeds and chilli, and my mum still makes a pot of dal \"just in case\" even though there is already far too much food.\n\nMy job, since I was about fifteen, is the roast potatoes. They have to be fluffy inside and glassy-crisp outside, and I toss them in cumin, turmeric and a little chilli before they go into the hot fat. My dad pretends to complain every year and then eats about eight.\n\nWe still pull crackers and wear the paper hats, and we still watch the King at three. It is our Christmas, and it tastes like home.",
      images: [
        {
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Christmas_Dinner_2014_Stuffed_Roast_Turkey_leg%2C_roast_potatoes%2C_parsnips%2C_brussel_sprouts%2C_pigs_in_blankets%2C_cranberry_sauce_%26_gravy_%2848122315877%29.jpg/1280px-Christmas_Dinner_2014_Stuffed_Roast_Turkey_leg%2C_roast_potatoes%2C_parsnips%2C_brussel_sprouts%2C_pigs_in_blankets%2C_cranberry_sauce_%26_gravy_%2848122315877%29.jpg',
          credit: 'Photo: CharmaineZoe\'s Marvelous Melange from England / Wikimedia Commons, CC BY 2.0',
          alt: 'A plate of Christmas dinner with roast potatoes and all the trimmings',
        },
      ],
      recipe: {
        servings: 6,
        prepMinutes: 20,
        cookMinutes: 60,
        difficulty: 'EASY',
        ingredients: [
          { quantity: '1.5 kg (3¼ lb)', item: 'floury potatoes (Maris Piper or King Edward), peeled and cut into large chunks' },
          { quantity: '5 tbsp', item: 'sunflower oil or goose fat' },
          { quantity: '1 tsp', item: 'cumin seeds' },
          { quantity: '1/2 tsp', item: 'ground turmeric' },
          { quantity: '1/2 tsp', item: 'chilli powder (or to taste)' },
          { quantity: '1 tsp', item: 'flaky sea salt' },
          { quantity: '1 small handful', item: 'fresh coriander, chopped' },
        ],
        steps: [
          'Heat the oven to 220 °C (200 °C fan / 425 °F). Put the oil in a large roasting tin and heat it in the oven for 10 minutes.',
          'Boil the potatoes in salted water for 8–10 minutes until the edges are soft. Drain well and let them steam-dry for 2 minutes, then shake in the colander to rough up the edges.',
          'Sprinkle over the turmeric, chilli and half the salt and toss gently.',
          'Carefully tip the potatoes into the hot oil, turn to coat and roast for 45–50 minutes, turning once, until deep golden and crisp. Scatter over the cumin seeds for the last 10 minutes.',
          'Finish with the remaining salt and the chopped coriander and serve straight away.',
        ],
        tips: 'Do not crowd the tin – use two tins if needed, or the potatoes will steam instead of crisping.',
      },
      comments: [
        {
          authorUsername: 'tom_york',
          authorDisplayName: 'Tom',
          body: 'Cumin roasties are a revelation. Made these last year after a friend told me about them and now my family refuses to go back.',
        },
        {
          authorUsername: 'fiona_glasgow',
          authorDisplayName: 'Fiona',
          body: 'Your mum making dal "just in case" is exactly like my gran making a second trifle. Lovely post!',
        },
      ],
    },
    {
      authorUsername: 'gareth_cardiff',
      authorDisplayName: 'Gareth',
      authorBio: 'Choir tenor, rugby fan and keen Boxing Day walker.',
      city: 'Cardiff',
      category: 'tradition',
      title: 'Carols, a cold beach and the Boxing Day walk',
      body:
        "Christmas for our family starts with music. I sing tenor in a community choir, so December is a blur of carol concerts in chapels and shopping centres, and at home we always have the King's College service on the radio while we wrap presents on Christmas Eve. My daughter has been to every one of my concerts since she was in a pushchair; this year she is singing with us for the first time.\n\nChristmas Day is the usual chaos – crackers, terrible jokes, paper hats that never fit – but my favourite part is Boxing Day. Every year we drive down to the coast with a flask of tea and the leftover mince pies and walk the length of the beach, whatever the weather, before coming home to cold turkey sandwiches and the football.\n\nIt is not grand, but it is the one day of the year when nobody has anywhere else to be. Nadolig Llawen, everyone.",
      images: [
        {
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/20130215_Kings_College_Chapel_Hi-res_01.jpg/1280px-20130215_Kings_College_Chapel_Hi-res_01.jpg',
          credit: 'Photo: Dmitry Tonkonog / Wikimedia Commons, CC BY-SA 3.0',
          alt: 'King\'s College Chapel, Cambridge',
        },
      ],
      comments: [
        {
          authorUsername: 'eilidh_inverness',
          authorDisplayName: 'Eilidh',
          body: 'A Boxing Day walk on a freezing beach is the best cure for too much pudding. Nollaig chridheil from the Highlands!',
        },
      ],
    },
  ],
};

export default unitedKingdom;
