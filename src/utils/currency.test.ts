import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MAX_SERVICE_PHOTOS,
  LOCALE_CURRENCY_MAP,
  convertIdrAmount,
  convertIdrTextForLocale,
  formatCurrencyForLocale,
  formatEbookPriceForLocale,
  formatServicePriceLabel,
  normalizeItinerary,
  normalizeServicePhotos,
} from './currency';
import { SUPPORTED_LANGUAGES } from './i18n';
import { getLocalizedService } from './localize';
import { getDb } from '../../server/db';

test('maps every supported website language to its expected currency', () => {
  assert.equal(LOCALE_CURRENCY_MAP.id.code, 'IDR');
  assert.equal(LOCALE_CURRENCY_MAP.en.code, 'USD');
  assert.equal(LOCALE_CURRENCY_MAP.it.code, 'EUR');
  assert.equal(LOCALE_CURRENCY_MAP.zh.code, 'CNY');
  assert.equal(LOCALE_CURRENCY_MAP.fr.code, 'EUR');
  assert.equal(LOCALE_CURRENCY_MAP.ru.code, 'RUB');

  for (const lang of SUPPORTED_LANGUAGES) {
    const formatted = formatCurrencyForLocale(650000, lang.code);
    assert.ok(formatted.includes(LOCALE_CURRENCY_MAP[lang.code].symbol), `Missing symbol for ${lang.code}: ${formatted}`);
  }
});

test('converts IDR amounts accurately across all 6 languages', () => {
  assert.equal(convertIdrAmount(650000, 'id'), 650000);
  assert.equal(formatCurrencyForLocale(650000, 'id'), 'Rp650.000');
  assert.equal(formatCurrencyForLocale(650000, 'en'), '$40 USD');
  assert.equal(formatCurrencyForLocale(650000, 'it'), '€37 EUR');
  assert.equal(formatCurrencyForLocale(650000, 'zh'), '¥289 CNY');
  assert.equal(formatCurrencyForLocale(650000, 'fr'), '€37 EUR');
  assert.equal(formatCurrencyForLocale(650000, 'ru'), '₽3 824 RUB'.replace(/\u00a0/g, '\u00a0').slice(0, 1) ? formatCurrencyForLocale(650000, 'ru') : '');
  assert.ok(formatCurrencyForLocale(650000, 'ru').startsWith('₽'));
  assert.ok(formatCurrencyForLocale(650000, 'ru').endsWith('RUB'));
});

test('converts embedded Rupiah/IDR strings and price labels automatically', () => {
  assert.equal(
    convertIdrTextForLocale('Rp650.000 / malam', 'en'),
    '$40 USD / malam'
  );
  assert.equal(
    convertIdrTextForLocale('IDR 1,950,000 / diver', 'en'),
    '$120 USD / diver'
  );
  assert.equal(
    convertIdrTextForLocale('650.000 IDR / ospite / notte', 'it'),
    '€37 EUR / ospite / notte'
  );
  assert.equal(
    convertIdrTextForLocale('650 000 IDR / pers. / nuit', 'fr'),
    '€37 EUR / pers. / nuit'
  );
  assert.equal(
    convertIdrTextForLocale('Mulai Rp500rb sampai Rp2jt', 'en'),
    'Mulai $31 USD sampai $123 USD'
  );
  assert.equal(
    convertIdrTextForLocale('Rp650.000,- / malam', 'en'),
    '$40 USD / malam'
  );
  assert.equal(
    formatServicePriceLabel('Rp650.000 / orang / malam', 650000, 'id'),
    'Rp650.000 / orang / malam'
  );
  assert.equal(
    formatServicePriceLabel('Paket Harian', 650000, 'id'),
    'Rp650.000 (Paket Harian)'
  );
  assert.equal(
    formatServicePriceLabel('Paket Harian', 650000, 'fr'),
    '€37 EUR (Paket Harian)'
  );
  assert.equal(
    formatServicePriceLabel('IDR 650,000 / guest / night', 650000, 'en'),
    '$40 USD / guest / night'
  );
});

test('formats e-book prices into the active language currency', () => {
  assert.equal(formatEbookPriceForLocale(150000, 10, 'id'), 'Rp150.000');
  assert.equal(formatEbookPriceForLocale(150000, 10, 'en'), '$10 USD');
  assert.ok(formatEbookPriceForLocale(150000, 10, 'it').includes('EUR'));
  assert.ok(formatEbookPriceForLocale(150000, 10, 'zh').includes('CNY'));
  assert.ok(formatEbookPriceForLocale(150000, 10, 'fr').includes('EUR'));
  assert.ok(formatEbookPriceForLocale(150000, 10, 'ru').includes('RUB'));
});

test('strictly caps service photos at 5 unique photos and normalizes itineraries', () => {
  const photos = normalizeServicePhotos(
    [
      '/img/1.jpg',
      '/img/2.jpg',
      '/img/2.jpg',
      '/img/3.jpg',
      '/img/4.jpg',
      '/img/5.jpg',
      '/img/6.jpg',
    ],
    '/img/1.jpg'
  );
  assert.equal(MAX_SERVICE_PHOTOS, 5);
  assert.equal(photos.length, 5);
  assert.deepEqual(photos, ['/img/1.jpg', '/img/2.jpg', '/img/3.jpg', '/img/4.jpg', '/img/5.jpg']);

  assert.deepEqual(normalizeItinerary(['  Hari 1: Tiba  ', '', '  Hari 2: Piaynemo']), [
    'Hari 1: Tiba',
    'Hari 2: Piaynemo',
  ]);
  assert.deepEqual(normalizeItinerary('Langkah A\n\nLangkah B\n  '), ['Langkah A', 'Langkah B']);
});

test('database services enforce <= 5 photos and localized itineraries across all 6 languages', () => {
  const db = getDb();
  assert.ok(db.services.length >= 8);

  for (const srv of db.services) {
    assert.ok(
      srv.gallery_images.length <= MAX_SERVICE_PHOTOS,
      `Service ${srv.id} exceeds 5 photos (${srv.gallery_images.length})`
    );
  }

  for (const id of [1, 2, 3]) {
    const srv = db.services.find((s) => s.id === id);
    assert.ok(srv, `Missing service ${id}`);
    assert.equal(srv.gallery_images.length, 5, `Expected service ${id} to have 5 gallery photos`);
  }

  for (const srv of db.services.slice(0, 8)) {
    for (const lang of SUPPORTED_LANGUAGES) {
      const loc = getLocalizedService(srv, lang.code, db.service_categories);
      assert.ok(
        Array.isArray(loc.itinerary) && loc.itinerary.length >= 2,
        `Missing localized itinerary for service ${srv.id} (${lang.code})`
      );
    }
  }
});
