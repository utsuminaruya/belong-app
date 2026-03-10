import {getRequestConfig} from 'next-intl/server';

export const locales = ['ja', 'en', 'vi', 'zh', 'id', 'my'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'ja';

export const localeNames: Record<Locale, string> = {
  ja: '日本語',
  en: 'English',
  vi: 'Tiếng Việt',
  zh: '中文',
  id: 'Bahasa Indonesia',
  my: 'မြန်မာ',
};

export default getRequestConfig(async ({requestLocale}) => {
  const locale = (await requestLocale) ?? defaultLocale;
  return {
    locale,
    messages: (await import(`@/messages/${locale}.json`)).default,
  };
});
