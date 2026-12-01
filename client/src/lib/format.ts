import type { Continent, DishCourse, Difficulty, Prevalence, TraditionKind } from '@/types/api';
import { currentLanguage, t } from '@/i18n';

const CONTINENT_ORDER: Continent[] = ['EUROPE', 'NORTH_AMERICA', 'SOUTH_AMERICA', 'ASIA', 'AFRICA', 'OCEANIA'];
const COURSE_ORDER: DishCourse[] = ['MAIN', 'SIDE', 'SOUP', 'BAKED', 'DESSERT', 'DRINK'];
const DIFFICULTY_ORDER: Difficulty[] = ['EASY', 'MEDIUM', 'HARD'];

// Option lists are functions so they always use the active language.
export const continents = () => CONTINENT_ORDER.map((value) => ({ value, label: t(`continents.${value}`) }));
export const courses = () => COURSE_ORDER.map((value) => ({ value, label: t(`courses.${value}`) }));
export const difficulties = () => DIFFICULTY_ORDER.map((value) => ({ value, label: t(`difficulty.${value}`) }));

export const continentLabel = (c: Continent) => t(`continents.${c}`);
export const courseLabel = (c: DishCourse) => t(`courses.${c}`);
export const difficultyLabel = (d: Difficulty) => t(`difficulty.${d}`);
export const kindLabel = (k: TraditionKind) => t(`kinds.${k}`);
export const prevalenceInfo = (p: Prevalence) => ({ label: t(`prevalence.${p}`), hint: t(`prevalence.${p}_hint`) });
export const categoryLabel = (slug: string, fallback?: string) => t(`categories.${slug}`, { defaultValue: fallback ?? slug });

const locale = () => (currentLanguage() === 'uk' ? 'uk-UA' : 'en-GB');

let regionNames: Intl.DisplayNames | null = null;
let regionNamesLang = '';
/** Localized country name (via Intl.DisplayNames); falls back to the API name. */
export function countryName(c: { iso2: string; name: string }) {
  if (currentLanguage() === 'en') return c.name;
  try {
    if (!regionNames || regionNamesLang !== currentLanguage()) {
      regionNames = new Intl.DisplayNames([currentLanguage()], { type: 'region' });
      regionNamesLang = currentLanguage();
    }
    const name = regionNames.of(c.iso2.toUpperCase());
    return name && name !== c.iso2.toUpperCase() ? name : c.name;
  } catch {
    return c.name;
  }
}

/** Sorts by localized country name. */
export const byCountryName = (a: { iso2: string; name: string }, b: { iso2: string; name: string }) =>
  countryName(a).localeCompare(countryName(b), locale());

export function formatMinutes(total: number) {
  if (total < 60) return t('time.min', { m: total });
  const h = Math.floor(total / 60);
  const m = total % 60;
  return m ? t('time.hmin', { h, m }) : t('time.h', { h });
}

export function timeAgo(iso: string) {
  const rtf = new Intl.RelativeTimeFormat(locale(), { numeric: 'auto' });
  const diff = (new Date(iso).getTime() - Date.now()) / 1000;
  const units: [Intl.RelativeTimeFormatUnit, number][] = [
    ['year', 31536000],
    ['month', 2592000],
    ['week', 604800],
    ['day', 86400],
    ['hour', 3600],
    ['minute', 60],
  ];
  for (const [unit, secs] of units) {
    if (Math.abs(diff) >= secs) return rtf.format(Math.round(diff / secs), unit);
  }
  return rtf.format(0, 'second');
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString(locale(), { day: 'numeric', month: 'long', year: 'numeric' });
}

export function flagEmoji(iso2: string) {
  return iso2.toUpperCase().replace(/./g, (c) => String.fromCodePoint(127397 + c.charCodeAt(0)));
}

export function cn(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(' ');
}

/** "1 December" / "1 грудня" in the UI language. */
export function formatDayMonth(year: number, monthIndex: number, day: number) {
  return new Date(year, monthIndex, day).toLocaleDateString(locale(), { day: 'numeric', month: 'long' });
}
