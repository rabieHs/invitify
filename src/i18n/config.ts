export type Locale = 'ar' | 'en' | 'fr' | 'es';

export const locales: Locale[] = ['ar', 'en', 'fr', 'es'];
export const defaultLocale: Locale = 'ar';

export const localeNames: Record<Locale, string> = {
  ar: 'العربية',
  en: 'English',
  fr: 'Français',
  es: 'Español',
};

export const localeDirections: Record<Locale, 'ltr' | 'rtl'> = {
  ar: 'rtl',
  en: 'ltr',
  fr: 'ltr',
  es: 'ltr',
};

export const localeFonts: Record<Locale, string> = {
  ar: 'Cairo, Tajawal, sans-serif',
  en: 'Inter, sans-serif',
  fr: 'Inter, sans-serif',
  es: 'Inter, sans-serif',
};
