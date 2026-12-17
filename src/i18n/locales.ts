export const locales = ['en', 'es', 'de', 'it', 'no', 'sv'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

interface LocaleMeta {
  /** Etiqueta corta para el selector de idioma. */
  label: string;
  /** Nombre del idioma en su propio idioma (se usa con lang= en el selector). */
  name: string;
  /** Código BCP 47 para <html lang> y hreflang. */
  htmlLang: string;
  ogLocale: string;
}

export const localeMeta: Record<Locale, LocaleMeta> = {
  en: { label: 'EN', name: 'English', htmlLang: 'en', ogLocale: 'en_GB' },
  es: { label: 'ES', name: 'Español', htmlLang: 'es', ogLocale: 'es_ES' },
  de: { label: 'DE', name: 'Deutsch', htmlLang: 'de', ogLocale: 'de_DE' },
  it: { label: 'IT', name: 'Italiano', htmlLang: 'it', ogLocale: 'it_IT' },
  no: { label: 'NO', name: 'Norsk', htmlLang: 'nb', ogLocale: 'nb_NO' },
  sv: { label: 'SV', name: 'Svenska', htmlLang: 'sv', ogLocale: 'sv_SE' },
};

/** Ruta pública de cada idioma. El inglés vive en la raíz. */
export function pathForLocale(locale: Locale): string {
  return locale === defaultLocale ? '/' : `/${locale}/`;
}
