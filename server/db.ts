import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import type {
  ActivityLog,
  AgentProfile,
  Article,
  ArticleCategory,
  Booking,
  CommissionPayout,
  CommissionRecord,
  ContactMessage,
  ETicket,
  Ebook,
  EbookOrder,
  ExpenseRecord,
  GalleryItem,
  GuestProfile,
  NotificationItem,
  PasswordResetRequest,
  PaymentTransaction,
  PermissionKey,
  RefundRecord,
  Role,
  Service,
  ServiceCategory,
  TeamMember,
  Testimonial,
  TicketCheckin,
  TranslationOverrides,
  TravelGuideStep,
  TripReport,
  TripSchedule,
  User,
  WebsiteSettings,
} from '../src/types';
import { applySeedTranslations } from './seedTranslations';
import {
  ADMIN_DEFAULT_PERMISSIONS,
  buildDefaultRoles,
  createOperationalSeed,
  DEFAULT_PAYMENT_BANKS,
  SUPER_ADMIN_PERMISSIONS,
} from './dbMigrations';
import { computeBookingPaymentLedger } from '../src/utils/travelSystem';
import { normalizeServicePhotos } from '../src/utils/currency';

export interface StoredUser extends User {
  password_hash: string;
}

export interface DatabaseSchema {
  roles: Role[];
  users: StoredUser[];
  guest_profiles: GuestProfile[];
  agent_profiles: AgentProfile[];
  service_categories: ServiceCategory[];
  services: Service[];
  trip_schedules: TripSchedule[];
  bookings: Booking[];
  payments: PaymentTransaction[];
  refunds: RefundRecord[];
  tickets: ETicket[];
  ticket_checkins: TicketCheckin[];
  commissions: CommissionRecord[];
  commission_payouts: CommissionPayout[];
  expenses: ExpenseRecord[];
  trip_reports: TripReport[];
  notifications: NotificationItem[];
  ebooks: Ebook[];
  ebook_orders: EbookOrder[];
  travel_guides: TravelGuideStep[];
  article_categories: ArticleCategory[];
  articles: Article[];
  team_members: TeamMember[];
  galleries: GalleryItem[];
  testimonials: Testimonial[];
  contact_messages: ContactMessage[];
  website_settings: WebsiteSettings;
  translations: TranslationOverrides;
  password_resets: PasswordResetRequest[];
  activity_logs: ActivityLog[];
}

const APP_ROOT =
  typeof __dirname !== 'undefined' && fs.existsSync(path.resolve(__dirname, 'package.json'))
    ? __dirname
    : process.cwd();
const DATA_DIR = path.resolve(APP_ROOT, 'data');
const DB_FILE = path.join(DATA_DIR, 'travelerspapua.db.json');

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(keyHex, 'hex');
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

const ALL_PERMISSIONS: PermissionKey[] = SUPER_ADMIN_PERMISSIONS;

function createSeedData(): DatabaseSchema {
  const now = new Date().toISOString();

  const roles: Role[] = buildDefaultRoles(now);

  const users: StoredUser[] = [
    {
      id: 1,
      name: 'Founder Travelerspapua',
      email: 'superadmin@travelerspapua.com',
      phone: '+628214959955',
      role_id: 1,
      role_slug: 'super_admin',
      permissions: ALL_PERMISSIONS,
      is_active: true,
      password_hash: hashPassword('PapuaAdmin2026!'),
      created_at: now,
      updated_at: now,
    },
    {
      id: 2,
      name: 'Koordinator Waisai',
      email: 'admin@travelerspapua.com',
      phone: '+628214959955',
      role_id: 2,
      role_slug: 'admin',
      permissions: ADMIN_DEFAULT_PERMISSIONS,
      is_active: true,
      password_hash: hashPassword('WaisaiStaff2026!'),
      created_at: now,
      updated_at: now,
    },
    {
      id: 3,
      name: 'Nadia Kusuma',
      email: 'guest@travelerspapua.com',
      phone: '+6281234567890',
      role_id: 3,
      role_slug: 'guest',
      permissions: [],
      is_active: true,
      password_hash: hashPassword('GuestPapua2026!'),
      created_at: now,
      updated_at: now,
    },
    {
      id: 4,
      name: 'Papua Horizon Travel (Rionaldo)',
      email: 'agent@travelerspapua.com',
      phone: '+628114820991',
      role_id: 4,
      role_slug: 'agent',
      permissions: [],
      is_active: true,
      password_hash: hashPassword('AgentPapua2026!'),
      created_at: now,
      updated_at: now,
    },
    {
      id: 5,
      name: 'Nusantara Bahari Tour',
      email: 'nusantara.agent@example.com',
      phone: '+6285299104432',
      role_id: 4,
      role_slug: 'agent',
      permissions: [],
      is_active: false,
      password_hash: hashPassword('AgentPending2026!'),
      created_at: now,
      updated_at: now,
    },
  ];

  const service_categories: ServiceCategory[] = [
    {
      id: 1,
      name: 'Homestay & Resort',
      slug: 'homestay-resort',
      description: 'Penginapan tepi pantai dan atas air milik masyarakat adat & pengelola lokal di Selat Dampier.',
      sort_order: 1,
      is_active: true,
      translations: {
        en: { name: 'Homestays & Resorts', description: 'Beachfront and overwater stays run by indigenous Papuan hosts across the Dampier Strait.' },
      },
      created_at: now,
      updated_at: now,
    },
    {
      id: 2,
      name: 'Diving & Snorkeling',
      slug: 'diving-snorkeling',
      description: 'Pusat selam terverifikasi dan pemandu snorkeling lokal di terumbu karang terbaik Raja Ampat.',
      sort_order: 2,
      is_active: true,
      translations: {
        en: { name: 'Diving & Snorkeling', description: 'Verified dive centers and local snorkeling guides across Raja Ampat coral reefs.' },
      },
      created_at: now,
      updated_at: now,
    },
    {
      id: 3,
      name: 'Open Trip & Private Trip',
      slug: 'open-private-trip',
      description: 'Perjalanan perahu ke Piaynemo, Wayag, Teluk Kabui, dan wisata kota Sorong.',
      sort_order: 3,
      is_active: true,
      translations: {
        en: { name: 'Open & Private Trips', description: 'Boat excursions to Piaynemo, Wayag, Kabui Bay, and Sorong city routes.' },
      },
      created_at: now,
      updated_at: now,
    },
    {
      id: 4,
      name: 'Tiket Kapal Sorong–Waisai',
      slug: 'tiket-kapal',
      description: 'Koordinasi pemesanan tiket kapal cepat rute Sorong–Waisai PP termasuk antar-jemput dermaga.',
      sort_order: 4,
      is_active: true,
      translations: {
        en: { name: 'Sorong–Waisai Ferry Tickets', description: 'Fast ferry ticket coordination between Sorong and Waisai with port assistance.' },
      },
      created_at: now,
      updated_at: now,
    },
    {
      id: 5,
      name: 'Transportasi Darat (Waisai)',
      slug: 'transportasi-waisai',
      description: 'Mobil dan pengemudi lokal di Pulau Waigeo untuk transfer pelabuhan, bandara, dan tur darat.',
      sort_order: 5,
      is_active: true,
      translations: {
        en: { name: 'Land Transport (Waisai)', description: 'Local drivers and vehicles on Waigeo Island for port and airport transfers.' },
      },
      created_at: now,
      updated_at: now,
    },
    {
      id: 6,
      name: 'Transportasi Darat (Sorong)',
      slug: 'transportasi-sorong',
      description: 'Penjemputan Bandara Domine Eduard Osok (SOQ) menuju Pelabuhan Rakyat Sorong atau hotel.',
      sort_order: 6,
      is_active: true,
      translations: {
        en: { name: 'Land Transport (Sorong)', description: 'Airport pickups from DEO Sorong to Sorong Harbor or city hotels.' },
      },
      created_at: now,
      updated_at: now,
    },
    {
      id: 7,
      name: 'Merchandise & Oleh-oleh',
      slug: 'merchandise-oleh-oleh',
      description: 'Noken asli Papua, ukiran kayu, kopi pegunungan Papua, dan perlengkapan perjalanan ramah karang.',
      sort_order: 8,
      is_active: true,
      translations: {
        en: { name: 'Merchandise & Souvenirs', description: 'Authentic Papuan Noken bags, local carvings, highland coffee, and reef-safe gear.' },
      },
      created_at: now,
      updated_at: now,
    },
    {
      id: 8,
      name: 'Transportasi Speedboat',
      slug: 'transportasi-speedboat',
      description: 'Charter dan transfer speedboat antar pulau dari Sorong, Waisai, dan seluruh kampung wisata di Raja Ampat.',
      sort_order: 5,
      is_active: true,
      translations: {
        en: { name: 'Speedboat Transport', description: 'Private speedboat charters and inter-island transfers across Sorong, Waisai, and Raja Ampat islands.' },
      },
      created_at: now,
      updated_at: now,
    },
  ];

  const services: Service[] = [
    {
      id: 1,
      category_id: 1,
      category_name: 'Homestay & Resort',
      category_slug: 'homestay-resort',
      name: 'Yenbeser Lagoon Overwater Homestay',
      slug: 'yenbeser-lagoon-overwater-homestay',
      short_description: 'Bungalow kayu di atas air jernih Kampung Yenbeser dengan akses langsung house reef dan makan 3x sehari.',
      full_description:
        'Terletak di pesisir tenang Kampung Yenbeser, Pulau Gam, homestay ini dikelola langsung oleh keluarga lokal yang telah diverifikasi tim DAMPIER. Kamar dilengkapi kelambu, kasur bersih, colokan listrik sore–pagi, serta dermaga pribadi untuk snorkeling langsung di depan kamar.',
      price_idr: 650000,
      price_label: 'Rp650.000 / orang / malam (termasuk makan 3x)',
      location: 'Pulau Gam, Selat Dampier',
      duration_label: 'Minimal 2 Malam (Check-in 14:00 WIT)',
      meeting_point: 'Pelabuhan Waisai (penjemputan perahu 35 menit)',
      itinerary: [
        'Hari 1: Penjemputan di Pelabuhan Waisai menuju Kampung Yenbeser & check-in bungalow atas air.',
        'Hari 1 Sore: Snorkeling santai di house reef depan homestay dan menikmati matahari terbenam.',
        'Hari 2 Pagi: Sarapan lokal, eksplorasi terumbu karang Selat Dampier & pengamatan burung cenderawasih.',
        'Hari 2 Siang: Makan siang hangat di dermaga kayu, istirahat & foto di laguna jernih Yenbeser.',
        'Hari 3 Pagi: Sarapan, persiapan check-out dan pengantaran perahu kembali ke Pelabuhan Waisai.',
      ],
      facilities: ['Makan 3x sehari (menu lokal segar)', 'Kopi, teh & air minum isi ulang', 'Dermaga snorkeling langsung', 'Kamar mandi bersih & kelambu', 'Listrik genset 18.00–06.00 WIT'],
      exclusions: [
        'Kartu konservasi BLUD Raja Ampat Rp1.000.000',
        'Tiket kapal cepat Sorong–Waisai Rp175.000',
      ],
      requirements: [
        'Paspor atau KTP aktif saat check-in',
        'Tabir surya ramah karang',
      ],
      additional_info: 'Jarak tempuh perahu sekitar 35 menit dari Pelabuhan Waisai. Tim kami membantu mengatur perahu penjemputan langsung dari dermaga.',
      cancellation_policy: 'Pembatalan H-14 mendapat pengembalian penuh kecuali biaya transfer bank. Perubahan jadwal fleksibel menyesuaikan ketersediaan kamar.',
      contact_whatsapp: 'https://wa.me/628214959955',
      featured_image: '/src/assets/images/dampier_homestay_1796791820739.jpg',
      gallery_images: [
        '/src/assets/images/dampier_homestay_1796791820739.jpg',
        '/src/assets/images/hero_raja_ampat_1796791820892.jpg',
        '/src/assets/images/diving_coral_reef_1796791819771.jpg',
        '/src/assets/images/misool_raja_ampat_lagoon_1796827875267.jpg',
        '/src/assets/images/speedboat_sorong_waisai_1796791821367.jpg',
      ],
      is_published: true,
      is_featured: true,
      sort_order: 1,
      translations: {
        en: {
          name: 'Yenbeser Lagoon Overwater Homestay',
          short_description: 'Timber overwater bungalows in Yenbeser Village with direct house-reef access and 3 daily home-cooked meals.',
          full_description: 'Located along the calm shore of Yenbeser Village on Gam Island, this homestay is run by a local Papuan family verified in person by our DAMPIER team. Includes clean bedding, mosquito nets, evening generator power, and a private snorkeling jetty.',
          price_label: 'IDR 650,000 / guest / night (3 meals included)',
        },
      },
      created_at: now,
      updated_at: now,
      deleted_at: null,
    },
    {
      id: 2,
      category_id: 2,
      category_name: 'Diving & Snorkeling',
      category_slug: 'diving-snorkeling',
      name: 'Selat Dampier Reef Diving & Manta Trip',
      slug: 'selat-dampier-reef-diving-manta-trip',
      short_description: 'Paket 2–3 kali penyelaman di Cape Kri, Sardine Reef, dan Manta Sandy bersama dive guide bersertifikat.',
      full_description:
        'Jelajahi keanekaragaman hayati laut tertinggi di dunia bersama dive center mitra lokal di Kri dan Mansuar. Perahu dilengkapi rak tabung, jaket pelampung, P3K, oksigen darurat, serta makan siang hangat di pulau.',
      price_idr: 1950000,
      price_label: 'Rp1.950.000 / penyelam (2 dives + perahu)',
      location: 'Pulau Kri & Mansuar, Raja Ampat',
      itinerary: [
        '07:30 WIT: Persiapan perlengkapan & briefing keselamatan bersama dive guide bersertifikat.',
        '08:15 WIT: Penyelaman pertama di titik terumbu karang Cape Kri / Sardine Reef.',
        '10:30 WIT: Istirahat di pantai pasir putih, camilan & air minum hangat.',
        '11:30 WIT: Penyelaman kedua di Manta Sandy & makan siang di pulau sebelum kembali.',
      ],
      facilities: ['2x guided boat dive', 'Tabung & pemberat', 'Makan siang & air minum', 'Dive guide lokal berpengalaman', 'Peralatan keselamatan lengkap'],
      additional_info: 'Sertifikat selam minimal Open Water diperlukan. Penyewaan alat selam lengkap tersedia dengan biaya terpisah yang tertera transparan.',
      cancellation_policy: 'Jika cuaca atau gelombang dinyatakan tidak aman oleh kapten dan Syahbandar, jadwal digeser atau biaya dikembalikan.',
      contact_whatsapp: 'https://wa.me/628214959955',
      featured_image: '/src/assets/images/diving_coral_reef_1796791819771.jpg',
      gallery_images: [
        '/src/assets/images/diving_coral_reef_1796791819771.jpg',
        '/src/assets/images/hero_raja_ampat_1796791820892.jpg',
        '/src/assets/images/misool_raja_ampat_lagoon_1796827875267.jpg',
        '/src/assets/images/dampier_homestay_1796791820739.jpg',
        '/src/assets/images/speedboat_sorong_waisai_1796791821367.jpg',
      ],
      is_published: true,
      is_featured: true,
      sort_order: 2,
      translations: {
        en: {
          name: 'Dampier Strait Reef Diving & Manta Trip',
          short_description: '2-dive boat excursion to Cape Kri, Sardine Reef, and Manta Sandy with certified local dive guides.',
          price_label: 'IDR 1,950,000 / diver (2 dives + boat)',
        },
      },
      created_at: now,
      updated_at: now,
      deleted_at: null,
    },
    {
      id: 3,
      category_id: 3,
      category_name: 'Open Trip & Private Trip',
      category_slug: 'open-private-trip',
      name: 'Piaynemo, Telaga Bintang & Pasir Timbul Private Boat',
      slug: 'piaynemo-telaga-bintang-private-boat',
      short_description: 'Perjalanan sehari penuh dengan speedboat bermesin ganda menuju gugusan karst Piaynemo dan Desa Sauwandarek.',
      full_description:
        'Rute ikonik Raja Ampat yang dirancang agar nyaman dan tidak terburu-buru. Anda akan berangkat pagi dari Waisai atau homestay di Selat Dampier menuju puncak pandang Piaynemo, Telaga Bintang, berenang bersama ikan di dermaga Sauwandarek, dan singgah di Pasir Timbul saat air surut.',
      price_idr: 5800000,
      price_label: 'Rp5.800.000 / perahu (maks. 8 orang)',
      location: 'Piaynemo & Sauwandarek, Raja Ampat',
      itinerary: [
        '07:30 WIT: Berangkat dari Waisai atau dermaga homestay dengan speedboat bermesin ganda.',
        '09:30 WIT: Trekking ringan ke puncak karst Piaynemo & Telaga Bintang.',
        '12:00 WIT: Istirahat makan siang & snorkeling di dermaga Kampung Wisata Sauwandarek.',
        '14:30 WIT: Singgah foto di hamparan Pasir Timbul saat air surut dan kembali sore.',
      ],
      facilities: ['Speedboat mesin ganda + BBM', 'Kapten & kru lokal berpengalaman', 'Jaket pelampung sesuai jumlah tamu', 'Kotak pendingin & air mineral', 'Koordinasi jam surut Pasir Timbul'],
      additional_info: 'Tarif perahu dihitung per unit perahu (bukan per kepala bila memesan private), sehingga lebih hemat untuk rombongan 4–8 orang.',
      cancellation_policy: 'Perubahan tanggal gratis hingga H-7. Pembatalan karena cuaca buruk mendapat penjadwalan ulang prioritas.',
      contact_whatsapp: 'https://wa.me/628214959955',
      featured_image: '/src/assets/images/hero_raja_ampat_1796791820892.jpg',
      gallery_images: [
        '/src/assets/images/hero_raja_ampat_1796791820892.jpg',
        '/src/assets/images/speedboat_sorong_waisai_1796791821367.jpg',
        '/src/assets/images/misool_raja_ampat_lagoon_1796827875267.jpg',
        '/src/assets/images/diving_coral_reef_1796791819771.jpg',
        '/src/assets/images/dampier_homestay_1796791820739.jpg',
      ],
      is_published: true,
      is_featured: true,
      sort_order: 3,
      translations: {
        en: {
          name: 'Piaynemo, Star Lagoon & Sandbank Private Boat',
          short_description: 'Full-day twin-engine speedboat charter to Piaynemo karst viewpoints and Sauwandarek Village.',
          price_label: 'IDR 5,800,000 / boat (up to 8 guests)',
        },
      },
      created_at: now,
      updated_at: now,
      deleted_at: null,
    },
    {
      id: 4,
      category_id: 4,
      category_name: 'Tiket Kapal Sorong–Waisai',
      category_slug: 'tiket-kapal',
      name: 'Koordinasi Tiket Kapal Cepat Sorong–Waisai PP',
      slug: 'tiket-kapal-cepat-sorong-waisai',
      short_description: 'Pengurusan tiket resmi kelas Ekonomi atau VIP keberangkatan 09:00 & 14:00 WIT tanpa antre di loket pelabuhan.',
      full_description:
        'Kami bantu mengamankan kursi kapal cepat (Bahari Express / Marina Express) rute Pelabuhan Rakyat Sorong – Pelabuhan Waisai serta membantu pengurusan retribusi pelabuhan dan panduan pengambilan kartu BLUD konservasi.',
      price_idr: 175000,
      price_label: 'Mulai Rp175.000 (WNI Ekonomi) · Rp300.000 (VIP)',
      location: 'Pelabuhan Sorong – Pelabuhan Waisai',
      facilities: ['Kursi resmi terkonfirmasi', 'Penyerahan boarding pass oleh kru di pelabuhan', 'Panduan pengurusan kartu BLUD Sorong', 'Informasi real-time perubahan jam sandar'],
      additional_info: 'Tarif resmi: VIP Rp300.000 · WNA Ekonomi Rp200.000 · WNI luar Raja Ampat Rp175.000 · KTP Raja Ampat Rp125.000. Retribusi pelabuhan Sorong Rp12.000 & Waisai Rp5.000.',
      cancellation_policy: 'Mengikuti aturan resmi operator kapal cepat Sorong–Waisai.',
      contact_whatsapp: 'https://wa.me/628214959955',
      featured_image: '/src/assets/images/speedboat_sorong_waisai_1796791821367.jpg',
      gallery_images: ['/src/assets/images/speedboat_sorong_waisai_1796791821367.jpg'],
      is_published: true,
      is_featured: true,
      sort_order: 4,
      created_at: now,
      updated_at: now,
      deleted_at: null,
    },
    {
      id: 5,
      category_id: 5,
      category_name: 'Transportasi Darat (Waisai)',
      category_slug: 'transportasi-waisai',
      name: 'Sewa Mobil & Transfer Bandara/Pelabuhan Waisai',
      slug: 'transportasi-darat-waisai',
      short_description: 'Layanan antar-jemput Pelabuhan Waisai, Bandara Marinda, Kali Biru Warsambin, dan belanja logistik di kota Waisai.',
      full_description:
        'Kendaraan MPV bersih dengan pengemudi lokal asli Waigeo yang hafal kondisi jalan, lokasi ATM aktif, konter Telkomsel, serta jalur menuju destinasi darat seperti Kali Biru dan titik pengamatan Cenderawasih.',
      price_idr: 750000,
      price_label: 'Mulai Rp250.000 (transfer) · Rp750.000 (sewa harian)',
      location: 'Waisai, Pulau Waigeo',
      facilities: ['Mobil ber-AC kapasitas 4–6 tamu', 'Pengemudi lokal berpengalaman', 'Termasuk BBM rute dalam kota Waisai', 'Bantuan singgah ATM / minimarket'],
      additional_info: 'Untuk rute jauh seperti Kali Biru atau Warsambin, harga disesuaikan jarak tempuh dan tertera jelas sebelum keberangkatan.',
      cancellation_policy: 'Gratis pembatalan hingga 24 jam sebelum penjemputan.',
      contact_whatsapp: 'https://wa.me/628214959955',
      featured_image: '/src/assets/images/team_papua_field_1796791822819.jpg',
      gallery_images: ['/src/assets/images/team_papua_field_1796791822819.jpg'],
      is_published: true,
      is_featured: false,
      sort_order: 5,
      created_at: now,
      updated_at: now,
      deleted_at: null,
    },
    {
      id: 6,
      category_id: 6,
      category_name: 'Transportasi Darat (Sorong)',
      category_slug: 'transportasi-sorong',
      name: 'Penjemputan Bandara DEO Sorong – Pelabuhan & Hotel',
      slug: 'transportasi-darat-sorong',
      short_description: 'Penjemputan tepat waktu untuk pesawat tiba pukul 06:00 WIT agar terkejar kapal pagi 09:00 WIT menuju Waisai.',
      full_description:
        'Penerbangan malam dari Jakarta atau Makassar tiba pagi di Bandara Domine Eduard Osok Sorong. Pengemudi kami menunggu di pintu kedatangan dengan papan nama, membantu bagasi, dan mengantar langsung ke Pelabuhan Rakyat Sorong atau hotel transit.',
      price_idr: 200000,
      price_label: 'Rp200.000 / mobil (maks. 4 penumpang + bagasi)',
      location: 'Kota Sorong, Papua Barat Daya',
      facilities: ['Pantauan jadwal kedatangan pesawat', 'Mobil MPV ber-AC', 'Driver lokal tepat waktu', 'Bantuan arah loket BLUD Pelabuhan Sorong'],
      additional_info: 'Tersedia juga layanan tur singkat Kota Sorong (Tembok Berlin, Pasar Jembatan Puri, atau oleh-oleh Papua) untuk jadwal kepulangan sore.',
      cancellation_policy: 'Menyesuaikan jadwal penerbangan bila terjadi keterlambatan maskapai.',
      contact_whatsapp: 'https://wa.me/628214959955',
      featured_image: '/src/assets/images/speedboat_sorong_waisai_1796791821367.jpg',
      gallery_images: ['/src/assets/images/speedboat_sorong_waisai_1796791821367.jpg'],
      is_published: true,
      is_featured: false,
      sort_order: 6,
      created_at: now,
      updated_at: now,
      deleted_at: null,
    },
    {
      id: 7,
      category_id: 7,
      category_name: 'Merchandise & Oleh-oleh',
      category_slug: 'merchandise-oleh-oleh',
      name: 'Paket Noken Asli & Kopi Pegunungan Papua',
      slug: 'noken-asli-kopi-pegunungan-papua',
      short_description: 'Karya pengrajin mama-mama Papua dan biji kopi Arabika pegunungan Papua dikemas rapi siap dibawa pulang.',
      full_description:
        'Setiap pembelian langsung mendukung perajin lokal di Sorong dan Raja Ampat. Paket berisi Noken anyaman tangan tradisional, 250g kopi Arabika Papua sangrai medium, dan stiker peta Selat Dampier.',
      price_idr: 350000,
      price_label: 'Rp350.000 / paket lengkap',
      location: 'Sorong & Waisai, Papua Barat Daya',
      facilities: ['Noken anyaman tangan pengrajin lokal', 'Kopi Arabika Papua 250g', 'Tas kemasan ramah lingkungan', 'Dapat diambil di Sorong atau dikirim'],
      additional_info: 'Motif Noken bersifat unik karena dibuat manual oleh pengrajin lokal.',
      cancellation_policy: 'Pesanan yang belum dikirim dapat dibatalkan kapan saja.',
      contact_whatsapp: 'https://wa.me/628214959955',
      featured_image: '/src/assets/images/ebook_raja_ampat_cover_1796791821949.jpg',
      gallery_images: ['/src/assets/images/ebook_raja_ampat_cover_1796791821949.jpg'],
      is_published: true,
      is_featured: false,
      sort_order: 8,
      created_at: now,
      updated_at: now,
      deleted_at: null,
    },
    {
      id: 8,
      category_id: 8,
      category_name: 'Transportasi Speedboat',
      category_slug: 'transportasi-speedboat',
      name: 'Charter & Transfer Speedboat Antar Pulau Raja Ampat',
      slug: 'transportasi-speedboat-raja-ampat',
      short_description: 'Layanan sewa speedboat cepat dan transfer antar pulau langsung dari Pelabuhan Sorong atau Waisai menuju homestay dan resort tujuan Anda.',
      full_description:
        'Butuh penyeberangan fleksibel tanpa menunggu jadwal kapal reguler atau perlu transfer antar pulau di Selat Dampier, Kabui, hingga Misool? Kami menyediakan speedboat bermesin ganda yang terawat lengkap dengan kapten lokal berpengalaman, jaket pelampung berstandar keselamatan, serta koordinasi sandar langsung di dermaga homestay maupun resort Anda.',
      price_idr: 2500000,
      price_label: 'Mulai Rp2.500.000 / trip (kapasitas 6–10 penumpang)',
      location: 'Sorong, Waisai & Kepulauan Raja Ampat',
      facilities: [
        'Speedboat bermesin ganda terawat',
        'Kapten & kru asli Raja Ampat berpengalaman',
        'Jaket pelampung sesuai jumlah penumpang',
        'Sudah termasuk BBM rute yang disepakati',
        'Koordinasi penjemputan langsung dari dermaga Waisai / Sorong',
      ],
      additional_info:
        'Tarif menyesuaikan rute jarak tempuh dan ukuran mesin kapal (2x40 PK, 2x85 PK, atau 2x150 PK). Estimasi biaya transparan dihitung sebelum keberangkatan.',
      cancellation_policy:
        'Gratis perubahan jadwal apabila kondisi cuaca atau gelombang tidak memungkinkan menurut penilaian kapten dan Syahbandar.',
      contact_whatsapp: 'https://wa.me/628214959955',
      featured_image: '/src/assets/images/speedboat_sorong_waisai_1796791821367.jpg',
      gallery_images: [
        '/src/assets/images/speedboat_sorong_waisai_1796791821367.jpg',
        '/src/assets/images/hero_raja_ampat_1796791820892.jpg',
      ],
      is_published: true,
      is_featured: true,
      sort_order: 5,
      created_at: now,
      updated_at: now,
      deleted_at: null,
    },
  ];

  const ebooks: Ebook[] = [
    {
      id: 1,
      title: 'Panduan Saku Selat Dampier & Raja Ampat 2026',
      subtitle: 'Panduan saku, bisa dibaca tanpa sinyal.',
      description:
        'Pulau demi pulau di Selat Dampier, peta DAMPIER Maps, biaya resmi, dan rencana perjalanan siap pakai, ditulis tim kami di Waisai.',
      cover_image: '/src/assets/images/ebook_raja_ampat_cover_1796791821949.jpg',
      pdf_url: '/api/public/ebooks/1/download',
      price_idr: 150000,
      price_usd: 10,
      cta_label: 'Order via WhatsApp Admin',
      external_link: '',
      sort_order: 1,
      is_active: true,
      translations: {
        en: {
          title: 'Dampier Strait & Raja Ampat Pocket Guide 2026',
          subtitle: 'Offline-ready pocket guide, readable without signal.',
          description: 'Island by island in the Dampier Strait, DAMPIER Maps, official fees, and ready-to-use itineraries written by our Waisai team.',
          cta_label: 'Order via Admin WhatsApp',
        },
      },
      created_at: now,
      updated_at: now,
      deleted_at: null,
    },
    {
      id: 2,
      title: 'Peta Dermaga, Jadwal Kapal & Checklist Sasi Standard',
      subtitle: 'Referensi cepat dari Bandara Sorong hingga ke Pulau.',
      description:
        'Berisi koordinat dermaga, aturan adat Sasi di kampung-kampung Raja Ampat, daftar barang bawaan ramah terumbu karang, dan estimasi biaya tunai.',
      cover_image: '/src/assets/images/hero_raja_ampat_1796791820892.jpg',
      pdf_url: '/api/public/ebooks/2/download',
      price_idr: 150000,
      price_usd: 10,
      cta_label: 'Order via WhatsApp Admin',
      external_link: '',
      sort_order: 2,
      is_active: true,
      translations: {
        en: {
          title: 'Harbor Map, Ferry Schedule & Sasi Standard Checklist',
          subtitle: 'Quick reference from Sorong Airport to the outer islands.',
          description: 'Includes jetty coordinates, Sasi customary marine guidelines, reef-safe packing checklist, and cash budgeting notes.',
          cta_label: 'Order via Admin WhatsApp',
        },
      },
      created_at: now,
      updated_at: now,
      deleted_at: null,
    },
  ];

  const travel_guides: TravelGuideStep[] = [
    {
      id: 1,
      step_number: 1,
      title: 'UANG TUNAI DAN ATM',
      summary: 'ATM hanya tersedia di Sorong dan Waisai; siapkan uang tunai sebelum menyeberang.',
      content:
        'ATM hanya ada di Sorong dan Waisai. Di kampung semuanya dibayar tunai. Pesanan di DAMPIER dibayar di depan dengan kartu atau transfer, jadi uang tunai yang dibawa cukup untuk jajan dan oleh-oleh. Di pulau tidak ada ATM, dan ATM Waisai sering kosong.',
      details: [
        { label: 'Lokasi ATM Terakhir', value: 'Kota Sorong & Kota Waisai' },
        { label: 'Transaksi di Kampung', value: 'Tunai Rupiah (IDR)' },
      ],
      is_active: true,
      sort_order: 1,
      updated_at: now,
    },
    {
      id: 2,
      step_number: 2,
      title: 'JARINGAN INTERNET',
      summary: 'Gunakan kartu SIM atau eSIM Telkomsel sebelum berlayar ke pulau.',
      content:
        'Hanya Telkomsel yang bisa diandalkan di Raja Ampat. Urus kartu SIM atau eSIM sebelum menyeberang, dan siapkan aplikasi yang memudahkan perjalanan di Indonesia.',
      details: [
        { label: 'Provider Andal', value: 'Telkomsel (SIM / eSIM)' },
        { label: 'Saran Persiapan', value: 'Unduh peta offline & panduan PDF sebelum berangkat' },
      ],
      is_active: true,
      sort_order: 2,
      updated_at: now,
    },
    {
      id: 3,
      step_number: 3,
      title: 'PENERBANGAN DAN KAPAL',
      summary: 'Jadwal kapal cepat Sorong–Waisai, tarif resmi kelas VIP & Ekonomi, dan retribusi pelabuhan.',
      content:
        'Penerbangan Jakarta ke Sorong biasanya berangkat malam dan tiba sekitar pukul 06:00 WIT. Usahakan keluar bandara paling lambat pukul 08:00 supaya terkejar kapal pagi ke Waisai. Kapal cepat antara Sorong dan Waisai menempuh sekitar dua jam.',
      details: [
        { label: 'Sorong ke Waisai', value: '09:00 WIT dan 14:00 WIT' },
        { label: 'Waisai ke Sorong', value: '09:00 WIT dan 14:00 WIT' },
        { label: 'Tiket VIP', value: 'Rp300.000' },
        { label: 'WNA Ekonomi', value: 'Rp200.000' },
        { label: 'WNI Luar Raja Ampat', value: 'Rp175.000' },
        { label: 'Warga Ber-KTP Raja Ampat', value: 'Rp125.000' },
        { label: 'Retribusi Pelabuhan Sorong', value: 'Rp12.000' },
        { label: 'Retribusi Pelabuhan Waisai', value: 'Rp5.000' },
      ],
      is_active: true,
      sort_order: 3,
      updated_at: now,
    },
    {
      id: 4,
      step_number: 4,
      title: 'RETRIBUSI WISATA',
      summary: 'Retribusi wisata daerah dibayar online di sipari-rajaampat.id sebelum tiba.',
      content:
        'Retribusi wisata Rp1.000.000 (sekitar €51) per orang untuk wisatawan mancanegara dan Rp300.000 untuk WNI. Anak di bawah 12 tahun gratis. Daftar dan bayar online di sipari-rajaampat.id sebelum tiba.',
      details: [
        { label: 'Wisatawan Mancanegara', value: 'Rp1.000.000 / orang' },
        { label: 'WNI', value: 'Rp300.000 / orang' },
        { label: 'Anak di bawah 12 tahun', value: 'Gratis' },
        { label: 'Portal Resmi', value: 'sipari-rajaampat.id' },
      ],
      is_active: true,
      sort_order: 4,
      updated_at: now,
    },
  ];

  const article_categories: ArticleCategory[] = [
    { id: 1, name: 'Panduan Perjalanan', slug: 'panduan-perjalanan', created_at: now, updated_at: now },
    { id: 2, name: 'Kabar Lapangan', slug: 'kabar-lapangan', created_at: now, updated_at: now },
    { id: 3, name: 'Konservasi & Budaya', slug: 'konservasi-budaya', created_at: now, updated_at: now },
  ];

  const articles: Article[] = [
    {
      id: 1,
      category_id: 1,
      category_name: 'Panduan Perjalanan',
      title: 'Cara Memahami Dua Pungutan Resmi Raja Ampat Tanpa Bingung di Pelabuhan',
      slug: 'memahami-dua-pungutan-resmi-raja-ampat',
      excerpt: 'Banyak wisatawan mengira ada pungutan ganda saat tiba di Sorong dan Waisai. Ini penjelasan perbedaan Retribusi Sipari dan Kartu BLUD Konservasi.',
      content: `<p>Setibanya di Pelabuhan Sorong atau Waisai, wisatawan mancanegara dan domestik sering menanyakan perbedaan antara retribusi wisata daerah dan kartu masuk kawasan konservasi perairan (BLUD).</p>
      <h3>1. Retribusi Wisata Daerah (Sipari)</h3>
      <p>Dikelola oleh pemerintah daerah melalui portal resmi <strong>sipari-rajaampat.id</strong>. Pembayaran dapat dilakukan secara daring sebelum Anda terbang ke Sorong.</p>
      <h3>2. Kartu Masuk Kawasan Konservasi (BLUD)</h3>
      <p>Kartu fisik bertali khusus ini diterbitkan oleh UPTD BLUD Kawasan Konservasi Perairan Raja Ampat di loket Pelabuhan Sorong maupun kantor Waisai untuk mendukung patroli laut dan pemulihan karang.</p>
      <p>Melalui Travelerspapua, kedua komponen ini ditulis terpisah secara transparan sejak awal perencanaan agar tidak menjadi kejutan biaya di dermaga.</p>`,
      featured_image: '/src/assets/images/hero_raja_ampat_1796791820892.jpg',
      author_name: 'Tim Lapangan Waisai',
      tags: ['Retribusi', 'BLUD', 'Pelabuhan Sorong'],
      status: 'published',
      published_at: now,
      seo_title: 'Panduan Retribusi Sipari & Kartu BLUD Raja Ampat | Travelerspapua',
      meta_description: 'Penjelasan lengkap perbedaan retribusi wisata Sipari dan kartu masuk kawasan konservasi BLUD Raja Ampat beserta lokasi pembayarannya.',
      created_at: now,
      updated_at: now,
      deleted_at: null,
    },
    {
      id: 2,
      category_id: 3,
      category_name: 'Konservasi & Budaya',
      title: 'Mengenal Sasi Standard: Bagaimana Adat Lokal Menjaga Terumbu Karang Selat Dampier',
      slug: 'mengenal-sasi-standard-selat-dampier',
      excerpt: 'Di kampung-kampung Raja Ampat, standar keramahan berjalan berdampingan dengan hukum adat Sasi yang menjaga ikan dan karang tetap lestari.',
      content: `<p>Setiap kali tim DAMPIER mengunjungi homestay di Kampung Yenbeser, Sawinggrai, maupun Arborek, kami tidak hanya memeriksa kebersihan kamar dan ketersediaan air tawar.</p>
      <p>Kami juga berdiskusi langsung dengan pemilik usaha mengenai praktik <strong>Sasi</strong>—larangan adat sementara untuk menangkap biota laut tertentu agar ekosistem pulih alami.</p>
      <p>Dengan memesan langsung melalui pelaku usaha lokal terverifikasi, kontribusi ekonomi tinggal di kampung dan memperkuat kemandirian keluarga pemilik homestay di Papua.</p>`,
      featured_image: '/src/assets/images/diving_coral_reef_1796791819771.jpg',
      author_name: 'Tim Lapangan Sorong',
      tags: ['Sasi', 'Konservasi', 'Mitra Lokal'],
      status: 'published',
      published_at: now,
      seo_title: 'Sasi Standard & Konservasi Laut Raja Ampat | Travelerspapua',
      meta_description: 'Bagaimana tradisi adat Sasi di Raja Ampat menjaga keberlanjutan terumbu karang dan wisata bahari bersama masyarakat lokal.',
      created_at: now,
      updated_at: now,
      deleted_at: null,
    },
    {
      id: 3,
      category_id: 2,
      category_name: 'Kabar Lapangan',
      title: 'Strategi Penerbangan Malam ke Sorong agar Tidak Ketinggalan Kapal Pagi 09:00 WIT',
      slug: 'strategi-penerbangan-malam-sorong-waisai',
      excerpt: 'Panduan waktu tunggu bagasi, perjalanan dari Bandara DEO ke Pelabuhan Rakyat Sorong, dan antisipasi hari ramai.',
      content: `<p>Sebagian besar penerbangan langsung dari Jakarta maupun Makassar mendarat di Bandara Domine Eduard Osok (SOQ) Sorong sekitar pukul 06:00 WIT.</p>
      <p>Waktu antara pukul 06:30 hingga 08:00 WIT sangat krusial. Pastikan Anda sudah menyiapkan penjemputan bandara, tiket kapal cepat, dan uang tunai sebelum pukul 08:00 agar proses check-in kapal pukul 09:00 WIT berjalan tenang.</p>`,
      featured_image: '/src/assets/images/speedboat_sorong_waisai_1796791821367.jpg',
      author_name: 'Koordinator Transportasi Sorong',
      tags: ['Bandara Sorong', 'Kapal Cepat', 'Waisai'],
      status: 'published',
      published_at: now,
      seo_title: 'Jadwal Penerbangan Sorong & Kapal Pagi ke Waisai | Travelerspapua',
      meta_description: 'Tips mengejar kapal cepat pagi pukul 09:00 WIT dari Pelabuhan Sorong ke Waisai setelah mendarat di Bandara DEO Sorong.',
      created_at: now,
      updated_at: now,
      deleted_at: null,
    },
  ];

  const team_members: TeamMember[] = [
    {
      id: 1,
      name: 'Yohanes Mambraku',
      role_title: 'Koordinator Mitra & Standar Sasi (Waisai)',
      bio: 'Mendampingi pemilik homestay dan motoris perahu lokal di Selat Dampier dalam pengelolaan standar tamu, pencatatan tarif resmi, dan komunikasi cepat di lapangan.',
      photo: '/src/assets/images/team_papua_field_1796791822819.jpg',
      instagram: 'https://instagram.com/travelerspapua',
      facebook: '',
      linkedin: '',
      whatsapp: 'https://wa.me/628214959955',
      sort_order: 1,
      is_active: true,
      created_at: now,
      updated_at: now,
    },
    {
      id: 2,
      name: 'Marthina Dimara',
      role_title: 'Operasional Pelabuhan & Transportasi (Sorong)',
      bio: 'Mengatur penjemputan Bandara DEO Sorong, koordinasi tiket kapal cepat Sorong–Waisai, serta edukasi administrasi usaha bagi mitra lokal Papua.',
      photo: '/src/assets/images/dampier_homestay_1796791820739.jpg',
      instagram: 'https://instagram.com/travelerspapua',
      facebook: '',
      linkedin: '',
      whatsapp: 'https://wa.me/628214959955',
      sort_order: 2,
      is_active: true,
      created_at: now,
      updated_at: now,
    },
    {
      id: 3,
      name: 'Rendy Kambuaya',
      role_title: 'Dokumentasi Lapangan & Panduan DAMPIER',
      bio: 'Memotret kondisi aktual kamar dan dermaga, menyusun peta pulau demi pulau di Selat Dampier, serta memperbarui informasi tarif resmi di lapangan.',
      photo: '/src/assets/images/hero_raja_ampat_1796791820892.jpg',
      instagram: 'https://instagram.com/travelerspapua',
      facebook: '',
      linkedin: '',
      whatsapp: 'https://wa.me/628214959955',
      sort_order: 3,
      is_active: true,
      created_at: now,
      updated_at: now,
    },
  ];

  const galleries: GalleryItem[] = [
    {
      id: 1,
      title: 'Gugusan Karst Piaynemo Pagi Hari',
      location: 'Piaynemo, Raja Ampat',
      caption: 'Dokumentasi tim lapangan DAMPIER saat cuaca cerah di puncak pandang Piaynemo.',
      image_url: '/src/assets/images/hero_raja_ampat_1796791820892.jpg',
      sort_order: 1,
      is_active: true,
      created_at: now,
      updated_at: now,
    },
    {
      id: 2,
      title: 'Bungalow Atas Air di Selat Dampier',
      location: 'Pulau Gam, Raja Ampat',
      caption: 'Survei langsung kondisi dermaga kayu dan kebersihan kamar homestay mitra.',
      image_url: '/src/assets/images/dampier_homestay_1796791820739.jpg',
      sort_order: 2,
      is_active: true,
      created_at: now,
      updated_at: now,
    },
    {
      id: 3,
      title: 'Terumbu Karang Sehat Cape Kri',
      location: 'Pulau Kri, Raja Ampat',
      caption: 'Keanekaragaman hayati terumbu karang dangkal yang dapat dinikmati saat snorkeling maupun diving.',
      image_url: '/src/assets/images/diving_coral_reef_1796791819771.jpg',
      sort_order: 3,
      is_active: true,
      created_at: now,
      updated_at: now,
    },
    {
      id: 4,
      title: 'Penyeberangan Sorong–Waisai',
      location: 'Selat Dampier',
      caption: 'Rute kapal cepat reguler selama ±2 jam dari Kota Sorong menuju Pelabuhan Waisai.',
      image_url: '/src/assets/images/speedboat_sorong_waisai_1796791821367.jpg',
      sort_order: 4,
      is_active: true,
      created_at: now,
      updated_at: now,
    },
  ];

  // Note: Strictly zero fake Google reviews. Only published when verified with explicit guest consent by admin.
  const testimonials: Testimonial[] = [];

  const bookings: Booking[] = [
    {
      id: 1,
      booking_code: 'TP-20261124-A104',
      service_id: 1,
      service_name: 'Yenbeser Lagoon Overwater Homestay',
      schedule_id: 1,
      source: 'guest',
      guest_user_id: 3,
      agent_id: null,
      assigned_admin_id: 2,
      assigned_admin_name: 'Koordinator Waisai',
      full_name: 'Nadia Kusuma',
      email: 'guest@travelerspapua.com',
      whatsapp: '+6281234567890',
      country: 'Indonesia',
      arrival_date: '2026-12-18',
      departure_date: '2026-12-22',
      guests_count: 2,
      adults_count: 2,
      children_count: 0,
      rooms_count: 1,
      special_request: 'Mohon koordinasi penjemputan kapal pagi dari Waisai pukul 11:00 WIT.',
      payment_choice: 'dp',
      total_amount: 5200000,
      dp_required_amount: 1560000,
      paid_amount: 5200000,
      remaining_amount: 0,
      payment_status: 'paid',
      status: 'paid',
      participants: [
        { id: 1, full_name: 'Nadia Kusuma', identity_type: 'KTP', identity_number: '3174015508940002', age_group: 'adult', phone: '+6281234567890' },
        { id: 2, full_name: 'Bagas Pratama', identity_type: 'KTP', identity_number: '3174011004920007', age_group: 'adult', phone: '+6281234567891' },
      ],
      documents: [
        {
          id: 1,
          doc_type: 'transfer_proof',
          file_name: 'bukti-pelunasan-nadia.jpg',
          file_url: '/src/assets/images/hero_raja_ampat_1796791820892.jpg',
          uploaded_by: 'Nadia Kusuma',
          created_at: '2026-11-28T07:45:00.000Z',
        },
      ],
      notes: [
        {
          id: 1,
          booking_id: 1,
          author_name: 'Koordinator Waisai',
          note: 'Kamar tepi dermaga sudah dikonfirmasi langsung dengan pemilik homestay Yenbeser & pelunasan diverifikasi.',
          created_at: now,
        },
      ],
      created_at: '2026-11-24T04:30:00.000Z',
      updated_at: now,
      deleted_at: null,
    },
    {
      id: 2,
      booking_code: 'TP-20261202-B209',
      service_id: 3,
      service_name: 'Piaynemo, Telaga Bintang & Pasir Timbul Private Boat',
      schedule_id: 2,
      source: 'agent',
      guest_user_id: null,
      agent_id: 1,
      agent_name: 'Papua Horizon Travel',
      assigned_admin_id: 2,
      assigned_admin_name: 'Koordinator Waisai',
      full_name: 'Lukas Weber',
      email: 'lukas.weber@example.de',
      whatsapp: '+491701234567',
      country: 'Germany',
      arrival_date: '2027-01-10',
      departure_date: '2027-01-10',
      guests_count: 4,
      adults_count: 4,
      children_count: 0,
      rooms_count: 0,
      special_request: 'Departure from Pulau Kri jetty at 07:30 WIT if tide permits.',
      payment_choice: 'dp',
      total_amount: 5800000,
      dp_required_amount: 1740000,
      paid_amount: 0,
      remaining_amount: 5800000,
      payment_status: 'awaiting_verification',
      status: 'awaiting_confirmation',
      participants: [
        { id: 1, full_name: 'Lukas Weber', identity_type: 'Paspor', identity_number: 'C01X00291', age_group: 'adult' },
        { id: 2, full_name: 'Hannah Weber', identity_type: 'Paspor', identity_number: 'C01X00292', age_group: 'adult' },
        { id: 3, full_name: 'Jonas Becker', identity_type: 'Paspor', identity_number: 'C01X00293', age_group: 'adult' },
        { id: 4, full_name: 'Lena Meyer', identity_type: 'Paspor', identity_number: 'C01X00294', age_group: 'adult' },
      ],
      documents: [],
      notes: [],
      created_at: '2026-12-02T09:15:00.000Z',
      updated_at: now,
      deleted_at: null,
    },
  ];

  const contact_messages: ContactMessage[] = [
    {
      id: 1,
      name: 'Rizky Pratama',
      email: 'rizky.pratama@example.com',
      whatsapp: '+6281398765432',
      subject: 'Pertanyaan jadwal kapal akhir tahun',
      message: 'Halo tim Travelerspapua, apakah kapal cepat Sorong-Waisai tetap berjalan dua kali sehari pada akhir Desember?',
      is_read: false,
      admin_reply_note: '',
      created_at: now,
      updated_at: now,
    },
  ];

  const website_settings: WebsiteSettings = {
    site_name: 'Travelerspapua',
    site_tagline: 'Professional Papua Tourism Marketplace',
    site_description:
      'Platform informasi, katalog wisata, dan layanan pemesanan perjalanan yang menghubungkan wisatawan dengan pelaku usaha lokal di Raja Ampat dan Papua.',
    logo_url: '/assets/aistudio/Gemini_Generated_Image_w00t36w00t36w00t_3c074d89.png',
    favicon_url: '/assets/aistudio/Gemini_Generated_Image_w00t36w00t36w00t_3c074d89.png',
    hero_image: '/src/assets/images/hero_raja_ampat_1796791820892.jpg',
    dampier_image: '/src/assets/images/team_papua_field_1796791822819.jpg',
    primary_color: '#123B67',
    secondary_color: '#1687C9',
    accent_color: '#38BDF8',
    whatsapp_number: '+62 821-4959-955',
    whatsapp_link: 'https://wa.me/628214959955',
    email: 'travelerspapua@gmail.com',
    address: 'Sorong & Waisai, Raja Ampat, Papua Barat Daya, Indonesia',
    operating_hours: 'Senin – Sabtu, 08:00 – 18:00 WIT (Respon cepat WhatsApp < 2 jam di jam kerja)',
    youtube_url: 'https://www.youtube.com/@travelerspapua',
    youtube_embed_id: '',
    youtube_videos: [
      { id: 'v1', title: 'Menuju Selat Dampier: Dari Bandara Sorong ke Pelabuhan Waisai', duration: '08:24' },
      { id: 'v2', title: 'Melihat Langsung Homestay Kampung Yenbeser & Standar Sasi', duration: '11:15' },
      { id: 'v3', title: 'Panduan Lengkap Piaynemo, Sauwandarek & Pasir Timbul', duration: '09:42' },
    ],
    google_maps_reviews_url:
      'https://www.google.com/maps/place/TravelersPapua/@-0.8728337,131.2484874,17z/data=!4m8!3m7!1s0x2d5eab285a0c80df:0xae726d488267e263!8m2!3d-0.8728337!4d131.2510623!9m1!1b1!16s%2Fg%2F11_0vsvsxf?entry=ttu',
    google_maps_embed_url: 'https://www.google.com/maps?q=-0.8728337,131.2510623&z=15&output=embed',
    instagram_url: 'https://www.instagram.com/travelerspapua',
    facebook_url: 'https://www.facebook.com/travelerspapua',
    seo_default_title: 'Travelerspapua — Marketplace Wisata & Perjalanan Raja Ampat, Papua',
    seo_default_description:
      'Tiket kapal, homestay, perahu ke pulau, dan trip Raja Ampat bersama pelaku usaha lokal Papua secara transparan.',
    footer_description:
      'Perantara antara wisatawan dan pemilik usaha homestay, resort, dive center, perahu, dan transportasi lokal di Raja Ampat & Papua Barat Daya.',
    footer_copyright: '© 2026 Travelerspapua. Seluruh hak cipta dilindungi.',
    privacy_policy:
      'Data pemesanan (nama, email, nomor WhatsApp, dan detail perjalanan) hanya digunakan untuk memproses ketersediaan layanan bersama mitra lokal kami di Raja Ampat & Sorong. Kami tidak menjual atau membagikan data pribadi Anda kepada pihak ketiga di luar kebutuhan koordinasi perjalanan.',
    terms_conditions:
      'Permintaan booking melalui Travelerspapua berstatus Menunggu Konfirmasi hingga tim lapangan kami di Waisai/Sorong memverifikasi ketersediaan langsung bersama pemilik usaha lokal. Tarif kapal cepat dan retribusi resmi kawasan konservasi mengikuti ketetapan terbaru instansi terkait.',
    navbar_items: [
      { id: 'home', label_key: 'nav.home', path: '/', is_active: true },
      { id: 'explore', label_key: 'nav.explore', path: '/jelajah', is_active: true },
      { id: 'about', label_key: 'nav.about', path: '/tentang-kami', is_active: true },
      { id: 'gallery', label_key: 'nav.gallery', path: '/galeri', is_active: true },
      { id: 'news', label_key: 'nav.news', path: '/berita', is_active: true },
      { id: 'contact', label_key: 'nav.contact', path: '/kontak', is_active: true },
    ],
    payment_banks: DEFAULT_PAYMENT_BANKS,
    min_dp_percentage: 30,
    settlement_deadline_days: 7,
    booking_code_prefix: 'TP',
    default_agent_commission_type: 'percentage',
    default_agent_commission_rate: 10,
    ticket_terms:
      'E-Ticket resmi Travelerspapua berlaku untuk peserta tercantum. Wajib membawa KTP/Paspor asli dan Kartu BLUD Konservasi Raja Ampat saat check-in di dermaga.',
    visitor_count: 1428,
    updated_at: now,
  };

  const activity_logs: ActivityLog[] = [
    {
      id: 1,
      user_id: 1,
      user_name: 'Founder Travelerspapua',
      user_role: 'super_admin',
      action: 'SYSTEM_INIT',
      entity_type: 'database',
      entity_id: 'seed',
      details: 'Inisialisasi katalog layanan, jadwal trip, pembayaran manual, e-ticket QR, agent, dan laporan operasional Travelerspapua.',
      ip_address: '127.0.0.1',
      created_at: now,
    },
  ];

  const ops = createOperationalSeed(now);

  return {
    roles,
    users,
    guest_profiles: ops.guest_profiles,
    agent_profiles: ops.agent_profiles,
    service_categories,
    services,
    trip_schedules: ops.trip_schedules,
    bookings,
    payments: ops.payments,
    refunds: ops.refunds,
    tickets: ops.tickets,
    ticket_checkins: ops.ticket_checkins,
    commissions: ops.commissions,
    commission_payouts: ops.commission_payouts,
    expenses: ops.expenses,
    trip_reports: ops.trip_reports,
    notifications: ops.notifications,
    ebooks,
    ebook_orders: [],
    travel_guides,
    article_categories,
    articles,
    team_members,
    galleries,
    testimonials,
    contact_messages,
    website_settings,
    translations: {},
    password_resets: [],
    activity_logs,
  };
}

let cachedDb: DatabaseSchema | null = null;

export function getDb(): DatabaseSchema {
  if (cachedDb) return cachedDb;
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_FILE)) {
    cachedDb = createSeedData();
    applySeedTranslations(cachedDb);
    saveDb(cachedDb);
    return cachedDb;
  }
  const raw = fs.readFileSync(DB_FILE, 'utf-8');
  const parsed = JSON.parse(raw) as DatabaseSchema;
  if (!Array.isArray(parsed.ebook_orders)) {
    parsed.ebook_orders = [];
  }
  parsed.ebooks = (parsed.ebooks || []).map((eb) => ({
    ...eb,
    price_idr: typeof eb.price_idr === 'number' ? eb.price_idr : 150000,
    price_usd: typeof eb.price_usd === 'number' ? eb.price_usd : 10,
  }));
  parsed.testimonials = (parsed.testimonials || []).map((t) => ({
    ...t,
    rating: typeof t.rating === 'number' && t.rating >= 1 && t.rating <= 5 ? Math.round(t.rating) : 5,
  }));
  if (
    parsed.website_settings &&
    Array.isArray(parsed.website_settings.navbar_items) &&
    !parsed.website_settings.navbar_items.some((i) => i.id === 'gallery' || i.path === '/galeri')
  ) {
    const items = [...parsed.website_settings.navbar_items];
    const aboutIdx = items.findIndex((i) => i.id === 'about' || i.path === '/tentang-kami');
    const galleryItem = { id: 'gallery', label_key: 'nav.gallery', path: '/galeri', is_active: true };
    if (aboutIdx >= 0) {
      items.splice(aboutIdx + 1, 0, galleryItem);
    } else {
      items.push(galleryItem);
    }
    parsed.website_settings.navbar_items = items;
  }
  let dbChanged = false;
  if (!parsed.service_categories.some((c) => c.slug === 'transportasi-speedboat')) {
    const now = new Date().toISOString();
    parsed.service_categories.push({
      id: nextId(parsed.service_categories),
      name: 'Transportasi Speedboat',
      slug: 'transportasi-speedboat',
      description: 'Charter dan transfer speedboat antar pulau dari Sorong, Waisai, dan seluruh kampung wisata di Raja Ampat.',
      sort_order: 5,
      is_active: true,
      created_at: now,
      updated_at: now,
    });
    dbChanged = true;
  }

  const speedboatCat = parsed.service_categories.find((c) => c.slug === 'transportasi-speedboat');
  if (speedboatCat && !parsed.services.some((s) => s.slug === 'transportasi-speedboat-raja-ampat')) {
    const now = new Date().toISOString();
    parsed.services.push({
      id: nextId(parsed.services),
      category_id: speedboatCat.id,
      category_name: speedboatCat.name,
      category_slug: speedboatCat.slug,
      name: 'Charter & Transfer Speedboat Antar Pulau Raja Ampat',
      slug: 'transportasi-speedboat-raja-ampat',
      short_description: 'Layanan sewa speedboat cepat dan transfer antar pulau langsung dari Pelabuhan Sorong atau Waisai menuju homestay dan resort tujuan Anda.',
      full_description:
        'Butuh penyeberangan fleksibel tanpa menunggu jadwal kapal reguler atau perlu transfer antar pulau di Selat Dampier, Kabui, hingga Misool? Kami menyediakan speedboat bermesin ganda yang terawat lengkap dengan kapten lokal berpengalaman, jaket pelampung berstandar keselamatan, serta koordinasi sandar langsung di dermaga homestay maupun resort Anda.',
      price_idr: 2500000,
      price_label: 'Mulai Rp2.500.000 / trip (kapasitas 6–10 penumpang)',
      location: 'Sorong, Waisai & Kepulauan Raja Ampat',
      facilities: [
        'Speedboat bermesin ganda terawat',
        'Kapten & kru asli Raja Ampat berpengalaman',
        'Jaket pelampung sesuai jumlah penumpang',
        'Sudah termasuk BBM rute yang disepakati',
        'Koordinasi penjemputan langsung dari dermaga Waisai / Sorong',
      ],
      additional_info:
        'Tarif menyesuaikan rute jarak tempuh dan ukuran mesin kapal (2x40 PK, 2x85 PK, atau 2x150 PK). Estimasi biaya transparan dihitung sebelum keberangkatan.',
      cancellation_policy:
        'Gratis perubahan jadwal apabila kondisi cuaca atau gelombang tidak memungkinkan menurut penilaian kapten dan Syahbandar.',
      contact_whatsapp: 'https://wa.me/628214959955',
      featured_image: '/src/assets/images/speedboat_sorong_waisai_1796791821367.jpg',
      gallery_images: [
        '/src/assets/images/speedboat_sorong_waisai_1796791821367.jpg',
        '/src/assets/images/hero_raja_ampat_1796791820892.jpg',
      ],
      is_published: true,
      is_featured: true,
      sort_order: 5,
      created_at: now,
      updated_at: now,
      deleted_at: null,
    });
    dbChanged = true;
  }

  // Ensure default itineraries & capped 5-photo galleries exist on seed services
  const defaultItineraries: Record<number, string[]> = {
    1: [
      'Hari 1: Penjemputan di Pelabuhan Waisai menuju Kampung Yenbeser & check-in bungalow atas air.',
      'Hari 1 Sore: Snorkeling santai di house reef depan homestay dan menikmati matahari terbenam.',
      'Hari 2 Pagi: Sarapan lokal, eksplorasi terumbu karang Selat Dampier & pengamatan burung cenderawasih.',
      'Hari 2 Siang: Makan siang hangat di dermaga kayu, istirahat & foto di laguna jernih Yenbeser.',
      'Hari 3 Pagi: Sarapan, persiapan check-out dan pengantaran perahu kembali ke Pelabuhan Waisai.',
    ],
    2: [
      '07:30 WIT: Persiapan perlengkapan & briefing keselamatan bersama dive guide bersertifikat.',
      '08:15 WIT: Penyelaman pertama di titik terumbu karang Cape Kri / Sardine Reef.',
      '10:30 WIT: Istirahat di pantai pasir putih, camilan & air minum hangat.',
      '11:30 WIT: Penyelaman kedua di Manta Sandy & makan siang di pulau sebelum kembali.',
    ],
    3: [
      '07:30 WIT: Berangkat dari Waisai atau dermaga homestay dengan speedboat bermesin ganda.',
      '09:30 WIT: Trekking ringan ke puncak karst Piaynemo & Telaga Bintang.',
      '12:00 WIT: Istirahat makan siang & snorkeling di dermaga Kampung Wisata Sauwandarek.',
      '14:30 WIT: Singgah foto di hamparan Pasir Timbul saat air surut dan kembali sore.',
    ],
    4: [
      '08:00 WIT: Tim pelabuhan bertemu tamu di Pelabuhan Rakyat Sorong untuk penyerahan boarding pass.',
      '09:00 / 14:00 WIT: Pelayaran kapal cepat Sorong – Waisai (± 2 jam perjalanan nyaman).',
      'Tiba di Pelabuhan Waisai: Koordinasi penjemputan perahu homestay atau kendaraan darat.',
    ],
    5: [
      'Penjemputan tepat waktu di Pelabuhan Waisai atau Bandara Marinda sesuai jadwal kedatangan.',
      'Singgah ATM / Telkomsel / minimarket logistik di Kota Waisai bila diperlukan.',
      'Pengantaran langsung ke Kali Biru Warsambin, penginapan, atau titik wisata Waigeo.',
    ],
    6: [
      'Driver menunggu di pintu kedatangan Bandara DEO Sorong dengan papan nama tamu.',
      'Bantuan bagasi menuju Pelabuhan Rakyat Sorong & arahan ke loket resmi kartu BLUD.',
      'Opsi singgah sarapan/tur singkat Kota Sorong sebelum jadwal keberangkatan kapal.',
    ],
    7: [
      'Pemesanan & pemilihan paket Noken serta kopi Arabika Papua asli pengrajin lokal.',
      'Pengemasan aman ramah lingkungan & pengiriman ke hotel Sorong/Waisai atau ekspedisi.',
    ],
    8: [
      'Koordinasi jam sandar kapal atau jadwal kedatangan di Pelabuhan Sorong / Waisai.',
      'Pemuatan bagasi ke speedboat bermesin ganda & briefing jaket pelampung bersama kapten.',
      'Pengantaran langsung hingga dermaga homestay atau resort tujuan di Kepulauan Raja Ampat.',
    ],
  };

  const defaultGalleries: Record<number, string[]> = {
    1: [
      '/src/assets/images/dampier_homestay_1796791820739.jpg',
      '/src/assets/images/hero_raja_ampat_1796791820892.jpg',
      '/src/assets/images/diving_coral_reef_1796791819771.jpg',
      '/src/assets/images/misool_raja_ampat_lagoon_1796827875267.jpg',
      '/src/assets/images/speedboat_sorong_waisai_1796791821367.jpg',
    ],
    2: [
      '/src/assets/images/diving_coral_reef_1796791819771.jpg',
      '/src/assets/images/hero_raja_ampat_1796791820892.jpg',
      '/src/assets/images/misool_raja_ampat_lagoon_1796827875267.jpg',
      '/src/assets/images/dampier_homestay_1796791820739.jpg',
      '/src/assets/images/speedboat_sorong_waisai_1796791821367.jpg',
    ],
    3: [
      '/src/assets/images/hero_raja_ampat_1796791820892.jpg',
      '/src/assets/images/speedboat_sorong_waisai_1796791821367.jpg',
      '/src/assets/images/misool_raja_ampat_lagoon_1796827875267.jpg',
      '/src/assets/images/diving_coral_reef_1796791819771.jpg',
      '/src/assets/images/dampier_homestay_1796791820739.jpg',
    ],
  };

  parsed.services = (parsed.services || []).map((srv) => {
    let changed = false;
    const next = { ...srv };
    if ((!Array.isArray(next.itinerary) || next.itinerary.length === 0) && defaultItineraries[next.id]) {
      next.itinerary = defaultItineraries[next.id];
      changed = true;
    }
    if (defaultGalleries[next.id] && (!Array.isArray(next.gallery_images) || next.gallery_images.length < 3)) {
      next.gallery_images = defaultGalleries[next.id];
      changed = true;
    }
    const normalizedGallery = normalizeServicePhotos(next.gallery_images, next.featured_image);
    if (
      normalizedGallery.length > 0 &&
      (next.gallery_images?.length !== normalizedGallery.length || next.featured_image !== normalizedGallery[0])
    ) {
      next.gallery_images = normalizedGallery;
      next.featured_image = normalizedGallery[0];
      changed = true;
    }
    if (changed) dbChanged = true;
    return next;
  });

  // Ensure 4 roles & permissions are synced without clobbering custom admin role tweaks
  const seedNow = new Date().toISOString();
  const defaultRoles = buildDefaultRoles(seedNow);
  for (const defRole of defaultRoles) {
    if (!parsed.roles.some((r) => r.slug === defRole.slug)) {
      parsed.roles.push(defRole);
      dbChanged = true;
    }
  }
  const superRole = parsed.roles.find((r) => r.slug === 'super_admin');
  if (superRole && superRole.permissions.length < ALL_PERMISSIONS.length) {
    superRole.permissions = ALL_PERMISSIONS;
    dbChanged = true;
  }
  const adminRole = parsed.roles.find((r) => r.slug === 'admin');
  if (adminRole) {
    const requiredOps: PermissionKey[] = ['manage_payments', 'manage_tickets', 'manage_schedules', 'manage_expenses'];
    for (const p of requiredOps) {
      if (!adminRole.permissions.includes(p)) {
        adminRole.permissions.push(p);
        dbChanged = true;
      }
    }
  }

  // Ensure demo guest/agent users and operational collections exist when upgrading legacy DB files
  const opsSeed = createOperationalSeed(seedNow);
  const collectionKeys: (keyof typeof opsSeed)[] = [
    'guest_profiles',
    'agent_profiles',
    'trip_schedules',
    'payments',
    'refunds',
    'tickets',
    'ticket_checkins',
    'commissions',
    'commission_payouts',
    'expenses',
    'trip_reports',
    'notifications',
  ];
  for (const key of collectionKeys) {
    if (!Array.isArray(parsed[key])) {
      // @ts-expect-error runtime migration of newly introduced arrays
      parsed[key] = opsSeed[key];
      dbChanged = true;
    }
  }

  if (!parsed.users.some((u) => u.email === 'guest@travelerspapua.com')) {
    parsed.users.push({
      id: nextId(parsed.users),
      name: 'Nadia Kusuma',
      email: 'guest@travelerspapua.com',
      phone: '+6281234567890',
      role_id: 3,
      role_slug: 'guest',
      permissions: [],
      is_active: true,
      password_hash: hashPassword('GuestPapua2026!'),
      created_at: seedNow,
      updated_at: seedNow,
    });
    dbChanged = true;
  }
  if (!parsed.users.some((u) => u.email === 'agent@travelerspapua.com')) {
    parsed.users.push({
      id: nextId(parsed.users),
      name: 'Papua Horizon Travel (Rionaldo)',
      email: 'agent@travelerspapua.com',
      phone: '+628114820991',
      role_id: 4,
      role_slug: 'agent',
      permissions: [],
      is_active: true,
      password_hash: hashPassword('AgentPapua2026!'),
      created_at: seedNow,
      updated_at: seedNow,
    });
    dbChanged = true;
  }
  if (!parsed.users.some((u) => u.email === 'nusantara.agent@example.com')) {
    parsed.users.push({
      id: nextId(parsed.users),
      name: 'Nusantara Bahari Tour',
      email: 'nusantara.agent@example.com',
      phone: '+6285299104432',
      role_id: 4,
      role_slug: 'agent',
      permissions: [],
      is_active: false,
      password_hash: hashPassword('AgentPending2026!'),
      created_at: seedNow,
      updated_at: seedNow,
    });
    dbChanged = true;
  }

  // Upgrade legacy booking records with financial, operational & source reconciliation
  parsed.bookings = (parsed.bookings || []).map((b) => {
    let next = { ...b };
    let changed = false;

    if (!next.source) {
      next.source = 'public';
      changed = true;
    }

    // Reconcile legacy seed TP-20261124-A104 if still carrying pre-ledger fields
    if (
      next.booking_code === 'TP-20261124-A104' &&
      (next.email === 'nadia.kusuma@example.com' || next.total_amount === 1300000)
    ) {
      next = {
        ...next,
        email: 'guest@travelerspapua.com',
        source: 'guest',
        guest_user_id: next.guest_user_id ?? 3,
        schedule_id: next.schedule_id ?? 1,
        assigned_admin_id: next.assigned_admin_id ?? 2,
        assigned_admin_name: next.assigned_admin_name || 'Koordinator Waisai',
        adults_count: next.adults_count ?? 2,
        children_count: next.children_count ?? 0,
        total_amount: 5200000,
        dp_required_amount: 1560000,
        status: next.status === 'confirmed' ? 'paid' : next.status,
        participants:
          Array.isArray(next.participants) && next.participants.length > 0
            ? next.participants
            : [
                { id: 1, full_name: 'Nadia Kusuma', identity_type: 'KTP', identity_number: '3174015508940002', age_group: 'adult', phone: '+6281234567890' },
                { id: 2, full_name: 'Bagas Pratama', identity_type: 'KTP', identity_number: '3174011004920007', age_group: 'adult', phone: '+6281234567891' },
              ],
      };
      changed = true;
    }

    // Reconcile legacy seed TP-20261202-B209 if still carrying pre-ledger fields
    if (
      next.booking_code === 'TP-20261202-B209' &&
      (next.total_amount === 23200000 || next.source === 'public')
    ) {
      next = {
        ...next,
        source: 'agent',
        agent_id: next.agent_id ?? 1,
        agent_name: next.agent_name || 'Papua Horizon Travel',
        schedule_id: next.schedule_id ?? 2,
        assigned_admin_id: next.assigned_admin_id ?? 2,
        assigned_admin_name: next.assigned_admin_name || 'Koordinator Waisai',
        adults_count: next.adults_count ?? 4,
        children_count: next.children_count ?? 0,
        total_amount: 5800000,
        dp_required_amount: 1740000,
        participants:
          Array.isArray(next.participants) && next.participants.length > 0
            ? next.participants
            : [
                { id: 1, full_name: 'Lukas Weber', identity_type: 'Paspor', identity_number: 'C01X00291', age_group: 'adult' },
                { id: 2, full_name: 'Hannah Weber', identity_type: 'Paspor', identity_number: 'C01X00292', age_group: 'adult' },
                { id: 3, full_name: 'Jonas Becker', identity_type: 'Paspor', identity_number: 'C01X00293', age_group: 'adult' },
                { id: 4, full_name: 'Lena Meyer', identity_type: 'Paspor', identity_number: 'C01X00294', age_group: 'adult' },
              ],
      };
      changed = true;
    }

    const srv = parsed.services.find((s) => s.id === next.service_id);
    const estTotal =
      typeof next.total_amount === 'number'
        ? next.total_amount
        : Math.max(0, (srv?.price_idr || 1500000) * Math.max(1, next.guests_count || 1));

    const bookingPayments = (parsed.payments || []).filter((p) => p.booking_id === next.id);
    const bookingRefunds = (parsed.refunds || []).filter((r) => r.booking_id === next.id);
    const dpReq = next.dp_required_amount ?? Math.round(estTotal * 0.3);

    if (bookingPayments.length > 0) {
      const ledger = computeBookingPaymentLedger({
        totalAmount: estTotal,
        dpRequiredAmount: dpReq,
        transactions: bookingPayments,
        refunds: bookingRefunds,
      });
      if (
        next.paid_amount !== ledger.paidAmount ||
        next.remaining_amount !== ledger.remainingAmount ||
        next.payment_status !== ledger.paymentStatus
      ) {
        next.total_amount = estTotal;
        next.dp_required_amount = dpReq;
        next.paid_amount = ledger.paidAmount;
        next.remaining_amount = ledger.remainingAmount;
        next.payment_status = ledger.paymentStatus;
        if (ledger.paymentStatus === 'paid' && next.status === 'confirmed') {
          next.status = 'paid';
        }
        changed = true;
      }
    } else if (typeof b.total_amount !== 'number' || !b.payment_status) {
      const isPaid = next.status === 'paid' || next.status === 'completed';
      next = {
        ...next,
        guest_user_id: next.guest_user_id ?? (next.email.includes('nadia') ? 3 : null),
        agent_id: next.agent_id ?? (next.booking_code === 'TP-20261202-B209' ? 1 : null),
        agent_name: next.agent_name ?? (next.booking_code === 'TP-20261202-B209' ? 'Papua Horizon Travel' : undefined),
        total_amount: estTotal,
        dp_required_amount: dpReq,
        paid_amount: next.paid_amount ?? (isPaid ? estTotal : 0),
        remaining_amount: next.remaining_amount ?? (isPaid ? 0 : estTotal),
        payment_status: next.payment_status || (isPaid ? 'paid' : 'unpaid'),
        participants: next.participants || [],
        documents: next.documents || [],
      };
      changed = true;
    }

    if (changed) dbChanged = true;
    return next;
  });

  if (parsed.website_settings && !Array.isArray(parsed.website_settings.payment_banks)) {
    parsed.website_settings.payment_banks = DEFAULT_PAYMENT_BANKS;
    parsed.website_settings.min_dp_percentage = parsed.website_settings.min_dp_percentage ?? 30;
    parsed.website_settings.settlement_deadline_days = parsed.website_settings.settlement_deadline_days ?? 7;
    parsed.website_settings.booking_code_prefix = parsed.website_settings.booking_code_prefix || 'TP';
    parsed.website_settings.default_agent_commission_type =
      parsed.website_settings.default_agent_commission_type || 'percentage';
    parsed.website_settings.default_agent_commission_rate =
      parsed.website_settings.default_agent_commission_rate ?? 10;
    dbChanged = true;
  }

  if (!Array.isArray(parsed.password_resets)) {
    parsed.password_resets = [];
    dbChanged = true;
  }

  for (const u of parsed.users || []) {
    if (!u.phone && (u.email === 'superadmin@travelerspapua.com' || u.email === 'admin@travelerspapua.com')) {
      u.phone = '+628214959955';
      dbChanged = true;
    }
  }

  applySeedTranslations(parsed);
  if (dbChanged) {
    saveDb(parsed);
  }
  cachedDb = parsed;
  return cachedDb;
}

export function saveDb(db: DatabaseSchema): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpFile = `${DB_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(db, null, 2), 'utf-8');
  fs.renameSync(tmpFile, DB_FILE);
  cachedDb = db;
}

export function nextId(items: { id: number }[]): number {
  if (items.length === 0) return 1;
  return Math.max(...items.map((i) => i.id)) + 1;
}

export function appendLog(
  db: DatabaseSchema,
  params: Omit<ActivityLog, 'id' | 'created_at'>
): void {
  db.activity_logs.unshift({
    id: nextId(db.activity_logs),
    ...params,
    created_at: new Date().toISOString(),
  });
  if (db.activity_logs.length > 500) {
    db.activity_logs = db.activity_logs.slice(0, 500);
  }
}
