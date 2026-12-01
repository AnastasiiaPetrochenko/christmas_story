// Types mirroring the REST API responses.

export type Continent = 'AFRICA' | 'ASIA' | 'EUROPE' | 'NORTH_AMERICA' | 'SOUTH_AMERICA' | 'OCEANIA';
export type TraditionKind = 'CUSTOM' | 'DECORATION' | 'CELEBRATION' | 'FOLKLORE' | 'MUSIC';
export type Prevalence = 'NATIONAL' | 'REGIONAL' | 'MODERN';
export type DishCourse = 'MAIN' | 'SIDE' | 'SOUP' | 'DESSERT' | 'BAKED' | 'DRINK';
export type Difficulty = 'EASY' | 'MEDIUM' | 'HARD';
export type CategorySlug = 'food' | 'tradition' | 'decoration' | 'family-celebration' | 'story';

export interface Paginated<T> {
  items: T[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasMore: boolean;
}

export interface PublicUser {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string | null;
}

export interface CountryRef {
  id: string;
  slug: string;
  name: string;
  iso2: string;
  continent: Continent;
}

export interface CountryCard extends CountryRef {
  flag: string;
  latitude: number;
  longitude: number;
  hasProfile: boolean;
  tagline: string | null;
  celebrationDates: string | null;
  coverImageUrl: string | null;
  coverImageAlt: string | null;
  counts: { traditions: number; dishes: number; posts: number };
}

export interface Tradition {
  id: string;
  slug: string;
  title: string;
  localName: string | null;
  kind: TraditionKind;
  prevalence: Prevalence;
  summary: string;
  description: string;
  imageUrl: string | null;
  imageCredit: string | null;
  imageAlt: string | null;
}

export interface RecipeSummary {
  id: string;
  servings: number;
  prepMinutes: number;
  cookMinutes: number;
  difficulty: Difficulty;
}

export interface Dish {
  id: string;
  slug: string;
  name: string;
  localName: string | null;
  course: DishCourse;
  description: string;
  story: string;
  imageUrl: string | null;
  imageCredit: string | null;
  imageAlt: string | null;
  featured: boolean;
  recipe: RecipeSummary | null;
}

export interface Greeting {
  id: string;
  language: string;
  phrase: string;
  transliteration: string | null;
  translation: string;
}

export interface CountryDetail extends Omit<CountryCard, 'counts'> {
  summary: string | null;
  celebrationOverview: string | null;
  decorationsOverview: string | null;
  coverImageCredit: string | null;
  traditions: Tradition[];
  dishes: Dish[];
  greetings: Greeting[];
  facts: { id: string; text: string }[];
  counts: { traditions: number; dishes: number; posts: number; favorites: number };
  isFavorite: boolean;
  related: CountryCard[];
  /** Language the editorial texts are served in. */
  contentLocale: 'en' | 'uk';
}

export interface JourneyStop extends CountryCard {
  summary: string | null;
  traditions: { slug: string; title: string; summary: string }[];
  dishes: { slug: string; name: string; imageUrl: string | null; imageAlt: string | null }[];
  greeting: { phrase: string; language: string; translation: string } | null;
}

export interface RecipeDetail extends RecipeSummary {
  tips: string | null;
  ingredients: { id: string; quantity: string; item: string }[];
  steps: { id: string; instruction: string }[];
}

export interface PostImage {
  id: string;
  url: string;
  alt: string | null;
  credit: string | null;
}

export interface Category {
  id: string;
  slug: CategorySlug;
  name: string;
  description?: string;
  postCount?: number;
}

export interface Post {
  id: string;
  title: string;
  body: string;
  city: string | null;
  createdAt: string;
  updatedAt: string;
  author: PublicUser;
  country: CountryRef;
  category: Pick<Category, 'id' | 'slug' | 'name'>;
  images: PostImage[];
  recipe: RecipeDetail | null;
  likeCount: number;
  commentCount: number;
  likedByMe: boolean;
}

export interface Comment {
  id: string;
  body: string;
  createdAt: string;
  postId: string;
  author: PublicUser;
}

export interface RecipeCard {
  id: string;
  source: 'curated' | 'community';
  title: string;
  localName: string | null;
  description: string;
  course: DishCourse | null;
  imageUrl: string | null;
  imageAlt: string | null;
  country: CountryRef;
  dishSlug: string | null;
  postId: string | null;
  author: PublicUser | null;
  likeCount: number | null;
  servings: number;
  prepMinutes: number;
  cookMinutes: number;
  totalMinutes: number;
  difficulty: Difficulty;
  ingredientCount: number;
}

export interface RecipeFull extends RecipeCard {
  tips: string | null;
  ingredients: { id: string; quantity: string; item: string }[];
  steps: { id: string; instruction: string }[];
  story: string | null;
  imageCredit: string | null;
}

export interface TrendingDish {
  id: string;
  slug: string;
  name: string;
  localName: string | null;
  course: DishCourse;
  description: string;
  imageUrl: string | null;
  imageAlt: string | null;
  country: CountryRef;
  recipe: { id: string; prepMinutes: number; cookMinutes: number; difficulty: Difficulty } | null;
}

export interface UserStats {
  posts: number;
  likesGiven: number;
  favorites: number;
  comments: number;
  likesReceived?: number;
}

export interface Profile extends PublicUser {
  bio: string | null;
  city: string | null;
  createdAt: string;
  country: CountryRef | null;
  stats: UserStats;
}

export interface PrivateProfile extends Profile {
  email: string;
  role: 'USER' | 'ADMIN';
}

export interface AuthResponse {
  token: string;
  user: PrivateProfile;
}

export interface FavoriteCountry extends CountryRef {
  tagline: string | null;
  coverImageUrl: string | null;
  coverImageAlt: string | null;
  hasProfile: boolean;
  savedAt: string;
}

export interface SearchResults {
  query: string;
  countries: (CountryRef & { flag: string; hasProfile: boolean; tagline: string | null; coverImageUrl: string | null })[];
  dishes: {
    id: string;
    slug: string;
    name: string;
    localName: string | null;
    description: string;
    imageUrl: string | null;
    imageAlt: string | null;
    country: CountryRef;
    recipe: { id: string } | null;
  }[];
  traditions: {
    id: string;
    slug: string;
    title: string;
    localName: string | null;
    summary: string;
    kind: TraditionKind;
    imageUrl: string | null;
    country: CountryRef;
  }[];
  posts: {
    id: string;
    title: string;
    createdAt: string;
    author: PublicUser;
    country: CountryRef;
    category: { slug: string; name: string };
    images: { url: string }[];
  }[];
  total: number;
}

export interface ActivityEvent {
  id: string;
  type: 'post' | 'comment' | 'like' | 'join';
  createdAt: string;
  actor: { username: string; displayName: string; avatarUrl: string | null };
  country?: { slug: string; name: string; iso2: string } | null;
  post?: { id: string; title: string } | null;
  message: string;
}

export interface PlatformStats {
  countries: number;
  profiles: number;
  traditions: number;
  dishes: number;
  recipes: number;
  posts: number;
  members: number;
}

export interface ApiErrorBody {
  error: { code: string; message: string; details?: { path: string; message: string }[] };
}

// ───────── Advent calendar ─────────

export interface AdventTradition {
  slug: string;
  title: string;
  localName: string | null;
  summary: string;
  kind: TraditionKind;
  imageUrl: string | null;
  imageAlt: string | null;
  country: CountryRef;
}

export interface AdventDoor {
  day: number;
  unlocked: boolean;
  opened: boolean;
  tradition: AdventTradition | null;
}

export interface AdventCalendar {
  year: number;
  status: 'before' | 'active' | 'after';
  today: number | null;
  unlockedThrough: number;
  daysUntilStart: number;
  doors: AdventDoor[];
  openedCount: number;
  signedIn: boolean;
}

export interface AdventDoorDetail {
  day: number;
  year: number;
  opened: boolean;
  tradition: AdventTradition & { description: string; prevalence: Prevalence; imageCredit: string | null };
  country: CountryRef & { tagline: string | null };
  dish: {
    slug: string;
    name: string;
    localName: string | null;
    description: string;
    imageUrl: string | null;
    imageAlt: string | null;
    recipe: { id: string } | null;
  } | null;
  greeting: { phrase: string; transliteration: string | null; language: string; translation: string } | null;
}

// ───────── Secret Santa ─────────

export interface SantaWish {
  id: string;
  title: string;
  url: string | null;
  note: string | null;
}

export interface SantaGroupSummary {
  id: string;
  name: string;
  status: 'OPEN' | 'DRAWN';
  exchangeDate: string | null;
  budgetAmount: number | null;
  currency: string | null;
  memberCount: number;
  isOwner: boolean;
  recipient: PublicUser | null;
  giftSent: boolean;
}

export interface SantaMemberInfo {
  id: string;
  user: PublicUser;
  joinedAt: string;
  isOwner: boolean;
  isMe: boolean;
  wishCount: number;
}

export interface SantaGroupDetail {
  id: string;
  name: string;
  description: string | null;
  inviteCode: string;
  budgetAmount: number | null;
  currency: string | null;
  exchangeDate: string | null;
  status: 'OPEN' | 'DRAWN';
  drawnAt: string | null;
  createdAt: string;
  isOwner: boolean;
  minMembers: number;
  members: SantaMemberInfo[];
  exclusions: { id: string; memberAId: string; memberBId: string }[];
  me: {
    memberId: string;
    wishes: SantaWish[];
    giftSent: boolean;
    recipient: { id: string; user: PublicUser; wishes: SantaWish[] } | null;
    giftOnItsWay: boolean;
  };
}

export interface SantaInvite {
  id: string;
  name: string;
  description: string | null;
  budgetAmount: number | null;
  currency: string | null;
  exchangeDate: string | null;
  status: 'OPEN' | 'DRAWN';
  owner: PublicUser;
  memberCount: number;
  alreadyMember: boolean;
}

export interface SantaMessage {
  id: string;
  body: string;
  createdAt: string;
  mine: boolean;
}

export type SantaThread = 'recipient' | 'santa';

// ───────── Guess game & quiz ─────────

export interface GameCountryOption {
  slug: string;
  name: string;
  iso2: string;
}

export interface GameQuestion {
  index: number;
  kind: 'tradition' | 'dish';
  imageUrl: string | null;
  hasHint: boolean;
  category: string | null;
  options: GameCountryOption[];
}

export interface GameStart {
  sessionId: string;
  rounds: number;
  questions: GameQuestion[];
}

export interface GameSummary {
  score: number;
  correctCount: number;
  rounds: number;
  bestStreak: number;
  percentile: number;
  saved: boolean;
}

export interface GameAnswerResult {
  correct: boolean;
  points: number;
  bonus: { speed: number; streak: number; hint: number };
  answer: string;
  score: number;
  correctCount: number;
  streak: number;
  finished: boolean;
  reveal: { title: string; localName: string | null; text: string; credit: string | null; country: GameCountryOption; href: string };
  summary: GameSummary | null;
}

export interface LeaderboardEntry {
  rank: number;
  user: PublicUser & { country: { iso2: string; name: string } | null };
  score: number;
  games: number;
}

export interface QuizQuestionView {
  id: string;
  text: string;
  answers: { id: string; icon: string; text: string }[];
}

export interface QuizCountryResult {
  slug: string;
  name: string;
  iso2: string;
  tagline: string | null;
  coverImageUrl: string | null;
  coverImageAlt: string | null;
  why: string;
  dish: { name: string; imageUrl: string | null; recipe: { id: string } | null } | null;
  match?: number;
}

// ───────── Daily challenge ─────────

export interface DailyRound {
  correct: boolean;
  hinted: boolean;
}

export interface DailyToday {
  number: number;
  date: string;
  rounds: number;
  secondsUntilNext: number;
  attempt: { sessionId: string; finished: boolean; score: number; correctCount: number; progress: DailyRound[] } | null;
  everyone: { players: number; averageCorrect: number | null; distribution: number[] };
  top: { rank: number; score: number; correctCount: number; user: PublicUser & { country: { iso2: string } | null } }[];
}

export interface DailyStart {
  sessionId: string;
  number: number;
  rounds: number;
  questions: GameQuestion[];
  progress: DailyRound[];
  score: number;
  streak: number;
  finished: boolean;
}

export interface DailyStats {
  played: number;
  winRate: number;
  currentStreak: number;
  maxStreak: number;
  distribution: number[];
}
