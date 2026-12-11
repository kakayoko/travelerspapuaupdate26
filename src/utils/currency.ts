import type { LocaleCode } from '../types';

export const MAX_SERVICE_PHOTOS = 5;

export interface CurrencyConfig {
  code: 'IDR' | 'USD' | 'EUR' | 'CNY' | 'RUB';
  symbol: string;
  intlLocale: string;
  ratePerUnitInIdr: number;
}

export const LOCALE_CURRENCY_MAP: Record<LocaleCode, CurrencyConfig> = {
  id: { code: 'IDR', symbol: 'Rp', intlLocale: 'id-ID', ratePerUnitInIdr: 1 },
  en: { code: 'USD', symbol: '$', intlLocale: 'en-US', ratePerUnitInIdr: 16200 },
  it: { code: 'EUR', symbol: '€', intlLocale: 'it-IT', ratePerUnitInIdr: 17500 },
  zh: { code: 'CNY', symbol: '¥', intlLocale: 'zh-CN', ratePerUnitInIdr: 2250 },
  fr: { code: 'EUR', symbol: '€', intlLocale: 'fr-FR', ratePerUnitInIdr: 17500 },
  ru: { code: 'RUB', symbol: '₽', intlLocale: 'ru-RU', ratePerUnitInIdr: 170 },
};

export function getCurrencyForLocale(locale: LocaleCode): CurrencyConfig {
  return LOCALE_CURRENCY_MAP[locale] || LOCALE_CURRENCY_MAP.id;
}

export function convertIdrAmount(amountIdr: number, locale: LocaleCode): number {
  const cfg = getCurrencyForLocale(locale);
  if (cfg.code === 'IDR') return Math.round(amountIdr);
  const raw = amountIdr / cfg.ratePerUnitInIdr;
  if (raw > 0 && raw < 10) {
    return Math.round(raw * 100) / 100;
  }
  return Math.round(raw);
}

export function formatCurrencyAmount(amount: number, locale: LocaleCode): string {
  const cfg = getCurrencyForLocale(locale);
  if (cfg.code === 'IDR') {
    return `Rp${new Intl.NumberFormat('id-ID').format(Math.round(amount))}`;
  }
  const hasDecimals = Math.abs(amount) > 0 && Math.abs(amount) < 10 && !Number.isInteger(amount);
  const formatted = new Intl.NumberFormat(cfg.intlLocale, {
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: hasDecimals ? 2 : 0,
  }).format(amount);
  return `${cfg.symbol}${formatted} ${cfg.code}`;
}

export function formatCurrencyForLocale(
  amountIdr: number | null | undefined,
  locale: LocaleCode,
  fallbackText = ''
): string {
  if (amountIdr === null || amountIdr === undefined || Number.isNaN(Number(amountIdr))) {
    return fallbackText || (locale === 'id' ? 'Hubungi untuk tarif' : 'Contact for price');
  }
  const converted = convertIdrAmount(Number(amountIdr), locale);
  return formatCurrencyAmount(converted, locale);
}

function parseMatchedIdrValue(digitsStr: string, multiplierWord?: string): number | null {
  const cleanDigits = digitsStr.replace(/[^\d]/g, '');
  if (!cleanDigits) return null;
  let value = Number(cleanDigits);
  if (!Number.isFinite(value) || value <= 0) return null;
  const mult = (multiplierWord || '').toLowerCase();
  if (mult === 'jt' || mult === 'juta') {
    value *= 1_000_000;
  } else if (mult === 'rb' || mult === 'ribu') {
    value *= 1_000;
  }
  return value;
}

/**
 * Finds Indonesian Rupiah amounts inside localized/Indonesian strings
 * (e.g. "Rp650.000", "IDR 650,000", "650.000 IDR", "650 000 IDR", "Rp500rb", "Rp2jt")
 * and converts them into the active website language's currency.
 */
export function convertIdrTextForLocale(text: string, locale: LocaleCode): string {
  if (!text || locale === 'id') return text;

  const pattern =
    /\bRp\.?\s*(\d{1,3}(?:[.,\s]\d{3})+|\d+)(?:\s*(jt|juta|rb|ribu)\b)?(?:\s*(?:,-|\/-))?|\bIDR\s*(\d{1,3}(?:[.,\s]\d{3})+|\d+)(?:\s*(jt|juta|rb|ribu)\b)?(?:\s*(?:,-|\/-))?|(\d{1,3}(?:[.,\s]\d{3})+|\d+)\s*IDR\b(?:\s*(?:,-|\/-))?/gi;

  return text.replace(pattern, (match, g1, g1m, g2, g2m, g3) => {
    const rawDigits = g1 || g2 || g3;
    const mult = g1m || g2m || '';
    const amountIdr = parseMatchedIdrValue(rawDigits, mult);
    if (amountIdr === null) return match;
    return formatCurrencyForLocale(amountIdr, locale);
  });
}

export function formatServicePriceLabel(
  priceLabel: string | undefined,
  priceIdr: number | null | undefined,
  locale: LocaleCode
): string {
  const cleanLabel = (priceLabel || '').trim();
  if (locale === 'id') {
    if (cleanLabel) {
      if (/(?:\bRp\.?\s*\d|\bIDR\b)/i.test(cleanLabel)) {
        return cleanLabel;
      }
      if (/^\d[\d.,\s]*$/.test(cleanLabel)) {
        return `Rp${cleanLabel}`;
      }
      if (priceIdr !== null && priceIdr !== undefined && !Number.isNaN(Number(priceIdr))) {
        return `${formatCurrencyForLocale(priceIdr, 'id')} (${cleanLabel})`;
      }
      return cleanLabel;
    }
    return formatCurrencyForLocale(priceIdr, 'id');
  }
  if (cleanLabel) {
    const converted = convertIdrTextForLocale(cleanLabel, locale);
    if (converted !== cleanLabel) return converted;
    const cfg = getCurrencyForLocale(locale);
    if (cleanLabel.includes(cfg.symbol) || cleanLabel.includes(cfg.code)) {
      return cleanLabel;
    }
    if (priceIdr !== null && priceIdr !== undefined && !Number.isNaN(Number(priceIdr))) {
      return `${formatCurrencyForLocale(priceIdr, locale)} (${cleanLabel})`;
    }
    return cleanLabel;
  }
  return formatCurrencyForLocale(priceIdr, locale);
}

export function formatEbookPriceForLocale(
  priceIdr: number,
  priceUsd: number | undefined,
  locale: LocaleCode
): string {
  if (locale === 'id') {
    return formatCurrencyAmount(priceIdr, 'id');
  }
  if (locale === 'en' && priceUsd !== undefined && priceUsd !== null && !Number.isNaN(Number(priceUsd))) {
    return formatCurrencyAmount(Number(priceUsd), 'en');
  }
  return formatCurrencyForLocale(priceIdr, locale);
}

export function normalizeServicePhotos(
  galleryImages?: (string | null | undefined)[] | null,
  featuredImage?: string | null
): string[] {
  const seen = new Set<string>();
  const result: string[] = [];

  const pushUnique = (raw?: string | null) => {
    const trimmed = typeof raw === 'string' ? raw.trim() : '';
    if (!trimmed || seen.has(trimmed)) return;
    seen.add(trimmed);
    result.push(trimmed);
  };

  pushUnique(featuredImage);
  if (Array.isArray(galleryImages)) {
    for (const img of galleryImages) {
      if (result.length >= MAX_SERVICE_PHOTOS) break;
      pushUnique(img);
    }
  }

  return result.slice(0, MAX_SERVICE_PHOTOS);
}

export function normalizeItinerary(itinerary?: string[] | string | null): string[] {
  if (!itinerary) return [];
  const list = Array.isArray(itinerary) ? itinerary : String(itinerary).split(/\r?\n/);
  return list.map((item) => String(item).trim()).filter(Boolean);
}
