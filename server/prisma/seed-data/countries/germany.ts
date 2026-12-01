import type { SeedCountryProfile, SeedImage } from '../types.js';

const img = {
  cover: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Striezelmarkt_2009_00950.jpg/1280px-Striezelmarkt_2009_00950.jpg',
    credit: 'Photo: LH DD/Dittrich / Wikimedia Commons, CC BY-SA 3.0',
    alt: 'Dresden\'s Striezelmarkt lit up at dusk on the Altmarkt square',
  },
  adventWreath: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/2023_Adventskranz_5.jpg/1280px-2023_Adventskranz_5.jpg',
    credit: 'Photo: Burkhard Mücke / Wikimedia Commons, CC BY 4.0',
    alt: 'An Advent wreath of fir, pine cones and dried orange with four red candles',
  },
  market: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Christkindlesmarkt_N%C3%BCrnberg_Fleischbr%C3%BCcke_%28retuschiert%29.jpg/1280px-Christkindlesmarkt_N%C3%BCrnberg_Fleischbr%C3%BCcke_%28retuschiert%29.jpg',
    credit: 'Photo: Max Schrader, retouched by MagentaGreen / Wikimedia Commons, CC BY-SA 2.5',
    alt: 'Crowds in a festively lit Nuremberg street during the Christkindlesmarkt',
  },
  nikolaus: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Nikolausstiefel_2.jpg/500px-Nikolausstiefel_2.jpg',
    credit: 'Photo: HerzenSterneBrezeln / Wikimedia Commons, CC BY-SA 4.0',
    alt: 'A boot filled with an apple, a mandarin, nuts and a chocolate St Nicholas',
  },
  erzgebirge: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Schwibbogen_aus_Johanngeorgenstadt_20170319_124207.jpg/1280px-Schwibbogen_aus_Johanngeorgenstadt_20170319_124207.jpg',
    credit: 'Photo: Bergleute / Wikimedia Commons, CC BY-SA 4.0',
    alt: 'A carved wooden Schwibbogen candle arch from the Ore Mountains showing miners',
  },
  tree: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Neozoons_Weihnachtsbaum_2011.jpg/1280px-Neozoons_Weihnachtsbaum_2011.jpg',
    credit: 'Photo: Neozoon / Wikimedia Commons, CC BY-SA 3.0',
    alt: 'A Christmas tree decorated with candles and silver ornaments in a living room',
  },
  stollen: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Stollen-Dresdner_Christstollen.jpg/1280px-Stollen-Dresdner_Christstollen.jpg',
    credit: 'Photo: Gürgi / Wikimedia Commons, Public domain',
    alt: 'A sliced, sugar-dusted Dresden Christstollen in front of its tin',
  },
  lebkuchen: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/N%C3%BCrnberger_Lebkuchen.jpg/1280px-N%C3%BCrnberger_Lebkuchen.jpg',
    credit: 'Photo: Leon Brocard / Wikimedia Commons, CC BY 2.0',
    alt: 'Glazed and chocolate-coated Nuremberg Lebkuchen decorated with almonds',
  },
  gluehwein: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Gl%C3%BChwein_Weinnachtsmarkt_OS.JPG/1280px-Gl%C3%BChwein_Weinnachtsmarkt_OS.JPG',
    credit: 'Photo: Basotxerri / Wikimedia Commons, CC BY-SA 4.0',
    alt: 'Steaming mugs of Glühwein at a Christmas market stall',
  },
  goose: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Christmas_goose_%28Weihnachtsgans%29.jpg/960px-Christmas_goose_%28Weihnachtsgans%29.jpg',
    credit: 'Photo: Jürgen Howaldt / Wikimedia Commons, CC BY-SA 2.0 de',
    alt: 'A whole roast Christmas goose on a festively set table',
  },
} satisfies Record<string, SeedImage>;

const germany: SeedCountryProfile = {
  iso2: 'DE',
  slug: 'germany',
  tagline: 'Candlelit Advent, market stalls in the snow and the scent of Stollen',
  summary:
    'Germany gave the world many of the Christmas customs it now takes for granted — the decorated fir tree, the Advent wreath and calendar, and the Christmas market. In Germany itself the season stretches across four weeks of Advent, filled with candlelight, baking, mulled wine with friends and St Nicholas filling children\'s boots on 6 December.\n\nThe celebration itself peaks on Heiligabend, Christmas Eve, when the tree is lit and presents are exchanged, followed by two public holidays devoted to family, church and generous meals. Regional traditions are strong: wooden smokers and candle arches from the Ore Mountains, Nuremberg gingerbread, Dresden Stollen and many local versions of who brings the gifts.',
  celebrationDates: '24–26 December (Advent from late November)',
  celebrationOverview:
    'Advent begins on the fourth Sunday before Christmas, and with it the lighting of the Advent wreath, the opening of calendar doors, cookie baking (Plätzchenbacken) and evenings at the Christmas market. On 6 December children find sweets, nuts and small gifts left by St Nicholas in boots they put out the night before.\n\nOn 24 December shops close around midday and families gather at home. Many attend an afternoon or evening church service, often with a children\'s nativity play, and the Bescherung — the giving of presents under the candlelit tree — follows in the evening. Depending on the region and family, the gifts come from the Christkind (the Christ Child, more common in the south and west) or the Weihnachtsmann (Father Christmas). Supper on Christmas Eve is often deliberately simple, such as potato salad with sausages, while 25 and 26 December, both public holidays, bring festive meals like roast goose and visits to relatives.',
  decorationsOverview:
    'The Christmas tree (Weihnachtsbaum or Tannenbaum) is usually put up and decorated shortly before or on Christmas Eve itself, with glass baubles, straw stars, tinsel and lights, and in some families still with real candles. Homes have an Advent wreath with four candles, Advent calendars, paper or wooden stars in the windows, and — especially in Saxony — illuminated wooden candle arches (Schwibbögen), Christmas pyramids, nutcrackers and incense smokers from the Ore Mountains. Town centres are lit with fairy lights, and almost every town has its own Christmas market.',
  cover: img.cover,
  traditions: [
    {
      slug: 'germany-advent-wreath-calendar',
      title: 'Advent wreath and Advent calendar',
      localName: 'Adventskranz und Adventskalender',
      kind: 'DECORATION',
      prevalence: 'NATIONAL',
      summary: 'Four candles lit one Sunday at a time and 24 little doors count down the days to Christmas.',
      description:
        'The Advent wreath is credited to the Hamburg theologian Johann Hinrich Wichern, who in 1839 hung a wooden cartwheel with candles in the home he ran for poor children, lighting one more candle each day of Advent. The idea was later simplified to a wreath of evergreen branches with four candles, one lit on each Sunday of Advent. Today almost every German home, church and school has one.\n\nThe Advent calendar also has German roots. Families in the nineteenth century marked the days by chalk lines on a door or by hanging pictures, and printed calendars appeared in the early twentieth century; the publisher Gerhard Lang is often credited with the first commercially printed versions. Modern calendars range from chocolate-filled cardboard to homemade ones with 24 small bags or socks.',
      image: img.adventWreath,
    },
    {
      slug: 'germany-christmas-markets',
      title: 'Christmas markets',
      localName: 'Weihnachtsmarkt / Christkindlmarkt',
      kind: 'CELEBRATION',
      prevalence: 'NATIONAL',
      summary: 'Wooden stalls, mulled wine, roasted almonds and handmade crafts fill town squares throughout Advent.',
      description:
        'Christmas markets grew out of late-medieval winter markets where townspeople could buy supplies for the holidays. Dresden\'s Striezelmarkt, first recorded in 1434, is often called one of the oldest in Germany, and Nuremberg\'s Christkindlesmarkt is opened each year by the "Christkind", a young woman in gold and white who recites a prologue from the balcony of the Church of Our Lady.\n\nToday markets open in late November and run until shortly before Christmas, selling wooden toys, candles, ornaments, Lebkuchen, roasted almonds, bratwurst and steaming mugs of Glühwein. For many Germans the market is primarily a social ritual — a place to meet colleagues and friends after work in the cold and the lights.',
      image: img.market,
    },
    {
      slug: 'germany-nikolaustag',
      title: 'St Nicholas Day',
      localName: 'Nikolaustag',
      kind: 'FOLKLORE',
      prevalence: 'NATIONAL',
      summary: 'On the night before 6 December children polish their boots and leave them out for St Nicholas to fill.',
      description:
        'St Nicholas, a fourth-century bishop of Myra known for his secret generosity, is honoured on 6 December. The evening before, children clean their boots and set them outside the door; in the morning they find them filled with nuts, mandarins, chocolate and small presents. In some places Nikolaus visits kindergartens and homes in person, with a long beard, bishop\'s mitre and staff, and asks the children whether they have been good, sometimes reading from a golden book.\n\nIn parts of southern Germany and the Alpine region he is accompanied by a darker figure — Knecht Ruprecht, Krampus or Belsnickel — who traditionally threatened naughty children with a switch. Today the scary companion has largely disappeared from family celebrations, while Krampus runs remain a regional spectacle in Bavaria.',
      image: img.nikolaus,
    },
    {
      slug: 'germany-erzgebirge-wooden-decorations',
      title: 'Ore Mountains woodcraft',
      localName: 'Erzgebirgische Volkskunst',
      kind: 'DECORATION',
      prevalence: 'REGIONAL',
      summary: 'Candle arches, nutcrackers, incense smokers and turning pyramids carved in the Ore Mountains of Saxony.',
      description:
        'When the silver and tin mines of the Erzgebirge (Ore Mountains) on the border of Saxony and Bohemia declined, many miners and their families turned to woodworking. Their Christmas pieces carry the memory of mining life: the Schwibbogen, a candle arch said to recall the arched entrance of a mine tunnel, is placed in windows so that light shines out into the dark; angel and miner figures stand for light and work; and nutcrackers are often dressed as soldiers, kings or foresters.\n\nOther favourites include the Räuchermann, a little wooden figure that puffs out the smoke of an incense cone, and the Weihnachtspyramide, a tiered carousel turned by the warm air rising from candles. Towns such as Seiffen remain centres of the craft, and giant pyramids stand in market squares across Saxony during Advent.',
      image: img.erzgebirge,
    },
    {
      slug: 'germany-christmas-tree',
      title: 'The Christmas tree',
      localName: 'Weihnachtsbaum / Tannenbaum',
      kind: 'CUSTOM',
      prevalence: 'NATIONAL',
      summary: 'Decorated evergreen trees became a Christmas custom in German-speaking lands and spread from there around the world.',
      description:
        'Evergreen branches were used to decorate homes and guild halls in winter long before the Christmas tree as we know it. One frequently cited early record, from Strasbourg in 1605, describes fir trees set up in homes at Christmas and decorated with paper roses, apples, wafers and sugar. Over the following centuries the custom spread from the Protestant upper and middle classes to the whole population, and in the nineteenth century German emigrants and royal families helped carry it to Britain, North America and beyond.\n\nIn Germany the tree is still traditionally brought into the house and decorated close to Christmas — often on 24 December — and stays up until early January. Glass baubles, first blown in the Thuringian town of Lauscha in the nineteenth century, remain a classic ornament.',
      image: img.tree,
    },
  ],
  dishes: [
    {
      slug: 'christstollen',
      name: 'Christmas Stollen',
      localName: 'Christstollen',
      course: 'BAKED',
      description: 'A dense, buttery yeast loaf studded with rum-soaked raisins, candied peel and almonds, covered in a thick coat of icing sugar.',
      story:
        'Stollen has been baked in Saxony for centuries; its shape, wrapped in white sugar, is often said to represent the Christ Child in swaddling clothes. Dresden is its most famous home — "Dresdner Christstollen" is a protected designation — and the city celebrates with a Stollenfest featuring a giant Stollen. Families bake it in November or early December and let it rest for a couple of weeks, so the flavours mature before it is sliced during Advent.',
      image: img.stollen,
      featured: true,
      recipe: {
        servings: 16,
        prepMinutes: 45,
        cookMinutes: 60,
        difficulty: 'HARD',
        ingredients: [
          { quantity: '250 g (1⅔ cups)', item: 'raisins' },
          { quantity: '100 g (⅔ cup)', item: 'mixed candied orange and lemon peel, finely diced' },
          { quantity: '75 ml (5 tbsp)', item: 'dark rum' },
          { quantity: '500 g (4 cups)', item: 'plain flour' },
          { quantity: '21 g', item: 'fresh yeast (or 7 g / 2¼ tsp dried yeast)' },
          { quantity: '150 ml (⅔ cup)', item: 'lukewarm milk' },
          { quantity: '75 g (⅓ cup)', item: 'sugar' },
          { quantity: '1 tsp', item: 'salt' },
          { quantity: '1 tsp', item: 'grated lemon zest' },
          { quantity: '½ tsp each', item: 'ground cardamom and nutmeg' },
          { quantity: '250 g (1 cup + 2 tbsp)', item: 'soft unsalted butter' },
          { quantity: '100 g (⅔ cup)', item: 'blanched almonds, chopped' },
          { quantity: '100 g (7 tbsp)', item: 'melted butter, for brushing' },
          { quantity: '100 g (¾ cup)', item: 'icing (powdered) sugar' },
        ],
        steps: [
          'The day before, mix the raisins and candied peel with the rum, cover and leave to soak overnight.',
          'Crumble the yeast into the lukewarm milk with 1 tsp of the sugar and 3 tbsp of the flour. Leave in a warm place for 15 minutes until foamy.',
          'In a large bowl combine the remaining flour, sugar, salt, lemon zest and spices. Add the yeast mixture and the soft butter and knead for about 10 minutes to a smooth, firm dough.',
          'Knead in the soaked fruit and the almonds on a lightly floured surface just until evenly distributed. Cover and leave to rise in a warm place for 1–1½ hours (it will rise only moderately).',
          'Shape the dough into an oval about 30 cm long, press a groove lengthwise along the centre with a rolling pin and fold one side over, to give the classic Stollen shape. Place on a lined baking sheet and leave to rise for 30 minutes. Heat the oven to 180 °C (350 °F).',
          'Bake for 50–60 minutes until deep golden; cover with foil if it browns too quickly. Pick off any raisins burning on the surface.',
          'While still hot, brush generously with the melted butter several times, then dust thickly with icing sugar. When cool, dust again, wrap tightly in foil and store in a cool place for 1–3 weeks before slicing.',
        ],
        tips: 'Stollen improves with age: wrapped well, it keeps for several weeks. A rope of marzipan pressed into the fold before baking makes a popular "Marzipanstollen".',
      },
    },
    {
      slug: 'nuernberger-lebkuchen',
      name: 'Nuremberg-style gingerbread',
      localName: 'Lebkuchen',
      course: 'BAKED',
      description: 'Soft, richly spiced cookies made with honey, nuts and candied peel, baked on thin wafers and glazed or dipped in chocolate.',
      story:
        'Lebkuchen were baked in monasteries in Franconia as early as the Middle Ages, and Nuremberg — at the crossroads of trade routes bringing exotic spices — became the capital of gingerbread. "Nürnberger Lebkuchen" is today a protected geographical indication. The finest kind, Elisenlebkuchen, contain little or no flour and are made mostly from ground nuts. Heart-shaped Lebkuchen with iced messages are sold at every Christmas market.',
      image: img.lebkuchen,
      recipe: {
        servings: 24,
        prepMinutes: 30,
        cookMinutes: 20,
        difficulty: 'MEDIUM',
        ingredients: [
          { quantity: '3', item: 'eggs' },
          { quantity: '150 g (¾ cup)', item: 'brown sugar' },
          { quantity: '100 g (⅓ cup)', item: 'honey' },
          { quantity: '200 g (2 cups)', item: 'ground hazelnuts' },
          { quantity: '150 g (1½ cups)', item: 'ground almonds' },
          { quantity: '75 g (½ cup)', item: 'candied orange and lemon peel, very finely chopped' },
          { quantity: '50 g (6 tbsp)', item: 'plain flour' },
          { quantity: '2 tsp', item: 'Lebkuchen spice mix (cinnamon, cloves, allspice, nutmeg, cardamom, ginger)' },
          { quantity: '1 tsp', item: 'baking powder' },
          { quantity: '1', item: 'lemon, zest only' },
          { quantity: '24', item: 'round baking wafers (Oblaten), 7 cm, optional' },
          { quantity: '200 g (7 oz)', item: 'dark chocolate, or a sugar glaze, for coating' },
        ],
        steps: [
          'Beat the eggs with the sugar and honey for 5 minutes until pale and thick.',
          'Fold in the nuts, candied peel, flour, spice mix, baking powder and lemon zest to form a sticky mixture. Cover and rest for 1 hour, or overnight in the fridge.',
          'Heat the oven to 160 °C (325 °F) and line two trays with baking paper. Lay out the wafers.',
          'Spread a heaped tablespoon of the mixture onto each wafer in a dome, leaving a thin rim, using a wet knife or spoon.',
          'Bake for 18–22 minutes until just firm on top but still soft inside. Cool on a rack.',
          'Melt the chocolate and brush or dip the tops, or brush with a thin glaze of icing sugar and lemon juice.',
          'Store in a tin with a slice of apple for a few days; the Lebkuchen will become softer and more flavourful.',
        ],
        tips: 'If you can\'t find Oblaten, bake the mixture in mounds on baking paper — they will spread a little more.',
      },
    },
    {
      slug: 'gluehwein',
      name: 'Mulled wine',
      localName: 'Glühwein',
      course: 'DRINK',
      description: 'Red wine gently heated with orange, cinnamon, cloves and star anise — the warming signature drink of German Christmas markets.',
      story:
        'Spiced, sweetened wine has been drunk in Europe since Roman times, but Glühwein — literally "glow wine", from the hot irons once used to heat it — is now inseparable from German Christmas markets. Each market serves it in its own collectible mug, and variations include white Glühwein, Feuerzangenbowle (with a rum-soaked sugar loaf set alight above the punch) and alcohol-free Kinderpunsch for children.',
      image: img.gluehwein,
      recipe: {
        servings: 6,
        prepMinutes: 10,
        cookMinutes: 20,
        difficulty: 'EASY',
        ingredients: [
          { quantity: '1 litre (4 cups)', item: 'dry, fruity red wine' },
          { quantity: '1', item: 'unwaxed orange, sliced' },
          { quantity: '½', item: 'unwaxed lemon, sliced' },
          { quantity: '2', item: 'cinnamon sticks' },
          { quantity: '5', item: 'whole cloves' },
          { quantity: '2', item: 'star anise' },
          { quantity: '60–100 g (⅓–½ cup)', item: 'sugar or honey, to taste' },
          { quantity: 'optional', item: 'a shot of rum or amaretto per mug ("mit Schuss")' },
        ],
        steps: [
          'Put the wine, fruit slices, spices and sugar into a pan.',
          'Heat gently over low heat until steaming and the sugar has dissolved — do not let it boil, or the alcohol will evaporate and the spices turn bitter.',
          'Keep it just below a simmer for 15–20 minutes to infuse, then taste and adjust the sweetness.',
          'Strain into heatproof mugs, adding a shot of rum or amaretto if you like.',
        ],
        tips: 'For Kinderpunsch, replace the wine with a mixture of red fruit tea and apple or grape juice.',
      },
    },
    {
      slug: 'weihnachtsgans',
      name: 'Christmas roast goose',
      localName: 'Weihnachtsgans',
      course: 'MAIN',
      description: 'Goose roasted until crisp, often stuffed with apples, onions and herbs and served with red cabbage and potato dumplings.',
      story:
        'Roast goose is the classic festive meal for 25 December in many German families, served with braised red cabbage (Rotkohl) and Klöße or Knödel (potato dumplings). Goose was traditionally associated with St Martin\'s Day in November, when the birds were fat from the autumn, and continued on the table through the Christmas season. Many families prefer duck or a simpler roast, and on Christmas Eve itself a modest supper — often potato salad with sausages — is common.',
      image: img.goose,
    },
  ],
  greetings: [
    {
      language: 'German',
      phrase: 'Frohe Weihnachten!',
      translation: 'Merry Christmas!',
    },
    {
      language: 'German',
      phrase: 'Frohe Weihnachten und einen guten Rutsch ins neue Jahr!',
      translation: 'Merry Christmas and a good "slide" into the New Year!',
    },
    {
      language: 'Upper Sorbian',
      phrase: 'Wjesołe hody!',
      translation: 'Merry Christmas! (in the Slavic minority language of Lusatia, Saxony)',
    },
  ],
  facts: [
    'The Advent wreath is credited to Johann Hinrich Wichern, who in 1839 put candles on a wooden cartwheel at the Rauhes Haus children\'s home in Hamburg.',
    'Dresden\'s Striezelmarkt was first recorded in 1434 and is one of the oldest documented Christmas markets in Germany.',
    'Both "Dresdner Stollen" and "Nürnberger Lebkuchen" are protected geographical indications in the European Union.',
    'Glass Christmas baubles were first made in the 19th century in Lauscha, a glassblowing town in Thuringia.',
  ],
  communityPosts: [
    {
      authorUsername: 'lena_dresden',
      authorDisplayName: 'Lena',
      authorBio: 'Physiotherapist in Dresden, proud owner of my great-grandmother\'s Stollen tin.',
      city: 'Dresden',
      category: 'food',
      title: 'Stollen weekend in our kitchen',
      body:
        'In our family the first weekend of Advent is Stollen weekend. On Friday night my father soaks the raisins in rum (he claims the measurement is "a generous splash"). On Saturday morning my mother, my sister and I knead three big loaves while my father keeps the radio on the Advent concert from the Frauenkirche.\n\nThe hardest part is not the baking — it is the waiting. The Stollen goes into my great-grandmother\'s tin and sits in the cold pantry for two weeks. We open the first one on the third Advent Sunday, with coffee, candles on the wreath and far too much icing sugar on everyone\'s sweater.\n\nThe last loaf is always saved for Christmas Eve breakfast. It is a little drier by then, and my mother says that is exactly how it should be.',
      images: [img.stollen],
      comments: [
        {
          authorUsername: 'jonas_leipzig',
          authorDisplayName: 'Jonas',
          body: '"A generous splash" is also the official unit of measurement in our house. Frohe Adventszeit!',
        },
      ],
    },
    {
      authorUsername: 'felix_seiffen',
      authorDisplayName: 'Felix',
      authorBio: 'Woodturner from the Ore Mountains, third generation in the workshop.',
      city: 'Seiffen',
      category: 'decoration',
      title: 'Lighting the Schwibbogen on the first Advent',
      body:
        'Where I live, you can tell Advent has started by looking at the windows: on the first Sunday every house lights its Schwibbogen, the wooden candle arch. When I was little my grandfather told me that miners\' wives used to place lights in the windows so the men coming home from the dark shafts could find their way. I don\'t know how much of that story is true, but I still think of him every time I switch ours on.\n\nOur arch at home is one my grandfather made in the 1970s, with miners, an angel and a nutcracker. My daughter is now old enough to help me unwrap the pyramid, and she insists on lighting the candles herself (with supervision!). When the blades start to turn and the little figures go round, the whole family stops to watch for a moment.\n\nWe also have a shelf of Räuchermänner. The smell of the incense cones is, for me, the smell of Christmas.',
      images: [img.erzgebirge],
      comments: [
        {
          authorUsername: 'lena_dresden',
          authorDisplayName: 'Lena',
          body: 'We have one of those smoking men from Seiffen too — he only comes out of his box in December!',
        },
        {
          authorUsername: 'jonas_leipzig',
          authorDisplayName: 'Jonas',
          body: 'A handmade arch from your grandfather — what a treasure to have in the window.',
        },
      ],
    },
  ],
};

export default germany;
