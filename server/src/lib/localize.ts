import type { Prisma } from '@prisma/client';

export const LOCALES = ['en', 'uk'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

/** Picks a supported locale from `?lang=` or the Accept-Language header. */
export function resolveLocale(queryLang: unknown, acceptLanguage: string | undefined): Locale {
  if (typeof queryLang === 'string' && (LOCALES as readonly string[]).includes(queryLang)) return queryLang as Locale;
  const first = acceptLanguage?.split(',')[0]?.trim().slice(0, 2).toLowerCase();
  return first === 'uk' ? 'uk' : DEFAULT_LOCALE;
}

type WithTranslations = { translations?: Prisma.JsonValue | null };

/** True when the row carries an override for this locale. */
export function hasTranslation(row: WithTranslations, locale: Locale) {
  const t = row.translations;
  return locale !== DEFAULT_LOCALE && !!t && typeof t === 'object' && !Array.isArray(t) && locale in t;
}

/**
 * Overlays `translations[locale]` string fields onto a row (only fields the row
 * already has) and strips the `translations` column from the result.
 */
export function localize<T extends WithTranslations>(row: T, locale: Locale): Omit<T, 'translations'> {
  const { translations, ...rest } = row;
  if (locale === DEFAULT_LOCALE || !translations || typeof translations !== 'object' || Array.isArray(translations)) {
    return rest;
  }
  const overrides = (translations as Record<string, unknown>)[locale];
  if (!overrides || typeof overrides !== 'object') return rest;
  const out: Record<string, unknown> = { ...rest };
  for (const [key, value] of Object.entries(overrides as Record<string, unknown>)) {
    if (typeof value === 'string' && value.trim() && key in out) out[key] = value;
  }
  return out as Omit<T, 'translations'>;
}

export const localizeAll = <T extends WithTranslations>(rows: T[], locale: Locale) => rows.map((r) => localize(r, locale));
