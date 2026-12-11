import type { BookingStatus, EbookCurrency, PermissionKey, User } from '../types';

export interface BookingInput {
  service_id: number;
  full_name: string;
  email: string;
  whatsapp: string;
  country: string;
  arrival_date: string;
  departure_date: string;
  guests_count: number;
  rooms_count: number;
  special_request?: string;
}

export interface ContactInput {
  name: string;
  email: string;
  whatsapp: string;
  subject: string;
  message: string;
}

export interface EbookOrderInput {
  ebook_id: number;
  currency: EbookCurrency;
  quantity: number;
  buyer_name: string;
  buyer_email: string;
  buyer_whatsapp: string;
  notes?: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d\s()-]{8,22}$/;

export function validateBookingInput(input: Partial<BookingInput>): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.service_id || Number(input.service_id) <= 0) {
    errors.service_id = 'Silakan pilih layanan terlebih dahulu.';
  }
  if (!input.full_name || input.full_name.trim().length < 2) {
    errors.full_name = 'Nama lengkap minimal 2 karakter.';
  }
  if (!input.email || !EMAIL_REGEX.test(input.email.trim())) {
    errors.email = 'Format email tidak valid.';
  }
  if (!input.whatsapp || !PHONE_REGEX.test(input.whatsapp.trim())) {
    errors.whatsapp = 'Nomor WhatsApp harus valid (8–22 digit).';
  }
  if (!input.country || input.country.trim().length < 2) {
    errors.country = 'Negara asal wajib diisi.';
  }
  if (!input.arrival_date) {
    errors.arrival_date = 'Tanggal kedatangan wajib diisi.';
  }
  if (!input.departure_date) {
    errors.departure_date = 'Tanggal selesai wajib diisi.';
  }
  if (input.arrival_date && input.departure_date) {
    const start = new Date(input.arrival_date);
    const end = new Date(input.departure_date);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
      errors.arrival_date = 'Format tanggal tidak valid.';
    } else if (end < start) {
      errors.departure_date = 'Tanggal selesai harus sama atau setelah tanggal kedatangan.';
    }
  }
  if (!input.guests_count || Number(input.guests_count) < 1 || Number(input.guests_count) > 100) {
    errors.guests_count = 'Jumlah orang minimal 1 dan maksimal 100.';
  }
  if (input.rooms_count !== undefined && (Number(input.rooms_count) < 0 || Number(input.rooms_count) > 50)) {
    errors.rooms_count = 'Jumlah kamar tidak valid.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateContactInput(input: Partial<ContactInput>): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.name || input.name.trim().length < 2) {
    errors.name = 'Nama wajib diisi (minimal 2 karakter).';
  }
  if (!input.email || !EMAIL_REGEX.test(input.email.trim())) {
    errors.email = 'Alamat email tidak valid.';
  }
  if (!input.whatsapp || !PHONE_REGEX.test(input.whatsapp.trim())) {
    errors.whatsapp = 'Nomor WhatsApp tidak valid.';
  }
  if (!input.subject || input.subject.trim().length < 3) {
    errors.subject = 'Subjek pesan minimal 3 karakter.';
  }
  if (!input.message || input.message.trim().length < 10) {
    errors.message = 'Pesan minimal 10 karakter.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateContactMessageEdit(input: Partial<ContactInput>): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.name || input.name.trim().length < 2) {
    errors.name = 'Nama pengirim minimal 2 karakter.';
  }
  if (!input.email || !EMAIL_REGEX.test(input.email.trim())) {
    errors.email = 'Alamat email tidak valid.';
  }
  if (!input.whatsapp || !PHONE_REGEX.test(input.whatsapp.trim())) {
    errors.whatsapp = 'Nomor WhatsApp tidak valid.';
  }
  if (!input.subject || input.subject.trim().length < 3) {
    errors.subject = 'Subjek pesan minimal 3 karakter.';
  }
  if (!input.message || input.message.trim().length < 3) {
    errors.message = 'Isi pesan minimal 3 karakter.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateEbookOrderInput(input: Partial<EbookOrderInput>): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.ebook_id || Number(input.ebook_id) <= 0) {
    errors.ebook_id = 'E-book tidak valid.';
  }
  if (input.currency !== 'IDR' && input.currency !== 'USD') {
    errors.currency = 'Pilih mata uang IDR atau USD.';
  }
  if (!input.quantity || Number(input.quantity) < 1 || Number(input.quantity) > 20) {
    errors.quantity = 'Jumlah pesanan antara 1 hingga 20.';
  }
  if (!input.buyer_name || input.buyer_name.trim().length < 2) {
    errors.buyer_name = 'Nama lengkap minimal 2 karakter.';
  }
  if (!input.buyer_email || !EMAIL_REGEX.test(input.buyer_email.trim())) {
    errors.buyer_email = 'Format email tidak valid (untuk pengiriman PDF).';
  }
  if (!input.buyer_whatsapp || !PHONE_REGEX.test(input.buyer_whatsapp.trim())) {
    errors.buyer_whatsapp = 'Nomor WhatsApp harus valid (8–22 digit).';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export interface TestimonialInput {
  guest_name: string;
  origin_country: string;
  rating: number;
  quote: string;
  service_visited?: string;
}

export function validateTestimonialInput(input: Partial<TestimonialInput>): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.guest_name || input.guest_name.trim().length < 2) {
    errors.guest_name = 'Nama minimal 2 karakter.';
  }
  if (!input.origin_country || input.origin_country.trim().length < 2) {
    errors.origin_country = 'Negara asal minimal 2 karakter.';
  }
  const rating = Number(input.rating);
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    errors.rating = 'Pilih rating antara 1 hingga 5 bintang.';
  }
  if (!input.quote || input.quote.trim().length < 5) {
    errors.quote = 'Tulisan ulasan minimal 5 karakter.';
  } else if (input.quote.trim().length > 600) {
    errors.quote = 'Tulisan ulasan maksimal 600 karakter.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export interface UserCreateInput {
  name: string;
  email: string;
  password: string;
  role_id: number;
}

export function validateNewUserInput(input: Partial<UserCreateInput>): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.name || input.name.trim().length < 2) {
    errors.name = 'Nama lengkap minimal 2 karakter.';
  }
  if (!input.email || !EMAIL_REGEX.test(input.email.trim())) {
    errors.email = 'Format email tidak valid.';
  }
  if (!input.password || String(input.password).length < 8) {
    errors.password = 'Password minimal 8 karakter.';
  }
  if (!input.role_id || Number(input.role_id) <= 0) {
    errors.role_id = 'Pilih role pengguna terlebih dahulu.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export interface RegisteredUsersSummary {
  total: number;
  active: number;
  inactive: number;
  superAdmins: number;
  admins: number;
  loggedIn: number;
  neverLoggedIn: number;
}

export function summarizeRegisteredUsers(users: Pick<User, 'is_active' | 'role_slug' | 'last_login_at'>[]): RegisteredUsersSummary {
  const total = users.length;
  let active = 0;
  let inactive = 0;
  let superAdmins = 0;
  let admins = 0;
  let loggedIn = 0;

  for (const u of users) {
    if (u.is_active) active += 1;
    else inactive += 1;
    if (u.role_slug === 'super_admin') superAdmins += 1;
    else admins += 1;
    if (u.last_login_at) loggedIn += 1;
  }

  return {
    total,
    active,
    inactive,
    superAdmins,
    admins,
    loggedIn,
    neverLoggedIn: Math.max(0, total - loggedIn),
  };
}

export function canDeleteUser(
  users: Pick<User, 'id' | 'role_slug' | 'is_active'>[],
  targetId: number,
  actingUserId: number
): { allowed: boolean; reason?: string } {
  const target = users.find((u) => u.id === targetId);
  if (!target) {
    return { allowed: false, reason: 'User tidak ditemukan.' };
  }
  if (target.id === actingUserId) {
    return { allowed: false, reason: 'Tidak dapat menghapus akun yang sedang Anda gunakan login.' };
  }
  if (target.role_slug === 'super_admin') {
    const remainingSuperAdmins = users.filter((u) => u.role_slug === 'super_admin' && u.is_active && u.id !== target.id);
    if (remainingSuperAdmins.length === 0) {
      return { allowed: false, reason: 'Minimal harus tersisa satu akun Super Admin aktif.' };
    }
  }
  return { allowed: true };
}

export function validateUserEditInput(input: {
  name?: string;
  email?: string;
  phone?: string;
  role_id?: number;
}): ValidationResult {
  const errors: Record<string, string> = {};
  if (!input.name || input.name.trim().length < 2) {
    errors.name = 'Nama lengkap minimal 2 karakter.';
  }
  if (!input.email || !EMAIL_REGEX.test(input.email.trim())) {
    errors.email = 'Format email tidak valid.';
  }
  if (input.phone && input.phone.trim().length > 0 && !PHONE_REGEX.test(input.phone.trim())) {
    errors.phone = 'Nomor HP / WhatsApp tidak valid (8–22 digit).';
  }
  if (!input.role_id || Number(input.role_id) <= 0) {
    errors.role_id = 'Pilih role pengguna.';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function canDeleteUserPassword(
  users: Pick<User, 'id' | 'role_slug' | 'is_active'>[],
  targetId: number,
  actingUserId: number
): { allowed: boolean; reason?: string } {
  const target = users.find((u) => u.id === targetId);
  if (!target) {
    return { allowed: false, reason: 'User tidak ditemukan.' };
  }
  if (target.id === actingUserId) {
    return { allowed: false, reason: 'Tidak dapat menghapus password akun yang sedang Anda gunakan.' };
  }
  if (target.role_slug === 'super_admin') {
    const remainingSuperAdmins = users.filter((u) => u.role_slug === 'super_admin' && u.is_active && u.id !== target.id);
    if (remainingSuperAdmins.length === 0) {
      return { allowed: false, reason: 'Tidak dapat menghapus password satu-satunya Super Admin aktif.' };
    }
  }
  return { allowed: true };
}

export function validatePasswordResetRequestInput(input: {
  requester_name?: string;
  email?: string;
  whatsapp?: string;
}): ValidationResult {
  const errors: Record<string, string> = {};
  if (!input.requester_name || input.requester_name.trim().length < 2) {
    errors.requester_name = 'Nama lengkap minimal 2 karakter.';
  }
  if (!input.email || !EMAIL_REGEX.test(input.email.trim())) {
    errors.email = 'Masukkan alamat email akun yang valid.';
  }
  if (!input.whatsapp || !PHONE_REGEX.test(input.whatsapp.trim())) {
    errors.whatsapp = 'Masukkan nomor WhatsApp aktif (8–22 digit).';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validatePasswordResetConfirmInput(input: {
  email?: string;
  reset_code?: string;
  new_password?: string;
  confirm_password?: string;
}): ValidationResult {
  const errors: Record<string, string> = {};
  if (!input.email || !EMAIL_REGEX.test(input.email.trim())) {
    errors.email = 'Format email tidak valid.';
  }
  if (!input.reset_code || input.reset_code.trim().length < 4) {
    errors.reset_code = 'Masukkan kode izin reset dari WhatsApp Super Admin.';
  }
  if (!input.new_password || String(input.new_password).length < 8) {
    errors.new_password = 'Password baru minimal 8 karakter.';
  }
  if (input.confirm_password !== undefined && input.new_password !== input.confirm_password) {
    errors.confirm_password = 'Konfirmasi password tidak cocok.';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function buildPasswordResetWhatsAppMessage(params: {
  requesterName: string;
  email: string;
  resetCode: string;
  portalUrl?: string;
}): string {
  const lines = [
    `Halo ${params.requesterName},`,
    `Permintaan reset password akun Travelerspapua (${params.email}) telah disetujui oleh Super Admin.`,
    `Kode izin buat password baru Anda: *${params.resetCode}*`,
    'Silakan buka halaman Lupa Password, pilih tab "Buat Password Baru", lalu masukkan kode tersebut (berlaku 24 jam).',
    ...(params.portalUrl ? [`Link portal: ${params.portalUrl}`] : []),
    'Terima kasih — Super Admin Travelerspapua',
  ];
  return lines.join('\n');
}

export function generateBookingCode(now = new Date(), randomSuffix?: string): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = randomSuffix ?? Math.random().toString(36).substring(2, 6).toUpperCase();
  return `TP-${y}${m}${d}-${rand}`;
}

export function generateEbookOrderCode(now = new Date(), randomSuffix?: string): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = randomSuffix ?? Math.random().toString(36).substring(2, 6).toUpperCase();
  return `TP-EBK-${y}${m}${d}-${rand}`;
}

export function formatIdr(amount: number | null | undefined): string {
  if (amount === null || amount === undefined || Number.isNaN(amount)) {
    return 'Hubungi untuk tarif';
  }
  return `Rp${new Intl.NumberFormat('id-ID').format(amount)}`;
}

export function formatUsd(amount: number | null | undefined): string {
  if (amount === null || amount === undefined || Number.isNaN(amount)) {
    return 'Contact for price';
  }
  const formatted = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
  return `$${formatted} USD`;
}

export function formatEbookPrice(currency: EbookCurrency, amount: number): string {
  return currency === 'USD' ? formatUsd(amount) : formatIdr(amount);
}

export function calculateEbookOrderTotal(
  currency: EbookCurrency,
  priceIdr: number,
  priceUsd: number,
  quantity: number
): { unitPrice: number; totalAmount: number; formattedUnit: string; formattedTotal: string } {
  const safeQty = Math.max(1, Math.min(20, Math.floor(Number(quantity) || 1)));
  const unitPrice = currency === 'USD' ? Number(priceUsd) : Number(priceIdr);
  const totalAmount = Number((unitPrice * safeQty).toFixed(currency === 'USD' ? 2 : 0));
  return {
    unitPrice,
    totalAmount,
    formattedUnit: formatEbookPrice(currency, unitPrice),
    formattedTotal: formatEbookPrice(currency, totalAmount),
  };
}

export function buildWhatsAppLink(phoneOrUrl: string, message: string): string {
  const digits = phoneOrUrl.replace(/[^\d]/g, '');
  const normalized = digits.startsWith('0') ? `62${digits.slice(1)}` : digits;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}

export function buildEbookWhatsAppOrderUrl(params: {
  adminWhatsapp: string;
  ebookTitle: string;
  currency: EbookCurrency;
  unitPrice: number;
  quantity?: number;
  orderCode?: string;
  buyerName?: string;
  buyerEmail?: string;
}): string {
  const qty = Math.max(1, params.quantity ?? 1);
  const total = params.unitPrice * qty;
  const formattedUnit = formatEbookPrice(params.currency, params.unitPrice);
  const formattedTotal = formatEbookPrice(params.currency, total);
  const lines = [
    'Halo Admin Travelerspapua, saya ingin beli / order E-book:',
    ...(params.orderCode ? [`Kode Order: ${params.orderCode}`] : []),
    `Judul E-book: ${params.ebookTitle}`,
    `Mata Uang: ${params.currency}`,
    `Harga Satuan: ${formattedUnit}`,
    `Jumlah: ${qty}x`,
    `Total Bayar: ${formattedTotal}`,
    ...(params.buyerName ? [`Nama Pembeli: ${params.buyerName}`] : []),
    ...(params.buyerEmail ? [`Email Pengiriman PDF: ${params.buyerEmail}`] : []),
    'Mohon informasi pembayaran agar E-book PDF dapat dikirim. Terima kasih.',
  ];
  return buildWhatsAppLink(params.adminWhatsapp, lines.join('\n'));
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function escapeCsvCell(value: unknown): string {
  const str = String(value ?? '');
  if (str.includes('"') || str.includes(',') || str.includes('\n') || str.includes('\r')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function hasPermission(user: Pick<User, 'role_slug' | 'permissions'> | null | undefined, perm: PermissionKey): boolean {
  if (!user) return false;
  if (user.role_slug === 'super_admin') return true;
  return user.permissions.includes(perm);
}

export const BOOKING_STATUS_ORDER: BookingStatus[] = [
  'pending',
  'awaiting_confirmation',
  'confirmed',
  'awaiting_payment',
  'dp_paid',
  'paid',
  'ongoing',
  'completed',
  'rejected',
  'cancelled',
];

export const BOOKING_STATUS_STYLE: Record<BookingStatus, { bg: string; text: string }> = {
  pending: { bg: 'bg-amber-50 border-amber-200', text: 'text-amber-800' },
  awaiting_confirmation: { bg: 'bg-sky-50 border-sky-200', text: 'text-[#123B67]' },
  confirmed: { bg: 'bg-emerald-50 border-emerald-200', text: 'text-emerald-800' },
  awaiting_payment: { bg: 'bg-indigo-50 border-indigo-200', text: 'text-indigo-800' },
  dp_paid: { bg: 'bg-cyan-50 border-cyan-200', text: 'text-cyan-800' },
  paid: { bg: 'bg-teal-50 border-teal-200', text: 'text-teal-800' },
  ongoing: { bg: 'bg-blue-50 border-blue-200', text: 'text-blue-800' },
  completed: { bg: 'bg-slate-100 border-slate-300', text: 'text-slate-800' },
  rejected: { bg: 'bg-rose-50 border-rose-200', text: 'text-rose-800' },
  cancelled: { bg: 'bg-rose-50 border-rose-200', text: 'text-rose-800' },
};

export const BOOKING_STATUS_LABEL_ID: Record<BookingStatus, string> = {
  pending: 'Baru',
  awaiting_confirmation: 'Menunggu Konfirmasi',
  confirmed: 'Dikonfirmasi',
  awaiting_payment: 'Menunggu Pembayaran',
  dp_paid: 'Sudah DP',
  paid: 'Lunas',
  ongoing: 'Trip Berjalan',
  completed: 'Selesai',
  rejected: 'Ditolak',
  cancelled: 'Dibatalkan',
};
