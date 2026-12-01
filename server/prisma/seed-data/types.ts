/**
 * Shape of curated seed content. Each file in ./countries exports a
 * `SeedCountryProfile` as its default export.
 *
 * Curated content describes documented traditions (national, regional or
 * modern). Personal/family practices belong in `communityPosts`, which are
 * seeded as user-generated posts by demo accounts.
 */

export type TraditionKind = 'CUSTOM' | 'DECORATION' | 'CELEBRATION' | 'FOLKLORE' | 'MUSIC';

/** How widespread / documented a tradition is. */
export type Prevalence = 'NATIONAL' | 'REGIONAL' | 'MODERN';

export type DishCourse = 'MAIN' | 'SIDE' | 'SOUP' | 'DESSERT' | 'BAKED' | 'DRINK';

export type Difficulty = 'EASY' | 'MEDIUM' | 'HARD';

/** Post category slugs (must match the seeded Category table). */
export type PostCategorySlug = 'food' | 'tradition' | 'decoration' | 'family-celebration' | 'story';

export interface SeedImage {
  /** Direct, hotlinkable image URL that returns HTTP 200 (e.g. an upload.wikimedia.org thumbnail ~1280px wide). */
  url: string;
  /** Attribution line, e.g. "Photo: Jane Doe / Wikimedia Commons, CC BY-SA 4.0". */
  credit: string;
  /** Short alt text describing the photo. */
  alt: string;
}

export interface SeedRecipe {
  servings: number;
  prepMinutes: number;
  cookMinutes: number;
  difficulty: Difficulty;
  ingredients: { quantity: string; item: string }[];
  steps: string[];
  tips?: string;
}

export interface SeedDish {
  slug: string; // globally unique, kebab-case, e.g. "kutia"
  name: string; // English / commonly used name
  localName?: string; // name in the local language/script
  course: DishCourse;
  description: string; // 1–2 sentences
  story: string; // 1 paragraph: origin, symbolism, when it is eaten
  image: SeedImage;
  featured?: boolean; // show on "trending dishes" (max 1 per country)
  recipe?: SeedRecipe;
}

export interface SeedTradition {
  slug: string; // globally unique, kebab-case
  title: string;
  localName?: string;
  kind: TraditionKind;
  prevalence: Prevalence;
  summary: string; // one sentence
  description: string; // 1–2 paragraphs (use \n\n between paragraphs)
  image?: SeedImage;
}

export interface SeedGreeting {
  language: string; // e.g. "Ukrainian"
  phrase: string; // native script
  transliteration?: string; // when the script is not Latin
  translation: string; // English meaning
}

export interface SeedPost {
  authorUsername: string; // lowercase, [a-z0-9_], unique per persona, e.g. "olena_lviv"
  authorDisplayName: string; // e.g. "Olena"
  authorBio: string; // short, first person
  city: string;
  category: PostCategorySlug;
  title: string;
  body: string; // personal, first-person family story; 2–4 paragraphs separated by \n\n
  images: SeedImage[]; // 0–3
  recipe?: SeedRecipe; // only for category "food"
  comments: { authorUsername: string; authorDisplayName: string; body: string }[];
}

export interface SeedCountryProfile {
  iso2: string; // ISO 3166-1 alpha-2, uppercase
  slug: string; // kebab-case country slug, e.g. "united-kingdom"
  tagline: string; // evocative, <= 90 chars
  summary: string; // 2 paragraphs intro (\n\n separated)
  celebrationDates: string; // e.g. "24–25 December" or "6–7 January"
  celebrationOverview: string; // how and when people celebrate (1–2 paragraphs)
  decorationsOverview: string; // homes, trees, streets (1 paragraph)
  cover: SeedImage; // landscape, atmospheric
  traditions: SeedTradition[]; // 4–5, mix of kinds; at least one DECORATION
  dishes: SeedDish[]; // 3–4, at least 2 with full recipes
  greetings: SeedGreeting[]; // 1–3 (multiple languages where relevant)
  facts: string[]; // 3–4 interesting, verifiable facts
  communityPosts: SeedPost[]; // 2 demo posts by fictional local personas
}
