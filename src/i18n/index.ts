import de from './de';
import en from './en';
import es from './es';
import it from './it';
import type { Locale } from './locales';
import no from './no';
import sv from './sv';
import type { Dictionary } from './types';

export const dictionaries: Record<Locale, Dictionary> = { en, es, de, it, no, sv };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
