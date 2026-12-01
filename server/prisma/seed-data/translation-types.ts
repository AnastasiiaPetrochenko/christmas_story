/**
 * Translation overlay for a curated country profile. Each file in
 * ./translations/<locale>/<slug>.ts default-exports a `SeedCountryTranslation`
 * whose keys mirror the English profile (traditions/dishes keyed by slug,
 * greetings/facts by position). Any field may be omitted → English fallback.
 */
export interface SeedRecipeTranslation {
  tips?: string;
  /** Same length/order as the English recipe's ingredients. */
  ingredients?: { quantity: string; item: string }[];
  /** Same length/order as the English recipe's steps. */
  steps?: string[];
}

export interface SeedCountryTranslation {
  tagline?: string;
  summary?: string;
  celebrationDates?: string;
  celebrationOverview?: string;
  decorationsOverview?: string;
  coverAlt?: string;
  traditions?: Record<
    string,
    { title?: string; localName?: string; summary?: string; description?: string; imageAlt?: string }
  >;
  dishes?: Record<
    string,
    {
      name?: string;
      localName?: string;
      description?: string;
      story?: string;
      imageAlt?: string;
      recipe?: SeedRecipeTranslation;
    }
  >;
  /** By position: translates the greeting's language name and meaning (the phrase itself stays native). */
  greetings?: { language?: string; translation?: string }[];
  /** By position. */
  facts?: string[];
}
