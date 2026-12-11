import type { NextFunction, Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { appendLog, getDb, nextId, type DatabaseSchema, type StoredUser } from './db';
import { hasPermission, slugify } from '../src/utils/validation';
import {
  calculateCommissionAmount,
  computeBookingPaymentLedger,
  generateSerialCode,
} from '../src/utils/travelSystem';
import type { NotificationItem, PermissionKey, RoleSlug, User } from '../src/types';

export const APP_ROOT =
  typeof __dirname !== 'undefined' && fs.existsSync(path.resolve(__dirname, 'package.json'))
    ? __dirname
    : path.resolve(process.cwd());

export const UPLOADS_DIR = path.resolve(APP_ROOT, 'uploads');
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

interface SessionEntry {
  userId: number;
  expiresAt: number;
}
export const sessions = new Map<string, SessionEntry>();

interface RateLimitBucket {
  count: number;
  resetAt: number;
}
const rateBuckets = new Map<string, RateLimitBucket>();

export function rateLimit(keyPrefix: string, maxRequests: number, windowMs: number) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const key = `${keyPrefix}:${ip}`;
    const now = Date.now();
    const bucket = rateBuckets.get(key);
    if (!bucket || now > bucket.resetAt) {
      rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
      next();
      return;
    }
    if (bucket.count >= maxRequests) {
      res.status(429).json({ error: 'Terlalu banyak permintaan. Silakan coba beberapa saat lagi.' });
      return;
    }
    bucket.count += 1;
    next();
  };
}

export function parseCookies(cookieHeader?: string): Record<string, string> {
  const result: Record<string, string> = {};
  if (!cookieHeader) return result;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx > 0) {
      const k = part.slice(0, idx).trim();
      const v = decodeURIComponent(part.slice(idx + 1).trim());
      result[k] = v;
    }
  }
  return result;
}

export function getSessionToken(req: Request): string | null {
  const authHeader = req.headers.authorization;
  if (typeof authHeader === 'string' && authHeader.trim() !== '') {
    const trimmed = authHeader.trim();
    if (/^bearer(?:\s+|$)/i.test(trimmed)) {
      const token = trimmed.replace(/^bearer\s*/i, '').trim();
      return token || null;
    }
    return null;
  }
  const cookies = parseCookies(req.headers.cookie);
  return cookies.tp_session || null;
}

export function destroyUserSessions(userId: number): void {
  for (const [token, sess] of sessions.entries()) {
    if (sess.userId === userId) {
      sessions.delete(token);
    }
  }
}

export function sanitizeUser(u: StoredUser): User {
  const { password_hash, ...safe } = u;
  return {
    ...safe,
    has_password: Boolean(password_hash && password_hash.trim().length > 0),
  };
}

export interface AuthedRequest extends Request {
  authUser?: User;
}

export function requireAuth(req: AuthedRequest, res: Response, next: NextFunction): void {
  const token = getSessionToken(req);
  if (!token) {
    res.status(401).json({ error: 'Autentikasi diperlukan.' });
    return;
  }
  const entry = sessions.get(token);
  if (!entry || Date.now() > entry.expiresAt) {
    sessions.delete(token);
    res.status(401).json({ error: 'Sesi login telah berakhir.' });
    return;
  }
  const db = getDb();
  const user = db.users.find((u) => u.id === entry.userId && u.is_active);
  if (!user) {
    res.status(401).json({ error: 'Akun tidak aktif atau tidak ditemukan.' });
    return;
  }
  const role = db.roles.find((r) => r.id === user.role_id);
  const effectiveUser: User = {
    ...sanitizeUser(user),
    role_slug: role?.slug ?? user.role_slug,
    permissions: role?.slug === 'super_admin' ? user.permissions : (role?.permissions ?? user.permissions),
  };
  req.authUser = effectiveUser;
  next();
}

export function requireRole(...allowed: RoleSlug[]) {
  return (req: AuthedRequest, res: Response, next: NextFunction): void => {
    if (!req.authUser || !allowed.includes(req.authUser.role_slug)) {
      res.status(403).json({ error: 'Anda tidak memiliki hak akses ke portal ini.' });
      return;
    }
    next();
  };
}

export function requirePermission(perm: PermissionKey) {
  return (req: AuthedRequest, res: Response, next: NextFunction): void => {
    if (!req.authUser || (req.authUser.role_slug !== 'super_admin' && req.authUser.role_slug !== 'admin')) {
      res.status(403).json({ error: 'Akses khusus tim operasional / Super Admin.' });
      return;
    }
    if (!hasPermission(req.authUser, perm)) {
      res.status(403).json({ error: 'Anda tidak memiliki izin untuk mengakses fitur ini.' });
      return;
    }
    next();
  };
}

export function requireSuperAdmin(req: AuthedRequest, res: Response, next: NextFunction): void {
  if (!req.authUser || req.authUser.role_slug !== 'super_admin') {
    res.status(403).json({ error: 'Hanya Super Admin yang diizinkan melakukan tindakan ini.' });
    return;
  }
  next();
}

export function pushNotification(
  db: DatabaseSchema,
  params: Omit<NotificationItem, 'id' | 'is_read' | 'created_at'>
): void {
  db.notifications.unshift({
    id: nextId(db.notifications),
    ...params,
    is_read: false,
    created_at: new Date().toISOString(),
  });
  if (db.notifications.length > 300) {
    db.notifications = db.notifications.slice(0, 300);
  }
}

export function saveUploadedDataUrl(
  filename: string,
  dataUrl: string
): { ok: true; url: string; filename: string } | { ok: false; error: string } {
  if (!filename || !dataUrl || !dataUrl.startsWith('data:')) {
    return { ok: false, error: 'Format file upload tidak valid.' };
  }
  const match = dataUrl.match(/^data:(image\/(png|jpeg|jpg|webp)|application\/pdf);base64,(.+)$/i);
  if (!match) {
    return { ok: false, error: 'Hanya file PNG, JPG, WEBP, atau PDF yang diperbolehkan.' };
  }
  const mime = match[1].toLowerCase();
  const buf = Buffer.from(match[3], 'base64');
  if (buf.length > 10 * 1024 * 1024) {
    return { ok: false, error: 'Ukuran file maksimal 10MB.' };
  }
  const ext = mime === 'application/pdf' ? 'pdf' : mime.split('/')[1].replace('jpeg', 'jpg');
  const safeName = `${Date.now()}-${slugify(path.parse(filename).name).slice(0, 40) || 'file'}.${ext}`;
  fs.writeFileSync(path.join(UPLOADS_DIR, safeName), buf);
  return { ok: true, url: `/uploads/${safeName}`, filename: safeName };
}

export function syncBookingPaymentLedger(db: DatabaseSchema, bookingId: number): void {
  const booking = db.bookings.find((b) => b.id === bookingId);
  if (!booking) return;

  const txns = db.payments.filter((p) => p.booking_id === bookingId);
  const refunds = db.refunds.filter((r) => r.booking_id === bookingId);
  const ledger = computeBookingPaymentLedger({
    totalAmount: booking.total_amount,
    dpRequiredAmount: booking.dp_required_amount,
    transactions: txns,
    refunds,
  });

  booking.paid_amount = ledger.paidAmount;
  booking.remaining_amount = ledger.remainingAmount;
  booking.payment_status = ledger.paymentStatus;

  if (booking.status !== 'cancelled' && booking.status !== 'rejected' && booking.status !== 'completed') {
    if (ledger.paymentStatus === 'paid') {
      booking.status = booking.status === 'ongoing' ? 'ongoing' : 'paid';
    } else if (ledger.paymentStatus === 'dp_received') {
      booking.status = 'dp_paid';
    } else if (ledger.paymentStatus === 'awaiting_verification') {
      if (booking.status === 'pending' || booking.status === 'awaiting_payment') {
        booking.status = 'awaiting_confirmation';
      }
    }
  }

  // Update ticket payment snapshot if an e-ticket already exists
  const ticket = db.tickets.find((t) => t.booking_id === bookingId);
  if (ticket) {
    ticket.payment_status = ledger.paymentStatus;
    ticket.updated_at = new Date().toISOString();
  }

  booking.updated_at = new Date().toISOString();
}

export function syncAgentCommission(db: DatabaseSchema, bookingId: number): void {
  const booking = db.bookings.find((b) => b.id === bookingId);
  if (!booking || !booking.agent_id) return;
  const agent = db.agent_profiles.find((a) => a.id === booking.agent_id);
  if (!agent) return;

  const existing = db.commissions.find((c) => c.booking_id === bookingId);
  const isCancelled = booking.status === 'cancelled' || booking.status === 'rejected';
  const isEligible = booking.payment_status === 'dp_received' || booking.payment_status === 'paid';
  const amount = calculateCommissionAmount({
    bookingTotal: booking.total_amount,
    guestsCount: booking.guests_count,
    commissionType: agent.commission_type,
    rate: agent.commission_rate,
  });

  const now = new Date().toISOString();
  if (!existing) {
    if (isCancelled) return;
    db.commissions.unshift({
      id: nextId(db.commissions),
      commission_code: generateSerialCode('COM'),
      agent_id: agent.id,
      agent_name: agent.agency_name,
      booking_id: booking.id,
      booking_code: booking.booking_code,
      service_name: booking.service_name,
      guests_count: booking.guests_count,
      booking_total: booking.total_amount,
      commission_type: agent.commission_type,
      rate_applied: agent.commission_rate,
      commission_amount: amount,
      status: isEligible ? 'eligible' : 'pending',
      created_at: now,
      updated_at: now,
    });
  } else if (existing.status !== 'paid') {
    existing.commission_amount = amount;
    existing.booking_total = booking.total_amount;
    existing.guests_count = booking.guests_count;
    existing.status = isCancelled ? 'cancelled' : isEligible ? 'eligible' : 'pending';
    existing.updated_at = now;
  }
}

export function logWithSnapshot(
  db: DatabaseSchema,
  req: AuthedRequest,
  params: {
    action: string;
    entity_type: string;
    entity_id: string;
    details: string;
    before?: unknown;
    after?: unknown;
  }
): void {
  appendLog(db, {
    user_id: req.authUser?.id ?? null,
    user_name: req.authUser?.name ?? 'System',
    user_role: req.authUser?.role_slug,
    action: params.action,
    entity_type: params.entity_type,
    entity_id: params.entity_id,
    details: params.details,
    before_data: params.before !== undefined ? JSON.stringify(params.before) : undefined,
    after_data: params.after !== undefined ? JSON.stringify(params.after) : undefined,
    ip_address: req.ip || '',
  });
}

export function buildMinimalPdfBuffer(title: string, subtitle: string, linesInput: string[]): Buffer {
  const sanitizeAscii = (s: string) =>
    s.replace(/[^\x20-\x7E]/g, ' ').replace(/[()\\]/g, (m) => `\\${m}`);
  const wrappedLines: string[] = [
    sanitizeAscii(title),
    sanitizeAscii(subtitle),
    '------------------------------------------------------------------------',
  ];
  for (const rawLine of linesInput) {
    const clean = sanitizeAscii(rawLine);
    const parts = clean.match(/.{1,78}/g) ?? [''];
    wrappedLines.push(...parts);
  }
  wrappedLines.push('------------------------------------------------------------------------');
  wrappedLines.push('Travelerspapua | WhatsApp: +62 821-4959-955 | travelerspapua@gmail.com');

  let stream = 'BT\n/F1 11 Tf\n48 752 Td\n15 TL\n';
  for (const line of wrappedLines.slice(0, 44)) {
    stream += `(${line}) Tj T*\n`;
  }
  stream += 'ET';

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${Buffer.byteLength(stream, 'utf8')} >>\nstream\n${stream}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, 'utf8'));
    pdf += obj;
  }
  const xrefOffset = Buffer.byteLength(pdf, 'utf8');
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
  return Buffer.from(pdf, 'utf8');
}
