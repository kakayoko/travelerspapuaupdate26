import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateBookingInput,
  validateContactInput,
  validateEbookOrderInput,
  validateTestimonialInput,
  validateNewUserInput,
  summarizeRegisteredUsers,
  canDeleteUser,
  generateBookingCode,
  generateEbookOrderCode,
  formatIdr,
  formatUsd,
  calculateEbookOrderTotal,
  buildEbookWhatsAppOrderUrl,
  escapeCsvCell,
  hasPermission,
  slugify,
} from './validation';
import {
  BASE_TRANSLATIONS,
  SUPPORTED_LANGUAGES,
  translate,
  extractLocaleFromPath,
} from './i18n';
import { getDb } from '../../server/db';
import { getLocalizedCategory, getLocalizedService, getLocalizedTestimonial } from './localize';

test('supports all 6 requested website languages', () => {
  assert.equal(SUPPORTED_LANGUAGES.length, 6);
  const codes = SUPPORTED_LANGUAGES.map((l) => l.code);
  assert.deepEqual(codes, ['id', 'en', 'it', 'zh', 'fr', 'ru']);
});

test('every translation dictionary covers all Indonesian UI keys', () => {
  const baseKeys = Object.keys(BASE_TRANSLATIONS.id);
  for (const lang of SUPPORTED_LANGUAGES) {
    for (const key of baseKeys) {
      const value = BASE_TRANSLATIONS[lang.code]?.[key];
      assert.ok(value && value.trim().length > 0, `Missing translation key ${key} for ${lang.code}`);
    }
  }
});

test('translates keys across all 6 languages and respects overrides', () => {
  assert.equal(translate('id', 'nav.home'), 'Beranda');
  assert.equal(translate('en', 'nav.home'), 'Home');
  assert.equal(translate('it', 'nav.gallery'), 'Galleria');
  assert.equal(translate('zh', 'nav.home'), '首页');
  assert.equal(translate('fr', 'nav.home'), 'Accueil');
  assert.equal(translate('ru', 'nav.home'), 'Главная');
  assert.equal(
    translate('en', 'nav.home', { en: { 'nav.home': 'Start Page' } }),
    'Start Page'
  );
});

test('extracts locale prefix from URL paths cleanly', () => {
  assert.deepEqual(extractLocaleFromPath('/en/jelajah'), { locale: 'en', strippedPath: '/jelajah' });
  assert.deepEqual(extractLocaleFromPath('/zh/galeri'), { locale: 'zh', strippedPath: '/galeri' });
  assert.deepEqual(extractLocaleFromPath('/ru'), { locale: 'ru', strippedPath: '/' });
  assert.deepEqual(extractLocaleFromPath('/id'), { locale: 'id', strippedPath: '/' });
  assert.deepEqual(extractLocaleFromPath('/jelajah'), { locale: null, strippedPath: '/jelajah' });
});

test('validates booking input strictly and rejects invalid dates/email', () => {
  const invalid = validateBookingInput({
    service_id: 0,
    full_name: 'A',
    email: 'not-an-email',
    whatsapp: '123',
    country: '',
    arrival_date: '2026-12-20',
    departure_date: '2026-12-18',
    guests_count: 0,
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.service_id);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.whatsapp);
  assert.ok(invalid.errors.departure_date);

  const valid = validateBookingInput({
    service_id: 1,
    full_name: 'Budi Santoso',
    email: 'budi@example.com',
    whatsapp: '+628214959955',
    country: 'Indonesia',
    arrival_date: '2026-12-20',
    departure_date: '2026-12-23',
    guests_count: 2,
    rooms_count: 1,
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('validates contact input', () => {
  const invalid = validateContactInput({ name: '', email: 'bad', whatsapp: '1', subject: 'hi', message: 'short' });
  assert.equal(invalid.valid, false);
  const valid = validateContactInput({
    name: 'Sari Papua',
    email: 'sari@example.com',
    whatsapp: '+6281234567890',
    subject: 'Tanya jadwal kapal',
    message: 'Halo tim Travelerspapua, mohon info ketersediaan homestay bulan depan.',
  });
  assert.equal(valid.valid, true);
});

test('validates e-book order input and computes IDR/USD totals + WhatsApp link', () => {
  const invalid = validateEbookOrderInput({
    ebook_id: 0,
    currency: 'EUR' as never,
    quantity: 0,
    buyer_name: 'A',
    buyer_email: 'wrong',
    buyer_whatsapp: '123',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.ebook_id);
  assert.ok(invalid.errors.currency);
  assert.ok(invalid.errors.quantity);
  assert.ok(invalid.errors.buyer_email);
  assert.ok(invalid.errors.buyer_whatsapp);

  const valid = validateEbookOrderInput({
    ebook_id: 1,
    currency: 'USD',
    quantity: 2,
    buyer_name: 'Lukas Meyer',
    buyer_email: 'lukas@example.com',
    buyer_whatsapp: '+491701234567',
  });
  assert.equal(valid.valid, true);

  assert.equal(formatIdr(150000), 'Rp150.000');
  assert.equal(formatUsd(10), '$10 USD');
  assert.equal(generateEbookOrderCode(new Date('2026-06-15T10:00:00Z'), 'XY99'), 'TP-EBK-20260615-XY99');

  const idrCalc = calculateEbookOrderTotal('IDR', 150000, 10, 2);
  assert.equal(idrCalc.totalAmount, 300000);
  assert.equal(idrCalc.formattedTotal, 'Rp300.000');

  const usdCalc = calculateEbookOrderTotal('USD', 150000, 10, 2);
  assert.equal(usdCalc.totalAmount, 20);
  assert.equal(usdCalc.formattedTotal, '$20 USD');

  const waUrl = buildEbookWhatsAppOrderUrl({
    adminWhatsapp: '+62 821-4959-955',
    ebookTitle: 'Panduan Saku Selat Dampier & Raja Ampat 2026',
    currency: 'IDR',
    unitPrice: 150000,
    quantity: 1,
    orderCode: 'TP-EBK-20260615-XY99',
  });
  assert.ok(waUrl.startsWith('https://wa.me/628214959955?text='));
  assert.ok(decodeURIComponent(waUrl).includes('Rp150.000'));
  assert.ok(decodeURIComponent(waUrl).includes('TP-EBK-20260615-XY99'));
});

test('generates deterministic booking code format and formats IDR', () => {
  const code = generateBookingCode(new Date('2026-06-15T10:00:00Z'), 'AB12');
  assert.equal(code, 'TP-20260615-AB12');
  assert.equal(formatIdr(1000000), 'Rp1.000.000');
  assert.equal(slugify('Homestay Yenbeser & Snorkeling'), 'homestay-yenbeser-snorkeling');
});

test('escapes CSV cells with commas, quotes, or newlines', () => {
  assert.equal(escapeCsvCell('simple'), 'simple');
  assert.equal(escapeCsvCell('Sorong, Papua'), '"Sorong, Papua"');
  assert.equal(escapeCsvCell('Say "Halo"'), '"Say ""Halo"""');
});

test('enforces Super Admin full access and scoped Admin permissions', () => {
  assert.equal(hasPermission({ role_slug: 'super_admin', permissions: [] }, 'manage_users'), true);
  assert.equal(hasPermission({ role_slug: 'admin', permissions: ['manage_bookings'] }, 'manage_bookings'), true);
  assert.equal(hasPermission({ role_slug: 'admin', permissions: ['manage_bookings'] }, 'manage_users'), false);
});

test('includes Transportasi Speedboat category and service localized in all 6 languages', () => {
  const db = getDb();
  const cat = db.service_categories.find((c) => c.slug === 'transportasi-speedboat');
  const srv = db.services.find((s) => s.slug === 'transportasi-speedboat-raja-ampat');
  assert.ok(cat, 'Missing transportasi-speedboat category');
  assert.ok(srv, 'Missing transportasi-speedboat-raja-ampat service');

  for (const lang of SUPPORTED_LANGUAGES) {
    const locCat = getLocalizedCategory(cat, lang.code);
    const locSrv = getLocalizedService(srv, lang.code, db.service_categories);
    assert.ok(locCat.name.trim().length > 0, `Missing category name for ${lang.code}`);
    assert.ok(locSrv.name.trim().length > 0, `Missing service name for ${lang.code}`);
    assert.ok(locSrv.short_description.trim().length > 0, `Missing service description for ${lang.code}`);
    if (lang.code !== 'id') {
      assert.notEqual(locSrv.name, srv.name, `Service name was not translated for ${lang.code}`);
    }
  }
});

test('validates testimonial input (name, origin country, 1-5 star rating, review text) and localizes review text', () => {
  const invalid = validateTestimonialInput({
    guest_name: 'A',
    origin_country: '',
    rating: 6,
    quote: 'ok',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.guest_name);
  assert.ok(invalid.errors.origin_country);
  assert.ok(invalid.errors.rating);
  assert.ok(invalid.errors.quote);

  const valid = validateTestimonialInput({
    guest_name: 'Andi Pratama',
    origin_country: 'Indonesia',
    rating: 5,
    quote: 'Pelayanan sangat ramah, speedboat tepat waktu dan homestay bersih.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});

  const localized = getLocalizedTestimonial(
    {
      id: 1,
      guest_name: 'Andi Pratama',
      origin_country: 'Indonesia',
      service_visited: '',
      rating: 5,
      quote: 'Pelayanan sangat ramah.',
      consent_verified: true,
      is_published: true,
      visit_date: '2026-12-09',
      translations: {
        en: { quote: 'Very friendly service.', origin_country: 'Indonesia' },
      },
      created_at: '2026-12-09T00:00:00.000Z',
      updated_at: '2026-12-09T00:00:00.000Z',
    },
    'en'
  );
  assert.equal(localized.quote, 'Very friendly service.');
});

test('validates new user input, enforces delete guards, and summarizes registered users', () => {
  const invalid = validateNewUserInput({
    name: 'A',
    email: 'invalid-email',
    password: '123',
    role_id: 0,
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.password);
  assert.ok(invalid.errors.role_id);

  const valid = validateNewUserInput({
    name: 'Staf Sorong',
    email: 'sorong@travelerspapua.com',
    password: 'PasswordAman2026!',
    role_id: 2,
  });
  assert.equal(valid.valid, true);

  const users = [
    { id: 1, role_slug: 'super_admin' as const, is_active: true, last_login_at: '2026-12-09T01:00:00Z' },
    { id: 2, role_slug: 'admin' as const, is_active: true, last_login_at: undefined },
    { id: 3, role_slug: 'admin' as const, is_active: false, last_login_at: '2026-12-01T00:00:00Z' },
  ];

  const summary = summarizeRegisteredUsers(users);
  assert.deepEqual(summary, {
    total: 3,
    active: 2,
    inactive: 1,
    superAdmins: 1,
    admins: 2,
    loggedIn: 2,
    neverLoggedIn: 1,
  });

  // Cannot delete self
  assert.equal(canDeleteUser(users, 1, 1).allowed, false);
  // Cannot delete only remaining active super_admin
  assert.equal(canDeleteUser(users, 1, 2).allowed, false);
  // Can delete normal admin
  assert.equal(canDeleteUser(users, 2, 1).allowed, true);
});
