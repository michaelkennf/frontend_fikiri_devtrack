import { useTranslations as useNextIntlTranslations } from 'next-intl';

export function useTranslations(namespace?: string) {
  return useNextIntlTranslations(namespace);
}

export { defaultLocale, locales, localeNames } from './config';
export type { Locale } from './config';
