import { en, type Dictionary } from './en';
import { es } from './es';

export type Lang = 'en' | 'es';
export type { Dictionary };

/** A value that has one variant per supported language. */
export type Localized<T = string> = Record<Lang, T>;

export const dictionaries: Record<Lang, Dictionary> = { en, es };
