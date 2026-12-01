import type { SeedCountryProfile } from '../types.js';

const australia: SeedCountryProfile = {
  iso2: 'AU',
  slug: 'australia',
  tagline: 'Carols under the stars, prawns on the barbie and pavlova in the summer sun',
  summary:
    'Christmas in Australia falls at the start of summer, so the snowy imagery of European cards meets long, hot days, school holidays and trips to the beach. Many customs came with British and Irish settlers, from roast dinners and plum pudding to carols and Christmas crackers, but over time Australians have adapted them to the climate, swapping roasts for cold seafood and barbecues and singing carols outdoors on warm evenings.\n\n' +
    'Australia is also one of the world\'s most multicultural countries, so Christmas tables reflect many heritages, from Italian seafood feasts and Greek lamb to Filipino, Lebanese and Vietnamese dishes. For Christians it remains an important religious feast, and for most Australians it is a relaxed family holiday that rolls straight into Boxing Day sport and the long summer break.',
  celebrationDates: '24–26 December (Christmas Day and Boxing Day are public holidays)',
  celebrationOverview:
    'The season builds through December with work parties, school concerts and outdoor Carols by Candlelight events in parks across the country. On Christmas Eve, many families attend church or a carols service, fish markets are packed with people buying prawns and oysters, and children leave out a snack for Santa (and sometimes a carrot or two for his reindeer, or his kangaroos).\n\n' +
    'Christmas Day usually begins with presents and continues with a long lunch with family and friends. Depending on the household, that may be a traditional roast with ham and turkey, a seafood spread, a backyard barbecue or a picnic at the beach, finished with pavlova, trifle or plum pudding. Boxing Day (26 December) brings the start of the Sydney to Hobart Yacht Race, the Boxing Day Test cricket match in Melbourne, and the post-Christmas sales.',
  decorationsOverview:
    'Homes put up Christmas trees, wreaths and lights much as in Europe or North America, and some suburbs are famous for their elaborate light displays that families drive around to see on warm evenings. Native plants are part of the season too: in New South Wales, the red-tinged sprays of Christmas bush are cut for vases and wreaths, and Christmas beetles bumble around the porch lights. City centres light up with large public trees, such as those in Martin Place in Sydney and City Square in Melbourne, and Sydney Town Hall has been lit with colourful projections.',
  cover: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Christmas_in_Melbourne_%2811251422814%29.jpg/1280px-Christmas_in_Melbourne_%2811251422814%29.jpg',
    credit: 'Photo: Chris Phutully from Australia / Wikimedia Commons, CC BY 2.0',
    alt: 'A brightly lit Christmas tree topped with a star in central Melbourne at night, with an art deco tower behind',
  },
  traditions: [
    {
      slug: 'carols-by-candlelight',
      title: 'Carols by Candlelight',
      kind: 'CELEBRATION',
      prevalence: 'NATIONAL',
      summary:
        'Outdoor carol concerts where crowds sing by candlelight on warm summer evenings, led by Melbourne\'s event dating from 1938.',
      description:
        'Melbourne\'s Carols by Candlelight began in 1938, when radio announcer Norman Banks organised an open-air carol concert after seeing an elderly woman listening to carols alone by candlelight. Held on Christmas Eve at the Sidney Myer Music Bowl, it is broadcast nationally and raises money for Vision Australia, a charity supporting people who are blind or have low vision.\n\n' +
        'The idea spread across the country, and today almost every city, suburb and country town holds its own carols night in a park, oval or botanic garden. Families arrive early with picnic rugs and food, children wear Santa hats or flashing reindeer ears, and as darkness falls everyone lights a candle to sing "Silent Night" together.',
      image: {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/View_from_the_rear_of_the_2024_Manningham_Carols_by_Candlelight_in_Ruffey_Lake_Park_in_Doncaster%2C_Melbourne.jpg/1280px-View_from_the_rear_of_the_2024_Manningham_Carols_by_Candlelight_in_Ruffey_Lake_Park_in_Doncaster%2C_Melbourne.jpg',
        credit: 'Photo: Philip Mallis / Wikimedia Commons, CC BY-SA 2.0',
        alt: 'Families in Santa hats sitting on picnic rugs at a community Carols by Candlelight in a Melbourne park',
      },
    },
    {
      slug: 'au-beach-barbecue-christmas',
      title: 'Christmas at the Beach and the Barbie',
      kind: 'CUSTOM',
      prevalence: 'NATIONAL',
      summary:
        'Many Australians celebrate with a barbecue, cold seafood or a picnic at the beach in the summer heat.',
      description:
        'With temperatures often above 30 °C, many Australian households have traded the steaming roast for a lighter Christmas lunch: cold prawns and oysters, ham and salads, or meat and seafood cooked on the barbecue. Fish markets trade around the clock in the lead-up to Christmas, and buying the prawns early on Christmas Eve is a ritual for many families.\n\n' +
        'Popular beaches such as Bondi in Sydney fill with families, backpackers and Santa hats on Christmas Day, and an afternoon swim, a game of backyard cricket or a nap in the shade is part of the day for many. Plenty of families still serve a traditional hot roast too, sometimes with the air conditioning turned up high.',
    },
    {
      slug: 'sydney-to-hobart-yacht-race',
      title: 'Sydney to Hobart Yacht Race',
      kind: 'CELEBRATION',
      prevalence: 'REGIONAL',
      summary:
        'On Boxing Day, a fleet of yachts sets sail from Sydney Harbour on a gruelling ocean race to Hobart, Tasmania.',
      description:
        'First held in 1945, the Sydney to Hobart Yacht Race starts every Boxing Day (26 December) on Sydney Harbour, where spectators crowd the headlands and fill hundreds of boats to watch the start. The fleet then races about 628 nautical miles down the east coast and across Bass Strait, one of the roughest stretches of water in the world, to finish on the River Derwent in Hobart.\n\n' +
        'The fastest boats can arrive in under two days, while smaller yachts may take most of a week, with crews celebrating New Year in Hobart. The race is shown on national television, and together with the Boxing Day Test cricket match in Melbourne it is part of the rhythm of the Australian Christmas break.',
      image: {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Sydney-Hobart.jpg/1280px-Sydney-Hobart.jpg',
        credit: 'Photo: Paul Balfe / Wikimedia Commons, CC BY 2.0',
        alt: 'Large racing yachts with black sails heeling in the wind at the start of the Sydney to Hobart race, surrounded by spectator boats',
      },
    },
    {
      slug: 'au-christmas-bush-and-beetles',
      title: 'Christmas Bush and Christmas Beetles',
      kind: 'DECORATION',
      prevalence: 'REGIONAL',
      summary:
        'Native plants and insects that appear in early summer have become part of the Australian Christmas.',
      description:
        'The New South Wales Christmas bush (Ceratopetalum gummiferum) is a native shrub whose small white flowers are followed by sepals that turn bright red in December, just in time for Christmas. Sprays are cut for vases and wreaths, and the plant is sold at markets and nurseries in the lead-up to the holidays. Other regions have their own "Christmas" plants, such as the Western Australian Christmas tree, which blazes with orange flowers in early summer.\n\n' +
        'Christmas beetles, a group of shiny, metallic scarab beetles, also emerge in early summer, especially in eastern Australia, and many adults remember them clattering against lit windows on warm December nights. Their appearance has long been seen as a sign that Christmas is coming.',
      image: {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Ceratopetalum_gummiferum_Garigal.jpg/1280px-Ceratopetalum_gummiferum_Garigal.jpg',
        credit: 'Photo: MargaretRDonald / Wikimedia Commons, CC BY-SA 4.0',
        alt: 'Red star-shaped sepals of the New South Wales Christmas bush against a blue sky',
      },
    },
    {
      slug: 'au-christmas-songs-six-white-boomers',
      title: 'Aussie Christmas Songs',
      kind: 'MUSIC',
      prevalence: 'NATIONAL',
      summary:
        'Home-grown carols and novelty songs, from "The Three Drovers" to "Six White Boomers", give Christmas an Australian accent.',
      description:
        'Alongside the familiar European carols, Australians sing songs that place Christmas in their own landscape. "The Three Drovers", written in 1948 by John Wheeler and William G. James, imagines stockmen on the plains following the Christmas star, and "Christmas Day" from the same set describes the bush in December heat.\n\n' +
        'Children learn lighter songs too, such as "Six White Boomers" (1960), in which Santa\'s sleigh is pulled by six white kangaroos ("boomers") through the outback heat, and parodies like "Aussie Jingle Bells", where the sleigh is replaced by a rusty ute. These songs are staples of school concerts and Carols by Candlelight programmes.',
    },
  ],
  dishes: [
    {
      slug: 'pavlova',
      name: 'Pavlova',
      course: 'DESSERT',
      description:
        'A large meringue with a crisp shell and soft, marshmallowy centre, topped with whipped cream and fresh summer fruit.',
      story:
        'Named in honour of the Russian ballerina Anna Pavlova, who toured Australia and New Zealand in the 1920s, the pavlova is one of the most loved desserts of the Australian Christmas. Both countries claim to have invented it, and the friendly rivalry continues. Topped with berries, passionfruit, kiwifruit or mango, it is the perfect light, fresh finish to a summer Christmas lunch.',
      image: {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Pavlova_garnished_with_cream_and_strawberries.jpg/1280px-Pavlova_garnished_with_cream_and_strawberries.jpg',
        credit: 'Photo: brett jordan / Wikimedia Commons, CC BY 2.0',
        alt: 'A pavlova topped with whipped cream, strawberries and raspberries dusted with icing sugar',
      },
      featured: true,
      recipe: {
        servings: 10,
        prepMinutes: 30,
        cookMinutes: 90,
        difficulty: 'MEDIUM',
        ingredients: [
          { quantity: '4', item: 'egg whites, at room temperature' },
          { quantity: 'pinch', item: 'salt' },
          { quantity: '220 g (1 cup)', item: 'caster (superfine) sugar' },
          { quantity: '2 tsp', item: 'cornflour (cornstarch)' },
          { quantity: '1 tsp', item: 'white vinegar' },
          { quantity: '1 tsp', item: 'vanilla extract' },
          { quantity: '300 ml (1¼ cups)', item: 'thickened (whipping) cream' },
          { quantity: '1 tbsp', item: 'icing sugar' },
          { quantity: '400 g (about 3 cups)', item: 'mixed fresh fruit: strawberries, raspberries, sliced mango, kiwifruit' },
          { quantity: '2', item: 'passionfruit, pulp only' },
        ],
        steps: [
          'Heat the oven to 150 °C (300 °F), or 130 °C fan. Draw a 20 cm (8 in) circle on baking paper and place it, pencil side down, on a baking tray.',
          'Beat the egg whites and salt in a very clean bowl until soft peaks form.',
          'Add the caster sugar a spoonful at a time, beating well after each addition, then beat for another 5–8 minutes until the meringue is thick and glossy and the sugar has dissolved (rub a little between your fingers: it should not feel gritty).',
          'Gently fold in the cornflour, vinegar and vanilla.',
          'Spoon the meringue onto the circle, shaping it into a round with slightly higher sides and a shallow dip in the centre.',
          'Put it in the oven and immediately reduce the temperature to 120 °C (250 °F). Bake for 1 hour 15 minutes, then turn the oven off and leave the pavlova inside with the door ajar until completely cool.',
          'Just before serving, whip the cream with the icing sugar to soft peaks, spread it over the pavlova and pile on the fruit and passionfruit pulp.',
        ],
        tips: 'Make the meringue base the day before and store it in an airtight container; add the cream and fruit only at the last minute so it stays crisp.',
      },
    },
    {
      slug: 'au-christmas-prawns',
      name: 'Christmas Prawns with Seafood Sauce',
      course: 'MAIN',
      description:
        'Chilled cooked prawns, peeled at the table and dipped in a tangy pink seafood sauce, the centrepiece of a summer Christmas.',
      story:
        'For many Australian families, a big platter of cold prawns is as essential to Christmas as the tree. Fish markets in Sydney, Melbourne and other cities are crowded in the days before Christmas as people queue for king and tiger prawns, oysters and crayfish. The prawns are usually bought already cooked, chilled on ice and served with lemon, crusty bread and a simple seafood (Marie Rose) sauce, leaving the cook free to enjoy the day.',
      image: {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Shrimps_with_aioli.jpg/1280px-Shrimps_with_aioli.jpg',
        credit: 'Photo: RhinoMind / Wikimedia Commons, CC BY-SA 4.0',
        alt: 'A bowl of cooked pink prawns with a pot of creamy dipping sauce and bread on a wooden table',
      },
      recipe: {
        servings: 6,
        prepMinutes: 20,
        cookMinutes: 5,
        difficulty: 'EASY',
        ingredients: [
          { quantity: '1.5 kg (3¼ lb)', item: 'cooked king or tiger prawns, shell on, well chilled' },
          { quantity: '180 g (¾ cup)', item: 'good-quality mayonnaise' },
          { quantity: '3 tbsp', item: 'tomato sauce (ketchup)' },
          { quantity: '1 tsp', item: 'Worcestershire sauce' },
          { quantity: '1 tbsp', item: 'lemon juice, plus wedges to serve' },
          { quantity: 'few drops', item: 'Tabasco or other hot sauce' },
          { quantity: '1 tsp (optional)', item: 'brandy or horseradish cream' },
          { quantity: 'as needed', item: 'crushed ice, crusty bread and butter, to serve' },
        ],
        steps: [
          'Keep the prawns refrigerated until the last moment. If buying raw prawns instead, cook them in plenty of salted boiling water for 2–3 minutes until pink and curled, then plunge into iced water and drain.',
          'Whisk the mayonnaise, tomato sauce, Worcestershire sauce, lemon juice, hot sauce and brandy or horseradish. Taste and adjust, then chill.',
          'Spread crushed ice over a large platter and pile the prawns on top.',
          'Serve with the sauce, lemon wedges, bread and butter, finger bowls and a bowl for the shells.',
        ],
        tips: 'Allow about 250 g of shell-on prawns per person as part of a larger meal, and put the shells in the freezer until bin day on a hot day.',
      },
    },
    {
      slug: 'au-christmas-pudding',
      name: 'Christmas Pudding',
      localName: 'Plum pudding',
      course: 'DESSERT',
      description:
        'A dark, rich steamed pudding of dried fruit and spice, served with custard or brandy butter, sometimes with a coin hidden inside.',
      story:
        'The Christmas pudding came with British and Irish settlers and has stayed on many Australian tables despite the summer heat. Families often make their puddings weeks ahead, sometimes boiled in a floured cloth in the old style, and some still hide a coin inside for good luck: older Australians remember threepences and sixpences, before decimal currency arrived in 1966. Flaming the pudding with warm brandy is a dramatic finale, best done once the sun has gone down.',
      image: {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Flaming_Christmas_pudding_%288333133857%29.jpg/1280px-Flaming_Christmas_pudding_%288333133857%29.jpg',
        credit: 'Photo: Ruth Hartnup from Vancouver, Canada / Wikimedia Commons, CC BY 2.0',
        alt: 'A Christmas pudding engulfed in blue brandy flames in a dark room',
      },
      recipe: {
        servings: 10,
        prepMinutes: 40,
        cookMinutes: 360,
        difficulty: 'MEDIUM',
        ingredients: [
          { quantity: '500 g (about 3 cups)', item: 'mixed dried fruit (raisins, sultanas, currants)' },
          { quantity: '75 g (½ cup)', item: 'mixed peel or chopped dried apricots' },
          { quantity: '125 ml (½ cup)', item: 'brandy or orange juice' },
          { quantity: '1', item: 'orange, finely grated zest' },
          { quantity: '125 g (½ cup)', item: 'butter, softened, plus extra for greasing' },
          { quantity: '150 g (¾ cup, packed)', item: 'dark brown sugar' },
          { quantity: '3', item: 'eggs' },
          { quantity: '1', item: 'apple, peeled and grated' },
          { quantity: '100 g (⅔ cup)', item: 'plain flour' },
          { quantity: '2 tsp', item: 'mixed spice' },
          { quantity: '½ tsp', item: 'bicarbonate of soda' },
          { quantity: '100 g (2 cups)', item: 'fresh breadcrumbs' },
          { quantity: 'to serve', item: 'custard, cream or brandy butter' },
        ],
        steps: [
          'The day before, combine the dried fruit, peel, brandy and orange zest in a bowl, cover and leave to soak overnight.',
          'Grease a 1.5 litre (6 cup) pudding basin and line the base with a circle of baking paper.',
          'Beat the butter and sugar until creamy, then beat in the eggs one at a time.',
          'Stir in the soaked fruit and its liquid, the grated apple, then the flour, spice, bicarbonate of soda and breadcrumbs until well combined.',
          'Spoon into the basin and smooth the top. Cover with a pleated sheet of baking paper and then foil, and tie tightly under the rim with string.',
          'Stand the basin on a trivet or folded cloth in a large pot and add boiling water to come halfway up the sides. Cover and simmer gently for 5–6 hours, topping up with boiling water as needed.',
          'Cool, re-wrap and store in the fridge for up to 4 weeks. On Christmas Day, steam again for 1½–2 hours, turn out and serve with custard or brandy butter.',
        ],
        tips: 'To flame the pudding, warm 3 tablespoons of brandy in a small pan, pour it over the hot pudding and carefully light it with a long match. Keep well away from decorations.',
      },
    },
  ],
  greetings: [
    { language: 'English', phrase: 'Merry Christmas!', translation: 'Merry Christmas!' },
    { language: 'Australian English', phrase: 'Happy Chrissie!', translation: 'Merry Christmas! (informal; "Chrissie" is Aussie slang for Christmas)' },
    {
      language: 'Mandarin Chinese',
      phrase: '圣诞快乐',
      transliteration: 'Shèngdàn kuàilè',
      translation: 'Merry Christmas',
    },
  ],
  facts: [
    'Melbourne\'s Carols by Candlelight has been held every Christmas Eve since 1938.',
    'The Sydney to Hobart Yacht Race was first sailed in 1945 and covers about 628 nautical miles.',
    'The Western Australian Christmas tree (Nuytsia floribunda), which flowers bright orange around December, is a hemiparasite that draws water from the roots of nearby plants.',
    'Australia and New Zealand both claim the pavlova, a dessert named after the Russian ballerina Anna Pavlova.',
  ],
  communityPosts: [
    {
      authorUsername: 'jess_fremantle',
      authorDisplayName: 'Jess',
      authorBio: 'Marine biologist, ocean swimmer and the person in charge of the pav every year.',
      city: 'Fremantle, Western Australia',
      category: 'food',
      title: 'Prawns at dawn, pav by the sea',
      body:
        'Our Christmas starts on the 24th at 6 a.m. at the fish market, because Dad insists the best prawns are gone by eight. He comes home with a bag of tiger prawns and a box of crayfish if we are lucky, and they go straight into the esky on ice.\n\n' +
        'On Christmas Day we drive down to the beach with folding tables, umbrellas, the esky and my pavlova balanced on my knees in the car. Lunch is prawns, cold ham, salads and bread rolls, followed by a swim, then the pav. If the Fremantle Doctor (our afternoon sea breeze) comes in early, we have to hold on to the paper plates.\n\n' +
        'My English grandmother still makes a pudding every year "for tradition". We eat it on Boxing Day, at night, when it is cooler.',
      images: [
        {
          url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Pavlova_garnished_with_cream_and_strawberries.jpg/1280px-Pavlova_garnished_with_cream_and_strawberries.jpg',
          credit: 'Photo: brett jordan / Wikimedia Commons, CC BY 2.0',
          alt: 'A home-made pavlova topped with cream and berries',
        },
      ],
      recipe: {
        servings: 10,
        prepMinutes: 20,
        cookMinutes: 90,
        difficulty: 'MEDIUM',
        ingredients: [
          { quantity: '4', item: 'egg whites' },
          { quantity: '220 g', item: 'caster sugar' },
          { quantity: '2 tsp', item: 'cornflour' },
          { quantity: '1 tsp', item: 'white vinegar' },
          { quantity: '300 ml', item: 'thickened cream, whipped' },
          { quantity: '2', item: 'ripe mangoes, sliced' },
          { quantity: '3', item: 'passionfruit, pulp only' },
        ],
        steps: [
          'Beat the whites to soft peaks, then add the sugar slowly until thick and glossy.',
          'Fold in the cornflour and vinegar, shape into a 20 cm round on baking paper.',
          'Bake at 120 °C for 1 hour 15 minutes, then cool in the oven with the door ajar.',
          'Top with cream, sliced mango and passionfruit just before serving.',
        ],
      },
      comments: [
        {
          authorUsername: 'nick_sydney',
          authorDisplayName: 'Nick',
          body: 'Mango and passionfruit is the only correct pav topping. Fight me.',
        },
        {
          authorUsername: 'aroha_brisbane',
          authorDisplayName: 'Aroha',
          body: 'As a Kiwi living in Brissie I must remind you all that the pav is ours. Looks delicious though!',
        },
      ],
    },
    {
      authorUsername: 'nick_sydney',
      authorDisplayName: 'Nick',
      authorBio: 'Bushwalker and amateur naturalist from Sydney\'s northern beaches.',
      city: 'Sydney',
      category: 'decoration',
      title: 'Christmas bush on the table, beetles on the screen door',
      body:
        'My mum has never bought a fake wreath in her life. Every December she cuts sprays of Christmas bush from the big shrub by the side fence and fills every vase in the house. By Christmas the red is at its brightest, and it is the first thing I think of when I think of Christmas at home.\n\n' +
        'When I was a kid, the other sign was the Christmas beetles. On hot nights they would crash into the screen door, and we would collect them in a jar to look at their shiny green-gold shells before letting them go. I see far fewer of them these days, so finding one on a bush walk last December felt like a little Christmas present.\n\n' +
        'On Christmas Eve we usually head into the city to see the big tree in Martin Place, then grab fish and chips and watch the boats on the harbour.',
      images: [
        {
          url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Anoplognathus_porosus_Christmas_beetle%2C_Cabin_9%2C_Girraween_Environmental_Lodge%2C_Wyberba%2C_Granite_Belt_IMGP3796.jpg/1280px-Anoplognathus_porosus_Christmas_beetle%2C_Cabin_9%2C_Girraween_Environmental_Lodge%2C_Wyberba%2C_Granite_Belt_IMGP3796.jpg',
          credit: 'Photo: John Robert McPherson / Wikimedia Commons, CC0',
          alt: 'A golden-brown Christmas beetle clinging to a twig of native shrub',
        },
        {
          url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Christmas_tree_in_Martin_Place%2C_Sydney%2C_Australia%2C_2019%2C_03.jpg/1280px-Christmas_tree_in_Martin_Place%2C_Sydney%2C_Australia%2C_2019%2C_03.jpg',
          credit: 'Photo: Kgbo / Wikimedia Commons, CC BY-SA 4.0',
          alt: 'The large illuminated Christmas tree in Martin Place, Sydney, at night',
        },
      ],
      comments: [
        {
          authorUsername: 'jess_fremantle',
          authorDisplayName: 'Jess',
          body: 'We never had Christmas bush over here in the west, but my nan always says Christmas starts when the WA Christmas trees turn orange. Lovely post.',
        },
      ],
    },
  ],
};

export default australia;
