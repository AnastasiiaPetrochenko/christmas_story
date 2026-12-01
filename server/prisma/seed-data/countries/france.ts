import type { SeedCountryProfile, SeedImage } from '../types.js';

const img = {
  cover: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Strasbourg_Christmas_market_%2851228458506%29.jpg/1280px-Strasbourg_Christmas_market_%2851228458506%29.jpg',
    credit: 'Photo: Jorge Franganillo / Wikimedia Commons, CC BY 2.0',
    alt: 'Strasbourg Christmas market stalls and lit half-timbered houses at dusk',
  },
  reveillon: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Plateau_de_fruits_de_mer_001.jpg/1280px-Plateau_de_fruits_de_mer_001.jpg',
    credit: 'Photo: Arnaud 25 / Wikimedia Commons, CC BY-SA 4.0',
    alt: 'A seafood platter with oysters, prawns and whelks',
  },
  santons: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Cr%C3%A8che_santons_Marcel_Carbonel.jpg/1280px-Cr%C3%A8che_santons_Marcel_Carbonel.jpg',
    credit: 'Photo: Philippe Renoux-Carbonel / Wikimedia Commons, CC BY-SA 3.0',
    alt: 'A Provençal crèche with painted clay santons in a miniature village',
  },
  treizeDesserts: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Treize_desserts_en_Provence.jpg/1280px-Treize_desserts_en_Provence.jpg',
    credit: 'Photo: iamericat / Wikimedia Commons, CC BY 2.0',
    alt: 'The thirteen desserts of Provence laid out on a festive tablecloth',
  },
  galette: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Galette_des_rois_2013.jpg/1280px-Galette_des_rois_2013.jpg',
    credit: 'Photo: Lionel Allorge / Wikimedia Commons, CC BY-SA 3.0',
    alt: 'A golden puff-pastry galette des rois with a scored spiral pattern',
  },
  strasbourg: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Christmas_market%2C_Strasbourg_%285227396364%29.jpg/1280px-Christmas_market%2C_Strasbourg_%285227396364%29.jpg',
    credit: 'Photo: francois from Strasbourg, France / Wikimedia Commons, CC BY 2.0',
    alt: 'The giant Christmas tree on Place Kléber, Strasbourg, at night',
  },
  buche: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/B%C3%BBche_de_No%C3%ABl_chocolat_framboise_maison.jpg/1280px-B%C3%BBche_de_No%C3%ABl_chocolat_framboise_maison.jpg',
    credit: 'Photo: Jebulon / Wikimedia Commons, CC0',
    alt: 'A homemade chocolate bûche de Noël with festive decorations',
  },
  pompe: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Pompe_%C3%A0_l%27huile_.jpg/1280px-Pompe_%C3%A0_l%27huile_.jpg',
    credit: 'Photo: Thierry Tamisier / Wikimedia Commons, CC BY-SA 4.0',
    alt: 'Flat Provençal pompes à l\'huile with slashed tops',
  },
  bredele: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Bredele_7.jpg/1280px-Bredele_7.jpg',
    credit: 'Photo: Stéphane Friedelmeyer / Wikimedia Commons, CC BY-SA 4.0',
    alt: 'Piped Alsatian bredele cookies topped with glacé cherries',
  },
} satisfies Record<string, SeedImage>;

const france: SeedCountryProfile = {
  iso2: 'FR',
  slug: 'france',
  tagline: 'A midnight feast, a chocolate yule log and a king\'s cake for Epiphany',
  summary:
    'In France, Noël is above all a celebration of the table. Families gather for the réveillon, a long, elegant dinner on Christmas Eve that may include oysters, foie gras, smoked salmon and roast poultry, and ends with the bûche de Noël, a rolled cake shaped like a yule log. Children leave their shoes by the fireplace or the tree for Père Noël, and many attend midnight Mass.\n\nRegional traditions are especially rich. Provence has its clay santon figures and the thirteen desserts of Christmas Eve, while Alsace — with Strasbourg\'s centuries-old Christkindelsmärik — shares many Germanic customs such as Advent wreaths and bredele cookies. The season ends in January with the galette des rois, a puff-pastry cake hiding a small charm that crowns a king or queen for the day.',
  celebrationDates: '24–25 December (Epiphany galette in January)',
  celebrationOverview:
    'Christmas Eve is the main event. The réveillon (from réveiller, "to wake up", because it was originally eaten after midnight Mass) is now usually a late dinner on 24 December, served in many courses with Champagne. Many families still attend midnight Mass, though in many parishes it is now held earlier in the evening. Children put their shoes or slippers by the fireplace or under the tree, and Père Noël fills them overnight; in many homes presents are opened on Christmas morning, in others after dinner on the 24th.\n\nChristmas Day (25 December) is a public holiday with a long family lunch; in Alsace and Moselle, which kept parts of their pre-1918 local law, 26 December is also a holiday. A second réveillon, the Saint-Sylvestre, celebrates New Year\'s Eve, and throughout January — particularly on or around Epiphany — the galette des rois is shared at home, at school and at work.',
  decorationsOverview:
    'Most homes have a sapin de Noël decorated with lights, baubles and garlands, and many set up a crèche (nativity scene), which is especially important in Provence, where it is filled with colourful clay santons depicting village life. Towns and cities hang illuminations in the streets — the lights on the Champs-Élysées in Paris are switched on each year in late November — and department store windows are famous for their animated displays. Alsace is renowned for its Christmas markets, its Advent wreaths and the lavish decorations of towns such as Strasbourg, Colmar and Kaysersberg.',
  cover: img.cover,
  traditions: [
    {
      slug: 'france-reveillon',
      title: 'Le réveillon de Noël',
      localName: 'Le réveillon',
      kind: 'CELEBRATION',
      prevalence: 'NATIONAL',
      summary: 'A long, festive Christmas Eve dinner, traditionally linked to midnight Mass, shared with family and Champagne.',
      description:
        'The word réveillon comes from réveiller, "to wake up" or "revive", because the meal was originally eaten after returning from midnight Mass, breaking the day\'s fast. Today it is usually a late, leisurely dinner on 24 December. Typical dishes include oysters and other seafood, foie gras with toasted brioche or gingerbread, smoked salmon, and roast capon, turkey with chestnuts or other poultry, followed by cheese and the bûche de Noël.\n\nMenus differ by region and family: in Burgundy there might be escargots, in Provence the "gros souper" and the thirteen desserts, in Alsace roast goose. What they share is the sense of occasion — the best tableware, children allowed to stay up late, and many hours at the table.',
      image: img.reveillon,
    },
    {
      slug: 'provence-creche-santons',
      title: 'The Provençal crèche and santons',
      localName: 'Santons de Provence',
      kind: 'DECORATION',
      prevalence: 'REGIONAL',
      summary: 'Small hand-painted clay figures turn the Provençal nativity into a whole village, from the baker to the shepherd.',
      description:
        'Santons — from the Provençal santoun, "little saint" — are small figures of painted clay. They became popular in Marseille around the end of the eighteenth century, when churches were closed during the French Revolution and families began to set up nativity scenes at home; the craftsman Jean-Louis Lagnel is often credited with making the first moulded clay santons. A santon fair has been held in Marseille since the early nineteenth century.\n\nA Provençal crèche shows far more than the Holy Family: the village comes to the stable, with the miller, the baker, the fishwife, the knife-grinder, the shepherd with his lamb and the "ravi", a simple man raising his arms in delight. Families add a figure or two each year, and the crèche is traditionally kept until Candlemas on 2 February.',
      image: img.santons,
    },
    {
      slug: 'provence-thirteen-desserts',
      title: 'The thirteen desserts',
      localName: 'Les treize desserts',
      kind: 'CUSTOM',
      prevalence: 'REGIONAL',
      summary: 'In Provence, thirteen sweets — said to stand for Christ and the twelve apostles — end the Christmas Eve "gros souper".',
      description:
        'On Christmas Eve in Provence, the "gros souper" (great supper) is a meatless meal served on a table laid with three white tablecloths and three candles, with sprouted wheat in saucers as a sign of renewal. It ends with the thirteen desserts, which stay on the table for three days. The number is usually explained as Christ and the twelve apostles.\n\nThe list varies between towns and families, but usually includes the "four beggars" (dried figs, raisins, almonds and walnuts or hazelnuts, representing the mendicant religious orders), white and dark nougat, fresh and candied fruit, quince paste, calissons, and the pompe à l\'huile — an olive-oil bread that, by tradition, should be broken by hand rather than cut. Everyone is meant to taste each of the thirteen for good luck in the year ahead.',
      image: img.treizeDesserts,
    },
    {
      slug: 'france-galette-des-rois',
      title: 'Galette des rois at Epiphany',
      localName: 'La galette des rois',
      kind: 'CUSTOM',
      prevalence: 'NATIONAL',
      summary: 'In January the French share a "kings\' cake" with a hidden charm; whoever finds it is crowned king or queen.',
      description:
        'Epiphany, celebrating the visit of the Three Kings, is marked in France by "tirer les rois" — "drawing the kings". A cake is cut into as many portions as there are guests (traditionally plus one, "la part du pauvre", for a poor visitor). The youngest person goes under the table and calls out who receives each slice, so nobody can cheat. Whoever finds the fève — originally a dried bean, now usually a small porcelain figurine — wears the golden paper crown and chooses a partner.\n\nIn the north and in Paris the cake is a puff-pastry galette filled with frangipane, while in the south it is a brioche ring decorated with candied fruit, the gâteau des rois. Bakeries sell them all through January, and collecting the fèves is a popular hobby.',
      image: img.galette,
    },
    {
      slug: 'alsace-christmas-markets',
      title: 'Alsace Christmas markets',
      localName: 'Christkindelsmärik',
      kind: 'CELEBRATION',
      prevalence: 'REGIONAL',
      summary: 'Strasbourg, the self-styled "Capital of Christmas", has held a Christmas market since 1570.',
      description:
        'Strasbourg\'s Christkindelsmärik ("market of the Christ Child") dates back to 1570, making it one of the oldest Christmas markets in France. Each Advent hundreds of wooden chalets fill the squares around the cathedral and the old town, and a giant Christmas tree is raised on Place Kléber. Visitors come for vin chaud, bredele cookies, pain d\'épices, bretzels and handmade decorations.\n\nAcross Alsace, towns such as Colmar, Kaysersberg, Riquewihr and Obernai hold their own markets, and half-timbered houses are hung with garlands, lights and figures. Many customs here — the Advent wreath, the Christkindel and the evening visit of the Hans Trapp, a dark companion figure — reflect the region\'s shared history with the German-speaking world.',
      image: img.strasbourg,
    },
  ],
  dishes: [
    {
      slug: 'buche-de-noel',
      name: 'Yule log cake',
      localName: 'Bûche de Noël',
      course: 'DESSERT',
      description: 'A rolled sponge cake filled and covered with chocolate cream, scored to look like the bark of a log.',
      story:
        'The bûche de Noël recalls the old custom of burning a large yule log in the hearth on Christmas Eve, a log that was meant to burn through the holidays and whose ashes were kept for luck. As big open fireplaces disappeared from homes, pastry chefs in the nineteenth century turned the log into a cake. Today it is the classic end to the French Christmas meal, from homemade chocolate rolls decorated with meringue mushrooms to elaborate frozen versions created each year by famous pâtissiers.',
      image: img.buche,
      featured: true,
      recipe: {
        servings: 8,
        prepMinutes: 45,
        cookMinutes: 12,
        difficulty: 'MEDIUM',
        ingredients: [
          { quantity: '4', item: 'eggs, separated' },
          { quantity: '100 g (½ cup)', item: 'caster sugar' },
          { quantity: '70 g (½ cup + 1 tbsp)', item: 'plain flour' },
          { quantity: '20 g (3 tbsp)', item: 'unsweetened cocoa powder' },
          { quantity: '1 pinch', item: 'salt' },
          { quantity: '200 g (7 oz)', item: 'dark chocolate (60–70%), chopped' },
          { quantity: '300 ml (1¼ cups)', item: 'whipping cream (30–35% fat)' },
          { quantity: '30 g (2 tbsp)', item: 'butter' },
          { quantity: '3 tbsp', item: 'sugar syrup or orange juice, for brushing (optional)' },
          { quantity: 'to decorate', item: 'icing sugar, meringue mushrooms or holly sprigs' },
        ],
        steps: [
          'Heat the oven to 200 °C (400 °F) and line a 30 × 40 cm baking tray with baking paper.',
          'Whisk the egg yolks with 70 g of the sugar until pale and thick. Whisk the whites with the salt to soft peaks, add the remaining sugar and whisk to firm, glossy peaks.',
          'Fold a third of the whites into the yolks, then sift over the flour and cocoa and fold in gently with the rest of the whites.',
          'Spread evenly on the tray and bake for 8–10 minutes until springy. Turn out onto a clean tea towel, peel off the paper and roll up loosely from the short side with the towel inside. Leave to cool rolled.',
          'For the ganache, bring the cream to a simmer, pour over the chocolate, wait 2 minutes and stir until smooth; stir in the butter. Leave to cool until thick and spreadable (about 1 hour at room temperature, or chill briefly).',
          'Unroll the sponge, brush with syrup if using, spread with a third of the ganache and roll up tightly without the towel.',
          'Cut a short diagonal slice from one end and set it against the side as a branch. Cover the log with the remaining ganache and drag a fork along it to create bark lines. Chill for at least 2 hours, then dust with icing sugar "snow" and decorate before serving.',
        ],
        tips: 'Rolling the sponge while it is still warm prevents cracking. For a lighter filling, use whipped cream flavoured with chestnut purée (crème de marrons) inside and ganache only on the outside.',
      },
    },
    {
      slug: 'galette-des-rois',
      name: 'Kings\' cake',
      localName: 'Galette des rois',
      course: 'BAKED',
      description: 'Two layers of golden puff pastry filled with almond frangipane, hiding a small fève for the lucky finder.',
      story:
        'The frangipane galette is the Epiphany cake of Paris and northern France. Its shiny top is scored with patterns of leaves, sunbursts or lattices, and it is sold with a paper crown. Whoever finds the fève becomes king or queen for the day — and, by custom, is expected to provide the next galette.',
      image: img.galette,
      recipe: {
        servings: 8,
        prepMinutes: 30,
        cookMinutes: 35,
        difficulty: 'MEDIUM',
        ingredients: [
          { quantity: '2 sheets (about 230 g each)', item: 'ready-rolled all-butter puff pastry, round' },
          { quantity: '100 g (7 tbsp)', item: 'soft unsalted butter' },
          { quantity: '100 g (½ cup)', item: 'caster sugar' },
          { quantity: '2', item: 'eggs' },
          { quantity: '120 g (1¼ cups)', item: 'ground almonds' },
          { quantity: '1 tbsp', item: 'plain flour or cornflour' },
          { quantity: '1 tbsp', item: 'dark rum or ½ tsp almond extract (optional)' },
          { quantity: '1', item: 'egg yolk + 1 tbsp milk, for glazing' },
          { quantity: '1', item: 'fève (porcelain charm or a dried bean)' },
          { quantity: '2 tbsp', item: 'sugar syrup (optional, for shine)' },
        ],
        steps: [
          'Beat the butter and sugar until creamy, then beat in the eggs one at a time. Stir in the ground almonds, flour and rum to make the frangipane. Chill for 20 minutes.',
          'Lay one pastry circle on a lined baking tray. Spread the frangipane in the centre, leaving a 2–3 cm border, and press the fève into the filling near the edge (so it is less likely to be cut).',
          'Brush the border with water, cover with the second circle and press the edges firmly to seal. Chill for 30 minutes.',
          'Heat the oven to 200 °C (400 °F). Brush the top with the egg-yolk glaze, avoiding the edges, and score a pattern with the back of a knife. Make a small hole in the centre for steam.',
          'Bake for 10 minutes, then lower the heat to 180 °C (350 °F) and bake for another 20–25 minutes until deep golden and well risen.',
          'Brush with sugar syrup as soon as it comes out of the oven for a glossy finish. Serve warm with a paper crown.',
        ],
        tips: 'Tell guests there is a charm inside — and if you use a porcelain fève, warn children to eat carefully.',
      },
    },
    {
      slug: 'pompe-a-l-huile',
      name: 'Provençal olive-oil bread',
      localName: 'Pompe à l\'huile',
      course: 'BAKED',
      description: 'A flat, slightly sweet brioche-like bread made with olive oil and orange-flower water, one of the thirteen desserts.',
      story:
        'The pompe à l\'huile (also called gibassier in some places) is one of the centrepieces of the thirteen desserts in Provence. Its name is often linked to the olive mills — "pomper l\'huile" — and it is flavoured with orange-flower water and sometimes orange zest or anise. Tradition says it must be torn by hand, never cut with a knife, so as not to risk bad luck for the coming year.',
      image: img.pompe,
    },
    {
      slug: 'alsace-bredele',
      name: 'Alsatian Christmas cookies',
      localName: 'Bredele',
      course: 'BAKED',
      description: 'Small butter, spice, anise and almond biscuits baked in dozens of shapes throughout Advent in Alsace.',
      story:
        'Baking bredele (also spelled bredala) is one of the great rituals of Advent in Alsace. Families make several varieties at once — butter cookies cut into stars and hearts, cinnamon stars (Zimtsterne), anise bredele (Anisbredele) with their little "feet", and coconut or almond macaroons — and store them in tins to offer to visitors, hang on the tree or give as gifts.',
      image: img.bredele,
    },
  ],
  greetings: [
    {
      language: 'French',
      phrase: 'Joyeux Noël !',
      translation: 'Merry Christmas!',
    },
    {
      language: 'French',
      phrase: 'Joyeux Noël et bonne année !',
      translation: 'Merry Christmas and happy New Year!',
    },
    {
      language: 'Breton',
      phrase: 'Nedeleg laouen !',
      translation: 'Merry Christmas! (in the Celtic language of Brittany)',
    },
  ],
  facts: [
    'Strasbourg\'s Christmas market, the Christkindelsmärik, dates back to 1570 and is one of the oldest in France.',
    'Since 1962 the French postal service has run a "Père Noël" secretariat that replies to children\'s letters addressed to Father Christmas.',
    'Provence\'s thirteen desserts are traditionally said to represent Christ and the twelve apostles.',
    'In Alsace and Moselle, 26 December is a public holiday — a legacy of local laws kept from the period when the region was part of Germany.',
  ],
  communityPosts: [
    {
      authorUsername: 'claire_aix',
      authorDisplayName: 'Claire',
      authorBio: 'Born and raised in Aix-en-Provence. I bake, I garden, and I never cut the pompe with a knife.',
      city: 'Aix-en-Provence',
      category: 'family-celebration',
      title: 'Three tablecloths, three candles, thirteen desserts',
      body:
        'At my grandparents\' house near Aix, Christmas Eve always followed the same order. On 4 December, Saint Barbara\'s Day, we sowed wheat on wet cotton in three saucers; by Christmas it was green and tall and went on the table. On the 24th my grandmother laid three white tablecloths, one on top of another, and lit three candles.\n\nThe gros souper itself was simple — cardoons, cod, vegetables — but then came the thirteen desserts, and we children were allowed to taste them all. My job was to count them: the four "mendiants", the two nougats, quince paste, dates, mandarins, calissons, the pompe à l\'huile… We usually reached fourteen and had to argue about which one did not count.\n\nI now host Christmas in Marseille, and I still do the wheat and the three tablecloths. My children count the desserts, and they argue just as we did.',
      images: [img.treizeDesserts],
      comments: [
        {
          authorUsername: 'mathieu_nice',
          authorDisplayName: 'Mathieu',
          body: 'The Saint Barbara wheat! My grandmother used to say that if it grew well, the harvest would be good.',
        },
      ],
    },
    {
      authorUsername: 'julien_strasbourg',
      authorDisplayName: 'Julien',
      authorBio: 'Strasbourg native, history teacher and enthusiastic bredele baker.',
      city: 'Strasbourg',
      category: 'food',
      title: 'Seven kinds of bredele before the first Advent',
      body:
        'In our family the bredele marathon happens the weekend before the first Sunday of Advent. My mother has a rule — at least seven varieties — and a recipe notebook in a mixture of French and Alsatian, written by her own mother. We make butterbredele cut into stars and fir trees, Anisbredele that have to dry overnight to get their little feet, cinnamon stars, Spritz pressed through the old metal machine and coconut macaroons.\n\nThe kitchen smells of butter, anise and cinnamon for two days. Then the cookies go into tins that each have their own place on the shelf, and woe to whoever mixes them up.\n\nThroughout Advent, every visitor is offered a little plate of bredele and a glass of something warm. When I walk through the Christmas market after work, I often think ours are better — but I never say it out loud!',
      images: [img.bredele],
      comments: [
        {
          authorUsername: 'claire_aix',
          authorDisplayName: 'Claire',
          body: 'Seven varieties is serious dedication! Would you share the Anisbredele trick for the little feet?',
        },
        {
          authorUsername: 'mathieu_nice',
          authorDisplayName: 'Mathieu',
          body: 'Tins with assigned places — my mother would get along very well with yours.',
        },
      ],
    },
  ],
};

export default france;
