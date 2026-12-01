import type { SeedCountryProfile } from '../types.js';

const unitedStates: SeedCountryProfile = {
  iso2: 'US',
  slug: 'united-states',
  tagline: 'Stockings by the fireplace, glowing porches and a tree in the heart of New York',
  summary:
    'Christmas in the United States is a patchwork of customs brought by generations of immigrants and reshaped into something distinctly American. Dutch, German, British, Irish, Mexican, Scandinavian and many other traditions have blended with home-grown ones, from Santa Claus\'s sleigh and the stockings hung by the chimney to neighbourhood light displays that can be seen from blocks away.\n\n' +
    'For many Americans the season runs from Thanksgiving in late November to New Year\'s Day. It is celebrated by Christians as a religious feast and by many others as a cultural holiday of family, food and generosity, alongside Hanukkah, Kwanzaa and other winter celebrations that share the same weeks.',
  celebrationDates: '24–25 December (season from late November to 1 January)',
  celebrationOverview:
    'The season traditionally opens the day after Thanksgiving, when trees and lights go up and holiday shopping begins. Christmas Eve is often spent at church services, candlelight carol services or family gatherings; children hang stockings and leave milk and cookies for Santa Claus before bed. On Christmas morning families open presents under the tree and later share a big midday or evening dinner, typically with a roast turkey or glazed ham, followed by pies and cookies.\n\n' +
    'Customs vary widely by region and heritage. Hispanic families may celebrate Nochebuena on Christmas Eve with tamales and attend Misa de Gallo; in New Mexico, paper-bag lanterns line adobe walls; Italian-American households may hold a "Feast of the Seven Fishes"; and in Louisiana, bonfires are lit on the Mississippi levees on Christmas Eve.',
  decorationsOverview:
    'Americans are known for their enthusiasm for lights: strings of bulbs outline roofs and trees, inflatable snowmen fill front lawns, and whole neighbourhoods such as Dyker Heights in Brooklyn become famous for their displays. Indoors, the Christmas tree, real or artificial, takes centre stage, along with wreaths on the door, stockings on the mantel and garlands on the stairs. Cities light public trees in their main squares, the most famous being the giant tree at Rockefeller Center in New York.',
  cover: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Rockefeller_Center_Christmas_Tree%2C_2023-12-02.jpg/1280px-Rockefeller_Center_Christmas_Tree%2C_2023-12-02.jpg',
    credit: 'Photo: JJonahJackalope / Wikimedia Commons, CC BY-SA 4.0',
    alt: 'The Rockefeller Center Christmas tree glowing among New York skyscrapers at night, with crowds below',
  },
  traditions: [
    {
      slug: 'us-santa-stockings-cookies',
      title: 'Santa Claus, Stockings and Milk & Cookies',
      kind: 'FOLKLORE',
      prevalence: 'NATIONAL',
      summary:
        'Children hang stockings and leave milk and cookies for Santa Claus, who arrives down the chimney on Christmas Eve.',
      description:
        'The American Santa Claus grew out of the Dutch Sinterklaas and was shaped in the nineteenth century by the poem "A Visit from St. Nicholas" (better known as "\'Twas the Night Before Christmas"), first published in 1823, and by Thomas Nast\'s illustrations in Harper\'s Weekly. The poem gave Santa his sleigh, his eight reindeer and the habit of filling stockings "hung by the chimney with care".\n\n' +
        'On Christmas Eve, children set out a plate of cookies and a glass of milk (sometimes with carrots for the reindeer) before going to bed. In the morning, the stockings are full of small gifts, sweets and often an orange at the toe, and the cookie plate holds only crumbs.',
      image: {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Cookies_and_milk.jpg/1280px-Cookies_and_milk.jpg',
        credit: 'Photo: Carsten Schertzer from Santa Cruz, CA, United states / Wikimedia Commons, CC BY 2.0',
        alt: 'A glass of milk beside a stack of chocolate chip cookies',
      },
    },
    {
      slug: 'rockefeller-center-christmas-tree',
      title: 'Rockefeller Center Christmas Tree',
      kind: 'CELEBRATION',
      prevalence: 'REGIONAL',
      summary:
        'A giant tree towering over the ice rink in Midtown Manhattan, lit each year in a nationally televised ceremony.',
      description:
        'The tradition began in 1931, when construction workers building Rockefeller Center pooled their money for a small tree on the building site. The first official tree lighting followed in 1933, and today the tree, usually a Norway spruce donated by a family from the north-eastern states, stands over the famous skating rink from late November into January.\n\n' +
        'The lighting ceremony, broadcast on national television, is for many Americans the moment the season truly begins. Although it is a New York event, millions of visitors come to see it each year, and since 2007 the timber from the tree has been donated to Habitat for Humanity to help build homes.',
      image: {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Rockefeller_Center_Christmas_Tree.JPG/1280px-Rockefeller_Center_Christmas_Tree.JPG',
        credit: 'Photo: Ashoka Jegroo / Wikimedia Commons, CC BY-SA 3.0',
        alt: 'The lit Rockefeller Center Christmas tree with the golden Prometheus statue in front',
      },
    },
    {
      slug: 'us-christmas-light-displays',
      title: 'Neighbourhood Christmas Light Displays',
      kind: 'DECORATION',
      prevalence: 'NATIONAL',
      summary:
        'Houses, lawns and whole streets are covered with lights, and families drive around after dark to admire them.',
      description:
        'The first electrically lit Christmas tree was shown in New York in 1882 by Edward H. Johnson, a colleague of Thomas Edison, and outdoor lights became affordable for ordinary households in the mid-twentieth century. Today putting up lights is a family project in countless American neighbourhoods, from a single string around the porch to elaborate shows synchronised with music.\n\n' +
        'Some streets have become destinations in their own right, such as Dyker Heights in Brooklyn, where homeowners decorate on a spectacular scale. Taking an evening drive or walk to look at the lights, often with hot chocolate in hand, is a beloved family outing.',
      image: {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Dyker_Lights_%2862317%29.jpg/1280px-Dyker_Lights_%2862317%29.jpg',
        credit: 'Photo: Rhododendrites / Wikimedia Commons, CC BY-SA 4.0',
        alt: 'Trees wrapped in red lights in front of brightly decorated houses in Dyker Heights, Brooklyn',
      },
    },
    {
      slug: 'us-luminarias-farolitos',
      title: 'Luminarias and Farolitos',
      localName: 'Luminarias / Farolitos',
      kind: 'DECORATION',
      prevalence: 'REGIONAL',
      summary:
        'In New Mexico, rows of small paper-bag lanterns light walls, rooftops and paths on Christmas Eve.',
      description:
        'In New Mexico and parts of the American Southwest, Christmas Eve is lit by thousands of brown paper bags weighted with sand and holding a single candle. The custom has roots in Spanish colonial traditions of lighting small bonfires to guide the way to Midnight Mass and to welcome the Holy Family.\n\n' +
        'The names are a matter of local pride: in Santa Fe and northern New Mexico the paper lanterns are called farolitos (little lanterns) and "luminarias" means the small bonfires, while in Albuquerque and the south the bags themselves are called luminarias. On Christmas Eve, crowds stroll Santa Fe\'s Canyon Road among glowing farolitos and singing carollers.',
      image: {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Multicolored_luminarias_at_night.jpg/1280px-Multicolored_luminarias_at_night.jpg',
        credit: 'Photo: Grendelkhan / Wikimedia Commons, CC BY-SA 4.0',
        alt: 'Glowing paper-bag luminarias lining a front path at night',
      },
    },
    {
      slug: 'us-gingerbread-houses',
      title: 'Gingerbread Houses',
      kind: 'CUSTOM',
      prevalence: 'NATIONAL',
      summary:
        'Families build and decorate gingerbread houses with icing and sweets, a craft inherited from German baking traditions.',
      description:
        'Decorated gingerbread houses became popular in Germany in the nineteenth century, helped by the fairy tale of Hansel and Gretel, and German immigrants brought the craft to America. Today assembling a gingerbread house, from scratch or from a kit, is a favourite December activity for families, schools and office parties.\n\n' +
        'Icing "snow" glues the walls together, and gumdrops, peppermints and candy canes become roof tiles and garden paths. At the other end of the scale, bakers enter elaborate gingerbread villages and replicas of famous buildings in competitions and hotel lobby displays across the country.',
      image: {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Gingerbread_House_2025.jpg/1280px-Gingerbread_House_2025.jpg',
        credit: 'Photo: Louis174936 / Wikimedia Commons, CC BY-SA 4.0',
        alt: 'A small iced gingerbread house with a heart window and a gingerbread figure at the door',
      },
    },
  ],
  dishes: [
    {
      slug: 'us-glazed-christmas-ham',
      name: 'Glazed Christmas Ham',
      course: 'MAIN',
      description:
        'A whole bone-in ham baked with a shiny brown-sugar, mustard and orange glaze, the centrepiece of many Christmas dinners.',
      story:
        'While turkey dominates Thanksgiving, many American families choose a ham for Christmas dinner, a custom with roots in English and northern European feasts. Most hams sold in the US are already cured and fully cooked, so the cook\'s job is to warm the ham through and build up a sticky, caramelised glaze. Leftovers become sandwiches for days, and the bone flavours a pot of bean soup.',
      image: {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Glazed_Christmas_ham_with_orange_slices_1.jpg/1280px-Glazed_Christmas_ham_with_orange_slices_1.jpg',
        credit: 'Photo: Tim Dawson from Kaukapakapa, Auckland, New Zealand / Wikimedia Commons, CC BY-SA 2.0',
        alt: 'A glazed ham decorated with orange slices studded with cloves',
      },
      recipe: {
        servings: 12,
        prepMinutes: 20,
        cookMinutes: 120,
        difficulty: 'MEDIUM',
        ingredients: [
          { quantity: '3.5–4.5 kg (8–10 lb)', item: 'fully cooked bone-in ham (spiral-cut or whole)' },
          { quantity: '250 ml (1 cup)', item: 'water or apple juice, for the roasting tin' },
          { quantity: '200 g (1 cup, packed)', item: 'light brown sugar' },
          { quantity: '80 ml (⅓ cup)', item: 'honey or maple syrup' },
          { quantity: '3 tbsp', item: 'Dijon mustard' },
          { quantity: '80 ml (⅓ cup)', item: 'fresh orange juice, plus zest of 1 orange' },
          { quantity: '¼ tsp', item: 'ground cloves' },
          { quantity: '½ tsp', item: 'ground cinnamon' },
          { quantity: '1–2 (optional)', item: 'oranges, thinly sliced, and whole cloves for decoration' },
        ],
        steps: [
          'Take the ham out of the fridge an hour before cooking. Heat the oven to 160 °C (325 °F).',
          'If the ham has a rind, remove it, leaving a thin layer of fat, and score the fat in a diamond pattern.',
          'Place the ham cut-side down in a roasting tin, pour the water or juice around it and cover tightly with foil.',
          'Bake for about 12–15 minutes per 450 g (1 lb), roughly 1½–2 hours, until the centre reaches 60 °C (140 °F).',
          'Meanwhile simmer the brown sugar, honey, mustard, orange juice, zest and spices in a small pan for 3–4 minutes until syrupy.',
          'Remove the foil and raise the oven to 220 °C (425 °F). Brush the ham generously with glaze, pin on orange slices with cloves if you like, and return it to the oven.',
          'Bake for 15–20 minutes, brushing with more glaze every 5 minutes, until glossy and caramelised. Rest for 15 minutes before carving.',
        ],
        tips: 'Watch the glaze closely in the hot oven: the sugar can go from caramelised to burnt in a couple of minutes.',
      },
    },
    {
      slug: 'eggnog',
      name: 'Eggnog',
      course: 'DRINK',
      description:
        'A creamy, nutmeg-scented drink of milk, cream, sugar and eggs, served chilled and often spiked with bourbon, rum or brandy.',
      story:
        'Eggnog descends from British "posset" and other milk-and-egg drinks, and became a holiday favourite in the American colonies, where rum and later bourbon were easier to come by than the sherry or brandy used in England. Today cartons of eggnog fill supermarket shelves from November, but many families still make it from scratch for Christmas Eve or holiday parties. The cooked custard method below makes it safe to serve without raw eggs.',
      image: {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Glass_of_eggnog_with_cinnamon_01.jpg/1280px-Glass_of_eggnog_with_cinnamon_01.jpg',
        credit: 'Photo: Wheeler Cowperthwaite / Wikimedia Commons, CC BY 2.0',
        alt: 'A glass of eggnog dusted with nutmeg and topped with a cinnamon stick on a red cloth',
      },
      featured: true,
      recipe: {
        servings: 6,
        prepMinutes: 15,
        cookMinutes: 10,
        difficulty: 'EASY',
        ingredients: [
          { quantity: '6', item: 'egg yolks' },
          { quantity: '100 g (½ cup)', item: 'sugar' },
          { quantity: '500 ml (2 cups)', item: 'whole milk' },
          { quantity: '250 ml (1 cup)', item: 'heavy (double) cream' },
          { quantity: '½ tsp', item: 'freshly grated nutmeg, plus extra to serve' },
          { quantity: '¼ tsp', item: 'ground cinnamon' },
          { quantity: 'pinch', item: 'salt' },
          { quantity: '1 tsp', item: 'vanilla extract' },
          { quantity: '120 ml (½ cup, optional)', item: 'bourbon, dark rum or brandy' },
        ],
        steps: [
          'Whisk the egg yolks and sugar in a bowl until pale and thick.',
          'Heat the milk, nutmeg, cinnamon and salt in a saucepan until steaming but not boiling.',
          'Slowly pour the hot milk into the yolks, whisking constantly, then return everything to the pan.',
          'Cook over low heat, stirring constantly, until the custard thickens slightly and reaches 71 °C (160 °F). Do not let it boil.',
          'Remove from the heat and stir in the cream and vanilla, then the spirit if using.',
          'Strain into a jug, cover and chill for at least 3 hours. It will thicken as it cools.',
          'Stir well and serve in small glasses with a grating of nutmeg on top.',
        ],
        tips: 'For a lighter, frothier eggnog, whip 2 of the leftover egg whites with a spoonful of sugar to soft peaks and fold them in just before serving (only with pasteurised eggs).',
      },
    },
    {
      slug: 'us-christmas-sugar-cookies',
      name: 'Christmas Sugar Cookies',
      course: 'BAKED',
      description:
        'Buttery cut-out cookies in the shapes of stars, trees and bells, decorated with coloured icing and sprinkles.',
      story:
        'Baking and decorating cut-out cookies is a December ritual in many American homes, with roots in German, Dutch and Scandinavian Christmas baking. Families hold decorating afternoons, swap tins at "cookie exchange" parties, and of course leave a few on a plate for Santa on Christmas Eve.',
      image: {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Decorated_sugar_cookies_2.jpg/1280px-Decorated_sugar_cookies_2.jpg',
        credit: 'Photo: Julie Anne Workman / Wikimedia Commons, CC BY-SA 3.0',
        alt: 'Star- and heart-shaped sugar cookies with red, yellow and green icing and sprinkles',
      },
      recipe: {
        servings: 30,
        prepMinutes: 40,
        cookMinutes: 10,
        difficulty: 'EASY',
        ingredients: [
          { quantity: '375 g (3 cups)', item: 'plain (all-purpose) flour, plus extra for rolling' },
          { quantity: '1 tsp', item: 'baking powder' },
          { quantity: '½ tsp', item: 'salt' },
          { quantity: '225 g (1 cup)', item: 'unsalted butter, softened' },
          { quantity: '200 g (1 cup)', item: 'sugar' },
          { quantity: '1', item: 'large egg' },
          { quantity: '1½ tsp', item: 'vanilla extract' },
          { quantity: '2 tbsp', item: 'milk' },
          { quantity: '250 g (2 cups)', item: 'icing (powdered) sugar, for the icing' },
          { quantity: '3–4 tbsp', item: 'milk or water, for the icing' },
          { quantity: 'as needed', item: 'food colouring and sprinkles' },
        ],
        steps: [
          'Whisk the flour, baking powder and salt together.',
          'Beat the butter and sugar until light and fluffy, then beat in the egg, vanilla and milk.',
          'Mix in the flour on low speed until a soft dough forms. Divide in two, flatten into discs, wrap and chill for at least 1 hour.',
          'Heat the oven to 180 °C (350 °F) and line baking sheets with baking paper.',
          'Roll the dough on a floured surface to about 5 mm (¼ in) thick and cut out shapes. Re-roll the scraps once.',
          'Bake for 8–10 minutes until set and just turning golden at the edges. Cool on the tray for 5 minutes, then on a rack.',
          'Stir the icing sugar with enough milk to make a thick but spreadable icing, tint with food colouring, and decorate the cooled cookies. Add sprinkles before the icing sets.',
        ],
        tips: 'Chilled dough holds its shape much better in the oven; if the cut shapes feel soft, put the tray in the fridge for 10 minutes before baking.',
      },
    },
  ],
  greetings: [
    { language: 'English', phrase: 'Merry Christmas!', translation: 'Merry Christmas!' },
    { language: 'English', phrase: 'Happy holidays!', translation: 'Happy holidays! (an inclusive seasonal greeting)' },
    { language: 'Spanish', phrase: '¡Feliz Navidad!', translation: 'Merry Christmas!' },
  ],
  facts: [
    'Christmas became a federal holiday in the United States in 1870, under President Ulysses S. Grant.',
    'NORAD\'s "Santa tracker" began in 1955, after a newspaper advertisement misprinted a phone number and children called a military operations centre asking for Santa.',
    'The first electrically lit Christmas tree was displayed in New York City in 1882 by Edward H. Johnson, an associate of Thomas Edison.',
    'Since 2007, the lumber from the Rockefeller Center Christmas tree has been donated to Habitat for Humanity.',
  ],
  communityPosts: [
    {
      authorUsername: 'megan_burlington_vt',
      authorDisplayName: 'Megan',
      authorBio: 'Vermont mom of three, knitter, and keeper of the family stocking box.',
      city: 'Burlington, Vermont',
      category: 'story',
      title: 'The stockings my grandmother knitted',
      body:
        'In our family every new baby gets a hand-knitted stocking with their name worked into the top. My grandmother started it in the 1960s, my mother took over, and a few years ago I finally learned the pattern so I could make one for my youngest.\n\n' +
        'On Christmas Eve the kids line them up along the mantel in order of age, and they put out a plate of cookies, a glass of milk and a carrot "for Rudolph". My husband swears he does not eat the carrot.\n\n' +
        'There is always an orange in the toe, just as there was when my grandmother was a little girl, and the kids are allowed to open their stockings before we come downstairs for the big presents. It is the quietest, happiest half hour of the whole year.',
      images: [
        {
          url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Stockings_Hung_by_the_Fireplace_with_Care.jpg/1280px-Stockings_Hung_by_the_Fireplace_with_Care.jpg',
          credit: 'Photo: John Robinette / Wikimedia Commons, CC BY-SA 4.0',
          alt: 'Red Christmas stockings hanging from a white fireplace mantel',
        },
      ],
      comments: [
        {
          authorUsername: 'dana_columbus_oh',
          authorDisplayName: 'Dana',
          body: 'We do the orange in the toe too! I never knew where it came from until my aunt explained that oranges used to be a real treat in winter.',
        },
        {
          authorUsername: 'carlos_albuquerque',
          authorDisplayName: 'Carlos',
          body: 'What a beautiful thing to pass down. Four generations of stockings!',
        },
      ],
    },
    {
      authorUsername: 'carlos_albuquerque',
      authorDisplayName: 'Carlos',
      authorBio: 'Born and raised in the Rio Grande valley. Green chile on everything.',
      city: 'Albuquerque, New Mexico',
      category: 'tradition',
      title: 'Two hundred luminarias on Christmas Eve',
      body:
        'Every 24 December our whole street sets out luminarias. My dad is in charge of the sand, my sisters fold the tops of the paper bags, and the kids carry them out along the wall and the driveway. Last year we counted just over two hundred on our house alone.\n\n' +
        'Around sunset everybody comes out with long lighters and the street slowly starts to glow. Then we drive across town to Old Town to see the plaza and the church, and come home for tamales and posole with my grandma.\n\n' +
        'And yes, here in Albuquerque we call them luminarias. My cousins in Santa Fe insist on farolitos, and we have the same friendly argument every single year.',
      images: [
        {
          url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Multicolored_luminarias_at_night.jpg/1280px-Multicolored_luminarias_at_night.jpg',
          credit: 'Photo: Grendelkhan / Wikimedia Commons, CC BY-SA 4.0',
          alt: 'Paper-bag luminarias glowing along a garden path at night',
        },
      ],
      comments: [
        {
          authorUsername: 'megan_burlington_vt',
          authorDisplayName: 'Megan',
          body: 'This is on my bucket list. I would love to see a whole street lit up like that.',
        },
      ],
    },
  ],
};

export default unitedStates;
