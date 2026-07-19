export const locales = [
  { code: "tr", name: "Türkçe", short: "TR", flag: "🇹🇷", dir: "ltr" as const, htmlLang: "tr" },
  { code: "en", name: "English", short: "EN", flag: "🇬🇧", dir: "ltr" as const, htmlLang: "en" },
  { code: "es", name: "Español", short: "ES", flag: "🇪🇸", dir: "ltr" as const, htmlLang: "es" },
  { code: "zh", name: "中文", short: "中文", flag: "🇨🇳", dir: "ltr" as const, htmlLang: "zh-CN" },
  { code: "ar", name: "العربية", short: "AR", flag: "🇸🇦", dir: "rtl" as const, htmlLang: "ar" },
] as const;

export type Locale = (typeof locales)[number]["code"];

export const defaultLocale: Locale = "tr";
export const LOCALE_STORAGE_KEY = "dp-locale";

export function isLocale(value: string): value is Locale {
  return locales.some((l) => l.code === value);
}

export function getLocaleMeta(code: Locale) {
  return locales.find((l) => l.code === code) ?? locales[0];
}
