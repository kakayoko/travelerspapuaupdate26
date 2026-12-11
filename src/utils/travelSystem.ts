import type {
  AgentProfile,
  Booking,
  BookingStatus,
  CommissionRecord,
  ETicket,
  ExpenseRecord,
  FinancialSummary,
  NotificationItem,
  PaymentStatus,
  PaymentTransaction,
  RefundRecord,
  RoleSlug,
  TicketStatus,
  TripSchedule,
} from '../types';
import type { ValidationResult } from './validation';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d\s()-]{8,22}$/;

export const PAYMENT_STATUS_LABEL_ID: Record<PaymentStatus, string> = {
  unpaid: 'Belum Bayar',
  awaiting_verification: 'Menunggu Verifikasi',
  dp_received: 'DP Diterima',
  awaiting_settlement: 'Menunggu Pelunasan',
  paid: 'Lunas',
  rejected: 'Pembayaran Ditolak',
  refund_processing: 'Refund Diproses',
  refunded: 'Refund Selesai',
};

export const PAYMENT_STATUS_STYLE: Record<PaymentStatus, { bg: string; text: string }> = {
  unpaid: { bg: 'bg-slate-100 border-slate-200', text: 'text-slate-700' },
  awaiting_verification: { bg: 'bg-amber-50 border-amber-200', text: 'text-amber-800' },
  dp_received: { bg: 'bg-cyan-50 border-cyan-200', text: 'text-cyan-800' },
  awaiting_settlement: { bg: 'bg-indigo-50 border-indigo-200', text: 'text-indigo-800' },
  paid: { bg: 'bg-emerald-50 border-emerald-200', text: 'text-emerald-800' },
  rejected: { bg: 'bg-rose-50 border-rose-200', text: 'text-rose-800' },
  refund_processing: { bg: 'bg-orange-50 border-orange-200', text: 'text-orange-800' },
  refunded: { bg: 'bg-slate-100 border-slate-300', text: 'text-slate-700' },
};

export function validateGuestRegistration(input: {
  name?: string;
  email?: string;
  phone?: string;
  password?: string;
  confirm_password?: string;
}): ValidationResult {
  const errors: Record<string, string> = {};
  if (!input.name || input.name.trim().length < 2) {
    errors.name = 'Nama lengkap minimal 2 karakter.';
  }
  const hasEmail = Boolean(input.email && input.email.trim());
  const hasPhone = Boolean(input.phone && input.phone.trim());
  if (!hasEmail && !hasPhone) {
    errors.email = 'Isi email atau nomor HP aktif.';
  }
  if (hasEmail && !EMAIL_REGEX.test(input.email!.trim())) {
    errors.email = 'Format email tidak valid.';
  }
  if (hasPhone && !PHONE_REGEX.test(input.phone!.trim())) {
    errors.phone = 'Format nomor HP / WhatsApp tidak valid.';
  }
  if (!input.password || input.password.length < 8) {
    errors.password = 'Password minimal 8 karakter.';
  }
  if (input.password !== input.confirm_password) {
    errors.confirm_password = 'Konfirmasi password tidak cocok.';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateAgentRegistration(input: {
  agency_name?: string;
  pic_name?: string;
  email?: string;
  phone?: string;
  password?: string;
  confirm_password?: string;
  address?: string;
  city?: string;
  province?: string;
  bank_name?: string;
  bank_account_number?: string;
  bank_account_holder?: string;
}): ValidationResult {
  const errors: Record<string, string> = {};
  if (!input.agency_name || input.agency_name.trim().length < 2) {
    errors.agency_name = 'Nama lengkap / usaha agent wajib diisi.';
  }
  if (!input.pic_name || input.pic_name.trim().length < 2) {
    errors.pic_name = 'Nama penanggung jawab wajib diisi.';
  }
  if (!input.email || !EMAIL_REGEX.test(input.email.trim())) {
    errors.email = 'Email aktif yang valid wajib diisi.';
  }
  if (!input.phone || !PHONE_REGEX.test(input.phone.trim())) {
    errors.phone = 'Nomor HP / WhatsApp aktif wajib diisi.';
  }
  if (!input.password || input.password.length < 8) {
    errors.password = 'Password minimal 8 karakter.';
  }
  if (input.password !== input.confirm_password) {
    errors.confirm_password = 'Konfirmasi password tidak cocok.';
  }
  if (!input.address || input.address.trim().length < 5) {
    errors.address = 'Alamat lengkap wajib diisi.';
  }
  if (!input.city || input.city.trim().length < 2) {
    errors.city = 'Kota / Kabupaten wajib diisi.';
  }
  if (!input.province || input.province.trim().length < 2) {
    errors.province = 'Provinsi wajib diisi.';
  }
  if (!input.bank_name || input.bank_name.trim().length < 2) {
    errors.bank_name = 'Nama bank wajib diisi.';
  }
  if (!input.bank_account_number || input.bank_account_number.trim().length < 5) {
    errors.bank_account_number = 'Nomor rekening wajib diisi.';
  }
  if (!input.bank_account_holder || input.bank_account_holder.trim().length < 2) {
    errors.bank_account_holder = 'Nama pemilik rekening wajib diisi.';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function checkScheduleCapacity(
  schedule: Pick<TripSchedule, 'capacity' | 'booked_seats' | 'status'>,
  requestedGuests: number
): { ok: boolean; remainingBefore: number; remainingAfter: number; error?: string } {
  const safeReq = Math.max(0, Math.floor(Number(requestedGuests) || 0));
  const remainingBefore = Math.max(0, schedule.capacity - schedule.booked_seats);
  if (schedule.status === 'cancelled' || schedule.status === 'completed') {
    return {
      ok: false,
      remainingBefore,
      remainingAfter: remainingBefore,
      error: 'Jadwal trip ini sudah ditutup atau selesai.',
    };
  }
  if (safeReq <= 0) {
    return {
      ok: false,
      remainingBefore,
      remainingAfter: remainingBefore,
      error: 'Jumlah peserta minimal 1 orang.',
    };
  }
  if (safeReq > remainingBefore) {
    return {
      ok: false,
      remainingBefore,
      remainingAfter: remainingBefore,
      error: `Kuota tidak mencukupi. Sisa kursi tersedia: ${remainingBefore} peserta.`,
    };
  }
  return {
    ok: true,
    remainingBefore,
    remainingAfter: remainingBefore - safeReq,
  };
}

export function computeBookingAmounts(params: {
  unitPriceIdr: number | null;
  adultsCount: number;
  childrenCount?: number;
  childPriceIdr?: number;
  minDpPercentage?: number;
  customTotal?: number;
}): { totalAmount: number; dpRequiredAmount: number } {
  const adults = Math.max(1, Math.floor(Number(params.adultsCount) || 1));
  const children = Math.max(0, Math.floor(Number(params.childrenCount) || 0));
  const adultPrice = Math.max(0, Number(params.unitPriceIdr) || 0);
  const childPrice =
    params.childPriceIdr !== undefined
      ? Math.max(0, Number(params.childPriceIdr))
      : Math.round(adultPrice * 0.75);

  const computedTotal =
    params.customTotal !== undefined && params.customTotal > 0
      ? Math.round(params.customTotal)
      : Math.round(adults * adultPrice + children * childPrice);

  const minPct = Math.min(100, Math.max(10, Number(params.minDpPercentage ?? 30)));
  const dpRequiredAmount = Math.round((computedTotal * minPct) / 100);
  return { totalAmount: computedTotal, dpRequiredAmount };
}

export function computeBookingPaymentLedger(params: {
  totalAmount: number;
  dpRequiredAmount: number;
  transactions: Pick<PaymentTransaction, 'amount' | 'payment_kind' | 'status'>[];
  refunds?: Pick<RefundRecord, 'amount' | 'status'>[];
}): {
  paidAmount: number;
  remainingAmount: number;
  paymentStatus: PaymentStatus;
  hasPendingVerification: boolean;
  hasDpVerified: boolean;
} {
  const total = Math.max(0, Math.round(params.totalAmount || 0));
  const verifiedSum = params.transactions
    .filter((t) => t.status === 'verified')
    .reduce((acc, t) => acc + Math.max(0, Number(t.amount) || 0), 0);

  const pendingCount = params.transactions.filter((t) => t.status === 'awaiting_verification').length;
  const rejectedCount = params.transactions.filter((t) => t.status === 'rejected').length;

  const activeRefunds = params.refunds || [];
  if (activeRefunds.some((r) => r.status === 'completed')) {
    return {
      paidAmount: verifiedSum,
      remainingAmount: Math.max(0, total - verifiedSum),
      paymentStatus: 'refunded',
      hasPendingVerification: false,
      hasDpVerified: false,
    };
  }
  if (activeRefunds.some((r) => r.status === 'processing')) {
    return {
      paidAmount: verifiedSum,
      remainingAmount: Math.max(0, total - verifiedSum),
      paymentStatus: 'refund_processing',
      hasPendingVerification: pendingCount > 0,
      hasDpVerified: verifiedSum > 0,
    };
  }

  const remainingAmount = Math.max(0, total - verifiedSum);
  const hasDpVerified = verifiedSum > 0 && verifiedSum < total;

  let paymentStatus: PaymentStatus = 'unpaid';
  if (total > 0 && verifiedSum >= total) {
    paymentStatus = 'paid';
  } else if (verifiedSum > 0 && verifiedSum < total) {
    paymentStatus = pendingCount > 0 ? 'awaiting_verification' : 'dp_received';
  } else if (pendingCount > 0) {
    paymentStatus = 'awaiting_verification';
  } else if (rejectedCount > 0) {
    paymentStatus = 'rejected';
  }

  return {
    paidAmount: verifiedSum,
    remainingAmount,
    paymentStatus,
    hasPendingVerification: pendingCount > 0,
    hasDpVerified,
  };
}

export function calculateCommissionAmount(params: {
  bookingTotal: number;
  guestsCount: number;
  commissionType: AgentProfile['commission_type'];
  rate: number;
}): number {
  const rate = Math.max(0, Number(params.rate) || 0);
  if (params.commissionType === 'fixed_per_guest') {
    return Math.round(Math.max(1, params.guestsCount) * rate);
  }
  return Math.round((Math.max(0, params.bookingTotal) * rate) / 100);
}

export function canIssueETicket(booking: Pick<Booking, 'status' | 'payment_status' | 'paid_amount'>): {
  allowed: boolean;
  reason?: string;
} {
  if (booking.status === 'cancelled' || booking.status === 'rejected') {
    return { allowed: false, reason: 'Booking yang dibatalkan atau ditolak tidak dapat diterbitkan E-Ticket.' };
  }
  const eligiblePayment: PaymentStatus[] = ['dp_received', 'awaiting_settlement', 'paid'];
  if (!eligiblePayment.includes(booking.payment_status) && booking.paid_amount <= 0) {
    return {
      allowed: false,
      reason: 'Minimal pembayaran DP harus sudah terverifikasi sebelum menerbitkan E-Ticket.',
    };
  }
  return { allowed: true };
}

export function evaluateTicketScan(ticket: ETicket | undefined): {
  valid: boolean;
  code: 'VALID' | 'ALREADY_USED' | 'CANCELLED' | 'NOT_FOUND';
  message: string;
} {
  if (!ticket) {
    return { valid: false, code: 'NOT_FOUND', message: 'Nomor tiket tidak ditemukan di sistem Travelerspapua.' };
  }
  if (ticket.status === 'cancelled' || ticket.status === 'invalid') {
    return { valid: false, code: 'CANCELLED', message: 'Tiket telah dibatalkan atau dinyatakan tidak berlaku.' };
  }
  if (ticket.status === 'used') {
    return {
      valid: false,
      code: 'ALREADY_USED',
      message: `Tiket sudah digunakan check-in pada ${ticket.checked_in_at || '-'}.`,
    };
  }
  return {
    valid: true,
    code: 'VALID',
    message: 'Tiket valid dan siap untuk keberangkatan / check-in.',
  };
}

export interface GuestBookingTicketStatusInfo {
  booking_code: string;
  service_name: string;
  guest_name: string;
  departure_date: string;
  return_date: string;
  guests_count: number;
  booking_status: BookingStatus;
  payment_status: PaymentStatus;
  paid_amount: number;
  remaining_amount: number;
  rejection_reason?: string;
  admin_note?: string;
  status_headline: string;
  status_detail: string;
}

export interface GuestTicketLookupResult {
  outcome: 'ticket_registered' | 'not_issued_yet' | 'not_found';
  registered: boolean;
  valid: boolean;
  code: 'VALID' | 'ALREADY_USED' | 'CANCELLED' | 'TICKET_NOT_ISSUED' | 'NOT_FOUND';
  message: string;
  ticket?: ETicket;
  booking_status_info?: GuestBookingTicketStatusInfo;
}

export function extractTicketLookupCode(rawInput: string): string {
  const trimmed = String(rawInput || '').trim();
  if (!trimmed) return '';
  if (trimmed.includes('|')) {
    const parts = trimmed.split('|').map((p) => p.trim()).filter(Boolean);
    return (parts[1] || parts[0] || trimmed).toUpperCase();
  }
  return trimmed.toUpperCase();
}

export function describeUnissuedBookingStatus(booking: Booking): {
  headline: string;
  detail: string;
} {
  if (booking.status === 'rejected') {
    return {
      headline: 'Booking Ditolak oleh Super Admin / Admin',
      detail: booking.rejection_reason
        ? `E-Ticket tidak diterbitkan karena booking ditolak: ${booking.rejection_reason}`
        : 'E-Ticket tidak diterbitkan karena booking ditolak oleh tim admin.',
    };
  }
  if (booking.status === 'cancelled') {
    return {
      headline: 'Booking Dibatalkan',
      detail: booking.rejection_reason
        ? `E-Ticket belum/tidak diterbitkan karena booking berstatus dibatalkan (${booking.rejection_reason}).`
        : 'E-Ticket belum/tidak diterbitkan karena booking berstatus dibatalkan.',
    };
  }
  if (booking.payment_status === 'rejected') {
    return {
      headline: 'Pembayaran Perlu Diperbaiki',
      detail: 'Bukti pembayaran terakhir ditolak. Silakan unggah ulang bukti transfer di Akun Tamu agar E-Ticket dapat diterbitkan.',
    };
  }
  if (booking.payment_status === 'awaiting_verification') {
    return {
      headline: 'Bukti Pembayaran Sedang Diverifikasi Admin',
      detail: 'E-Ticket akan segera diterbitkan oleh Admin / Super Admin setelah bukti transfer Anda selesai diverifikasi.',
    };
  }
  if (booking.status === 'pending' || booking.status === 'awaiting_confirmation') {
    return {
      headline: 'Menunggu Konfirmasi Admin / Super Admin',
      detail: 'Pesanan Anda sedang ditinjau oleh tim kami. E-Ticket akan diterbitkan setelah konfirmasi jadwal & verifikasi pembayaran DP.',
    };
  }
  if (booking.status === 'confirmed' || booking.status === 'awaiting_payment') {
    return {
      headline: 'Booking Dikonfirmasi · Menunggu Pembayaran DP',
      detail: 'Booking Anda sudah dikonfirmasi. Silakan selesaikan pembayaran minimal DP melalui Akun Tamu untuk penerbitan E-Ticket QR.',
    };
  }
  if (booking.status === 'dp_paid' || booking.payment_status === 'dp_received') {
    return {
      headline: 'DP Terverifikasi · E-Ticket Menunggu Penerbitan',
      detail: 'Pembayaran DP sudah diverifikasi. Admin / Super Admin sedang memproses penerbitan E-Ticket QR resmi Anda.',
    };
  }
  if (booking.status === 'paid' || booking.status === 'ongoing' || booking.status === 'completed') {
    return {
      headline: 'Pembayaran Lunas · E-Ticket Dalam Proses Penerbitan',
      detail: 'Pembayaran Anda tercatat lunas. Jika E-Ticket QR belum muncul, silakan hubungi Admin melalui WhatsApp.',
    };
  }
  return {
    headline: 'E-Ticket Belum Diterbitkan',
    detail: 'Booking tercatat di sistem dan sedang menunggu pemrosesan E-Ticket oleh Super Admin / Admin.',
  };
}

export function resolveGuestTicketLookup(
  rawInput: string,
  tickets: ETicket[],
  bookings: Booking[]
): GuestTicketLookupResult {
  const code = extractTicketLookupCode(rawInput);
  if (!code) {
    return {
      outcome: 'not_found',
      registered: false,
      valid: false,
      code: 'NOT_FOUND',
      message: 'Masukkan nomor E-Ticket atau kode booking terlebih dahulu.',
    };
  }

  const ticket = tickets.find(
    (t) =>
      t.ticket_number.toUpperCase() === code ||
      t.booking_code.toUpperCase() === code ||
      t.qr_payload.toUpperCase() === rawInput.trim().toUpperCase()
  );

  if (ticket) {
    const check = evaluateTicketScan(ticket);
    return {
      outcome: 'ticket_registered',
      registered: true,
      valid: check.valid,
      code: check.code,
      message: check.message,
      ticket,
    };
  }

  const booking = bookings.find(
    (b) => !b.deleted_at && b.booking_code.toUpperCase() === code
  );

  if (booking) {
    const { headline, detail } = describeUnissuedBookingStatus(booking);
    const latestNote =
      booking.notes && booking.notes.length > 0
        ? booking.notes[booking.notes.length - 1]?.note
        : undefined;
    return {
      outcome: 'not_issued_yet',
      registered: false,
      valid: false,
      code: 'TICKET_NOT_ISSUED',
      message: `${headline}. ${detail}`,
      booking_status_info: {
        booking_code: booking.booking_code,
        service_name: booking.service_name,
        guest_name: booking.full_name,
        departure_date: booking.arrival_date,
        return_date: booking.departure_date,
        guests_count: booking.guests_count,
        booking_status: booking.status,
        payment_status: booking.payment_status,
        paid_amount: booking.paid_amount,
        remaining_amount: booking.remaining_amount,
        rejection_reason: booking.rejection_reason,
        admin_note: latestNote,
        status_headline: headline,
        status_detail: detail,
      },
    };
  }

  return {
    outcome: 'not_found',
    registered: false,
    valid: false,
    code: 'NOT_FOUND',
    message: 'E-Ticket belum terdaftar dan kode booking tidak ditemukan. Periksa kembali kode Anda atau hubungi Admin.',
  };
}

export function computeFinancialSummary(params: {
  bookings: Booking[];
  payments: PaymentTransaction[];
  expenses: ExpenseRecord[];
  commissions: CommissionRecord[];
  refunds: RefundRecord[];
}): FinancialSummary {
  const activeBookings = params.bookings.filter(
    (b) => !b.deleted_at && b.status !== 'cancelled' && b.status !== 'rejected'
  );
  const gross_booking_value = activeBookings.reduce((s, b) => s + Math.max(0, b.total_amount || 0), 0);

  const verifiedPayments = params.payments.filter((p) => p.status === 'verified');
  const verified_cash_in = verifiedPayments.reduce((s, p) => s + Math.max(0, p.amount || 0), 0);
  const dp_cash_in = verifiedPayments
    .filter((p) => p.payment_kind === 'dp')
    .reduce((s, p) => s + Math.max(0, p.amount || 0), 0);
  const settlement_cash_in = verifiedPayments
    .filter((p) => p.payment_kind === 'settlement' || p.payment_kind === 'full')
    .reduce((s, p) => s + Math.max(0, p.amount || 0), 0);

  const outstanding_receivables = activeBookings.reduce((s, b) => s + Math.max(0, b.remaining_amount || 0), 0);

  const approved_expenses = params.expenses
    .filter((e) => e.approval_status === 'approved')
    .reduce((s, e) => s + Math.max(0, e.amount || 0), 0);
  const pending_expenses = params.expenses
    .filter((e) => e.approval_status === 'pending')
    .reduce((s, e) => s + Math.max(0, e.amount || 0), 0);

  const activeCommissions = params.commissions.filter((c) => c.status !== 'cancelled');
  const total_commissions = activeCommissions.reduce((s, c) => s + Math.max(0, c.commission_amount || 0), 0);
  const paid_commissions = activeCommissions
    .filter((c) => c.status === 'paid')
    .reduce((s, c) => s + Math.max(0, c.commission_amount || 0), 0);
  const unpaid_commissions = Math.max(0, total_commissions - paid_commissions);

  const completed_refunds = params.refunds
    .filter((r) => r.status === 'completed')
    .reduce((s, r) => s + Math.max(0, r.amount || 0), 0);

  const net_operating_profit =
    verified_cash_in - completed_refunds - approved_expenses - total_commissions;

  return {
    gross_booking_value,
    verified_cash_in,
    dp_cash_in,
    settlement_cash_in,
    outstanding_receivables,
    approved_expenses,
    pending_expenses,
    total_commissions,
    paid_commissions,
    unpaid_commissions,
    completed_refunds,
    net_operating_profit,
  };
}

export function generateSerialCode(prefix: string, now = new Date(), suffix?: string): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = suffix ?? Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${prefix}-${y}${m}${d}-${rand}`;
}

export interface AnalyticsFilter {
  dateFrom?: string;
  dateTo?: string;
  month?: string;
  year?: string;
  adminId?: number | null;
  agentId?: number | null;
  serviceId?: number | null;
}

export function matchesAnalyticsFilter(
  dateIso: string,
  meta: { adminId?: number | null; agentId?: number | null; serviceId?: number | null },
  filter: AnalyticsFilter
): boolean {
  const day = dateIso.slice(0, 10);
  if (filter.dateFrom && day < filter.dateFrom) return false;
  if (filter.dateTo && day > filter.dateTo) return false;
  if (filter.year && !day.startsWith(filter.year)) return false;
  if (filter.month && !day.startsWith(filter.month)) return false;
  if (filter.adminId && meta.adminId !== filter.adminId) return false;
  if (filter.agentId && meta.agentId !== filter.agentId) return false;
  if (filter.serviceId && meta.serviceId !== filter.serviceId) return false;
  return true;
}

export function isNotificationForUser(
  notification: Pick<NotificationItem, 'recipient_user_id' | 'recipient_role'>,
  user: { id: number; role_slug: RoleSlug }
): boolean {
  if (notification.recipient_user_id !== null && notification.recipient_user_id !== undefined) {
    return notification.recipient_user_id === user.id;
  }

  if (user.role_slug === 'guest' || user.role_slug === 'agent') {
    return false;
  }

  if (user.role_slug === 'super_admin') {
    return (
      notification.recipient_role === 'super_admin' ||
      notification.recipient_role === 'admin' ||
      notification.recipient_role === 'all'
    );
  }

  if (user.role_slug === 'admin') {
    return notification.recipient_role === 'admin' || notification.recipient_role === 'all';
  }

  return false;
}

