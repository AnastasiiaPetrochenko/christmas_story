/**
 * "Which Christmas are you?" personality quiz. Each answer adds weight to the
 * countries whose celebrations it resembles; the highest total wins. Texts are
 * bilingual; every profiled country can win.
 */
type Text = { en: string; uk: string };

export interface QuizAnswer {
  id: string;
  /** Icon name rendered by the client (see client/src/components/play/quizIcons.ts). */
  icon: string;
  text: Text;
  weights: Record<string, number>; // country slug → points
}

export interface QuizQuestion {
  id: string;
  text: Text;
  answers: QuizAnswer[];
}

export const QUIZ: QuizQuestion[] = [
  {
    id: 'weather',
    text: { en: 'Your ideal Christmas weather?', uk: 'Ідеальна погода на Різдво?' },
    answers: [
      { id: 'weather-snow', icon: 'snowflake', text: { en: 'Deep snow and a sharp frost', uk: 'Глибокий сніг і тріскучий мороз' }, weights: { iceland: 3, sweden: 2, ukraine: 2, poland: 1, germany: 1 } },
      { id: 'weather-crisp', icon: 'wind', text: { en: 'Crisp and cold — a little snow would be nice', uk: 'Свіжо й холодно — трохи снігу не завадить' }, weights: { germany: 2, france: 2, 'united-kingdom': 2, italy: 1, 'united-states': 1 } },
      { id: 'weather-mild', icon: 'moon', text: { en: 'A warm evening I can spend outdoors', uk: 'Теплий вечір, який можна провести надворі' }, weights: { mexico: 2, spain: 2, ethiopia: 2, philippines: 2, japan: 1 } },
      { id: 'weather-summer', icon: 'sun', text: { en: 'Full summer sun, please', uk: 'Повноцінне літнє сонце, будь ласка' }, weights: { australia: 3, brazil: 3 } },
    ],
  },
  {
    id: 'eve',
    text: { en: 'The best part of Christmas Eve?', uk: 'Найкраща частина Святвечора?' },
    answers: [
      { id: 'eve-supper', icon: 'supper', text: { en: 'A long candlelit family supper', uk: 'Довга родинна вечеря при свічках' }, weights: { ukraine: 2, poland: 3, italy: 1, france: 3, sweden: 1 } },
      { id: 'eve-midnight', icon: 'church', text: { en: 'Candles and singing late into the night', uk: 'Свічки й спів до глибокої ночі' }, weights: { ethiopia: 3, philippines: 2, mexico: 2, brazil: 1, france: 1 } },
      { id: 'eve-party', icon: 'party', text: { en: 'A big party with all the neighbours', uk: 'Велика гулянка з усіма сусідами' }, weights: { spain: 2, mexico: 3, brazil: 2, australia: 1 } },
      { id: 'eve-cosy', icon: 'book', text: { en: 'A quiet, cosy evening — maybe just for two', uk: 'Тихий затишний вечір — можна й удвох' }, weights: { japan: 2, iceland: 3, 'united-kingdom': 1 } },
    ],
  },
  {
    id: 'treat',
    text: { en: 'Pick a festive treat', uk: 'Обери святкові ласощі' },
    answers: [
      { id: 'treat-baked', icon: 'cookie', text: { en: 'Something sweet and baked — stollen, panettone…', uk: 'Солодку випічку — штолен, панетоне…' }, weights: { germany: 3, italy: 3, france: 1, sweden: 1 } },
      { id: 'treat-ritual', icon: 'wheat', text: { en: 'A ritual dish full of meaning', uk: 'Обрядову страву, сповнену сенсу' }, weights: { ukraine: 3, poland: 2, ethiopia: 2 } },
      { id: 'treat-seafood', icon: 'fish', text: { en: 'Seafood, fresh from the sea or the grill', uk: 'Морепродукти — свіжі чи з грилю' }, weights: { australia: 2, spain: 1, france: 2, italy: 1, philippines: 1 } },
      { id: 'treat-surprise', icon: 'cake', text: { en: 'Something surprising — fried chicken and strawberry cake?', uk: 'Щось несподіване — смажена курка й полуничний торт?' }, weights: { japan: 3, 'united-states': 1, 'united-kingdom': 1 } },
    ],
  },
  {
    id: 'decor',
    text: { en: 'Your decoration style?', uk: 'Твій стиль прикрашання?' },
    answers: [
      { id: 'decor-natural', icon: 'tree', text: { en: 'Handmade and natural: straw, wood, greenery', uk: 'Саморобне й природне: солома, дерево, хвоя' }, weights: { sweden: 3, ukraine: 2, germany: 2, poland: 1 } },
      { id: 'decor-lights', icon: 'lantern', text: { en: 'Lanterns and lights absolutely everywhere', uk: 'Ліхтарі й вогники абсолютно всюди' }, weights: { philippines: 3, japan: 2, 'united-states': 2 } },
      { id: 'decor-nativity', icon: 'star', text: { en: 'A nativity scene with tiny figures', uk: 'Вертеп із крихітними фігурками' }, weights: { italy: 2, france: 2, spain: 2, mexico: 3, poland: 1 } },
      { id: 'decor-big', icon: 'sparkles', text: { en: 'A huge tree, tinsel and lots of sparkle', uk: 'Величезна ялинка, мішура і багато блиску' }, weights: { 'united-states': 3, 'united-kingdom': 2, brazil: 2 } },
    ],
  },
  {
    id: 'story',
    text: { en: 'Which Christmas story would you tell a child?', uk: 'Яку різдвяну історію ти розповіси дитині?' },
    answers: [
      { id: 'story-trolls', icon: 'mountain', text: { en: 'Mischievous trolls who visit before Christmas', uk: 'Про бешкетних тролів, що приходять перед Різдвом' }, weights: { iceland: 3, sweden: 1 } },
      { id: 'story-witch', icon: 'wand', text: { en: 'A kind old witch on a broomstick', uk: 'Про добру стару відьму на мітлі' }, weights: { italy: 3 } },
      { id: 'story-kings', icon: 'crown', text: { en: 'Three Kings travelling with gifts', uk: 'Про трьох царів, що несуть дари' }, weights: { spain: 3, mexico: 2, brazil: 1, ethiopia: 1 } },
      { id: 'story-santa', icon: 'gift', text: { en: 'Santa coming down the chimney', uk: 'Про Санту, що спускається комином' }, weights: { 'united-states': 2, 'united-kingdom': 2, australia: 2, germany: 1 } },
    ],
  },
  {
    id: 'season',
    text: { en: 'How long should the Christmas season last?', uk: 'Скільки має тривати різдвяний сезон?' },
    answers: [
      { id: 'season-september', icon: 'calendar', text: { en: 'Since September — obviously!', uk: 'З вересня — це ж очевидно!' }, weights: { philippines: 3 } },
      { id: 'season-advent', icon: 'flame', text: { en: 'All of Advent, one candle at a time', uk: 'Увесь Адвент, по свічці щотижня' }, weights: { germany: 3, sweden: 2, iceland: 1 } },
      { id: 'season-epiphany', icon: 'sunrise', text: { en: 'From Christmas Eve to Epiphany', uk: 'Від Святвечора до Водохреща' }, weights: { ukraine: 2, poland: 2, spain: 2, italy: 2, mexico: 1, ethiopia: 1 } },
      { id: 'season-short', icon: 'hourglass', text: { en: 'Just a few special days', uk: 'Лише кілька особливих днів' }, weights: { japan: 2, australia: 2, 'united-kingdom': 1, france: 1 } },
    ],
  },
  {
    id: 'music',
    text: { en: 'Your Christmas soundtrack?', uk: 'Твій різдвяний саундтрек?' },
    answers: [
      { id: 'music-carols', icon: 'bell', text: { en: 'Ancient carols sung from door to door', uk: 'Давні колядки від хати до хати' }, weights: { ukraine: 2, poland: 2, mexico: 2 } },
      { id: 'music-choir', icon: 'music', text: { en: 'Choirs and candlelit services', uk: 'Хори та служби при свічках' }, weights: { 'united-kingdom': 3, ethiopia: 2, sweden: 2 } },
      { id: 'music-pop', icon: 'tv', text: { en: 'Pop hits and a cult TV tradition', uk: 'Поп-хіти й культова телетрадиція' }, weights: { 'united-states': 2, japan: 2, sweden: 1, france: 1 } },
      { id: 'music-beach', icon: 'waves', text: { en: 'Carols under the stars by the sea', uk: 'Колядки під зорями біля моря' }, weights: { australia: 3, brazil: 2, philippines: 1 } },
    ],
  },
];

/** Why you matched — one line per country. */
export const RESULT_TEXT: Record<string, Text> = {
  ukraine: {
    en: 'You treasure meaning in every ritual: twelve dishes, the first star, carols at the door and a table that remembers those who came before.',
    uk: 'Ти цінуєш сенс кожного обряду: дванадцять страв, перша зірка, колядники під вікном і стіл, що памʼятає тих, хто був до нас.',
  },
  poland: {
    en: 'For you Christmas is about breaking bread together — sharing opłatek, forgiving, and leaving a place free for a stranger.',
    uk: 'Для тебе Різдво — це ламати хліб разом: ділитися облаткою, прощати й залишати вільне місце для подорожнього.',
  },
  germany: {
    en: 'You love the slow build-up: Advent candles, wooden decorations, market stalls and the smell of mulled wine and stollen.',
    uk: 'Ти любиш неспішне очікування: адвентові свічки, деревʼяні прикраси, ярмаркові ятки й аромат глінтвейну та штолену.',
  },
  italy: {
    en: 'You’re all about craft and family: a hand-built presepe, a feast of fish, panettone — and La Befana sweeping in at Epiphany.',
    uk: 'Ти про ремесло й родину: вертеп власноруч, рибна вечеря, панетоне — і Бефана, що прилітає на Богоявлення.',
  },
  france: {
    en: 'You celebrate with elegance: a late-night Réveillon feast, a chocolate yule log and santons arranged just so.',
    uk: 'Ти святкуєш вишукано: пізня вечеря Ревейон, шоколадне полінце й сантони, розставлені з любовʼю.',
  },
  spain: {
    en: 'You want the whole street to join in: a lottery that unites the country, twelve grapes at midnight and the Three Kings parade.',
    uk: 'Ти хочеш, щоб святкувала вся вулиця: лотерея, що обʼєднує країну, дванадцять виноградин опівночі й хода Трьох царів.',
  },
  'united-kingdom': {
    en: 'You love the classics: crackers and paper crowns, carols by candlelight, a flaming pudding and a long Boxing Day walk.',
    uk: 'Ти любиш класику: хлопавки й паперові корони, колядки при свічках, палаючий пудинг і довгу прогулянку на День подарунків.',
  },
  sweden: {
    en: 'Light in the darkness is your thing: Lucia’s crown of candles, straw goats, saffron buns and the yearly Donald Duck at three.',
    uk: 'Твоє — світло в темряві: свічковий вінок Люсії, солом’яні цапки, шафранові булочки й щорічний Дональд Дак о третій.',
  },
  iceland: {
    en: 'You’re cosy with a wild streak: thirteen mischievous Yule Lads, a hungry Yule Cat — and a new book to read all Christmas night.',
    uk: 'Ти затишний, але з перчинкою: тринадцять бешкетних Йоласвейнарів, голодний Різдвяний кіт — і нова книжка на всю різдвяну ніч.',
  },
  mexico: {
    en: 'You celebrate as a community: nine nights of Posadas, songs at every door, piñatas, tamales and a sea of red poinsettias.',
    uk: 'Ти святкуєш громадою: девʼять ночей посад, пісні біля кожних дверей, піньяти, тамалес і море червоних пуансетій.',
  },
  'united-states': {
    en: 'You go big and bright: lights on every house, stockings by the fireplace, cookies for Santa and a giant tree in the city.',
    uk: 'Ти мислиш масштабно: вогні на кожному будинку, панчохи біля каміна, печиво для Санти й велетенська ялинка в місті.',
  },
  brazil: {
    en: 'Christmas is a summer celebration for you: a midnight feast in the warm air, a secret-friend gift swap and a tree floating on the water.',
    uk: 'Для тебе Різдво — літнє свято: опівнічна вечеря на теплому повітрі, обмін подарунками з «таємним другом» і ялинка, що пливе по воді.',
  },
  japan: {
    en: 'You like Christmas sweet and modern: glittering illuminations, a strawberry cake, a romantic evening — saving family time for New Year.',
    uk: 'Тобі до душі солодке й сучасне Різдво: сяйливі ілюмінації, полуничний торт, романтичний вечір — а родинне свято на Новий рік.',
  },
  philippines: {
    en: 'Nobody out-celebrates you: the season starts in September, parol lanterns glow everywhere and dawn masses lead to Noche Buena.',
    uk: 'Тебе ніхто не перевершить у святкуванні: сезон починається у вересні, всюди сяють ліхтарі-пароли, а світанкові меси ведуть до Ноче Буена.',
  },
  ethiopia: {
    en: 'Your Christmas is deep and luminous: a long fast, white shawls, an all-night vigil with candles — and a joyful feast at dawn.',
    uk: 'Твоє Різдво глибоке й світле: довгий піст, білі шалі, всенічна зі свічками — і радісна гостина на світанку.',
  },
  australia: {
    en: 'Sun, sea and carols for you: prawns on the barbie, a beach afternoon and carols by candlelight under a summer sky.',
    uk: 'Тобі — сонце, море й колядки: креветки на грилі, день на пляжі й колядки при свічках під літнім небом.',
  },
};
