import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { appendLog, getDb, hashPassword, nextId, saveDb, verifyPassword, type StoredUser } from './server/db';
import {
  clearEntityTranslations,
  scheduleAutoTranslateAllLocales,
  TARGET_LOCALES,
  translateAllTargetLocales,
  translateDatabaseForLocale,
  type TargetLocale,
} from './server/autoTranslate';
import { CPANEL_DEPLOYMENT_GUIDE, LARAVEL_MVC_BLUEPRINT, MYSQL_SCHEMA_SQL } from './server/mysqlBlueprint';
import {
  BOOKING_STATUS_ORDER,
  calculateEbookOrderTotal,
  escapeCsvCell,
  generateBookingCode,
  generateEbookOrderCode,
  slugify,
  validateBookingInput,
  validateContactInput,
  validateContactMessageEdit,
  validateEbookOrderInput,
  validateTestimonialInput,
  validateNewUserInput,
  validateUserEditInput,
  validatePasswordResetRequestInput,
  validatePasswordResetConfirmInput,
  canDeleteUserPassword,
  summarizeRegisteredUsers,
  canDeleteUser,
} from './src/utils/validation';
import { computeBookingAmounts } from './src/utils/travelSystem';
import { normalizeItinerary, normalizeServicePhotos } from './src/utils/currency';
import type { BookingStatus, EbookCurrency, EbookOrderStatus, User } from './src/types';
import {
  APP_ROOT,
  UPLOADS_DIR,
  buildMinimalPdfBuffer,
  destroyUserSessions,
  getSessionToken,
  pushNotification,
  rateLimit,
  requireAuth,
  requirePermission,
  requireSuperAdmin,
  sanitizeUser,
  sessions,
  type AuthedRequest,
} from './server/shared';
import { registerPortalRoutes } from './server/routes/portalRoutes';
import { registerOperationsRoutes } from './server/routes/operationsRoutes';

const PORT = Number(process.env.PORT) || 3000;

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '15mb' }));
  app.use('/uploads', express.static(UPLOADS_DIR));

  // Ensure DB initialized
  getDb();

  // ========================
  // PUBLIC API
  // ========================
  app.get('/api/public/bootstrap', (_req, res) => {
    const db = getDb();
    res.json({
      settings: db.website_settings,
      translations: db.translations,
      categories: db.service_categories
        .filter((c) => c.is_active)
        .sort((a, b) => a.sort_order - b.sort_order),
      services: db.services
        .filter((s) => !s.deleted_at && s.is_published)
        .sort((a, b) => a.sort_order - b.sort_order),
      ebooks: db.ebooks
        .filter((e) => !e.deleted_at && e.is_active)
        .sort((a, b) => a.sort_order - b.sort_order),
      travel_guides: db.travel_guides
        .filter((g) => g.is_active)
        .sort((a, b) => a.sort_order - b.sort_order),
      article_categories: db.article_categories,
      articles: db.articles
        .filter((a) => !a.deleted_at && a.status === 'published')
        .sort((a, b) => b.published_at.localeCompare(a.published_at)),
      team_members: db.team_members
        .filter((t) => t.is_active)
        .sort((a, b) => a.sort_order - b.sort_order),
      galleries: db.galleries
        .filter((g) => g.is_active)
        .sort((a, b) => a.sort_order - b.sort_order),
      testimonials: db.testimonials
        .filter((t) => t.is_published && t.consent_verified)
        .sort((a, b) => b.created_at.localeCompare(a.created_at) || b.id - a.id),
    });
  });

  app.post('/api/public/track-visit', (_req, res) => {
    const db = getDb();
    db.website_settings.visitor_count = (db.website_settings.visitor_count || 0) + 1;
    saveDb(db);
    res.json({ ok: true });
  });

  app.post('/api/public/auto-translate', rateLimit('auto_translate', 30, 60_000), async (req, res) => {
    const rawLocale = String(req.body?.locale || '').trim();
    if (!TARGET_LOCALES.includes(rawLocale as TargetLocale)) {
      res.json({ ok: true, updated: false });
      return;
    }
    const locale = rawLocale as TargetLocale;
    try {
      const db = getDb();
      const updated = await translateDatabaseForLocale(db, locale);
      if (updated) {
        saveDb(db);
      }
      res.json({ ok: true, updated });
    } catch {
      res.json({ ok: false, updated: false });
    }
  });

  app.get('/api/public/ebooks/:id/download', (req, res) => {
    const db = getDb();
    const id = Number(req.params.id);
    const ebook = db.ebooks.find((e) => e.id === id && !e.deleted_at && e.is_active);
    if (!ebook) {
      res.status(404).json({ error: 'E-book tidak ditemukan.' });
      return;
    }
    if (ebook.pdf_url && ebook.pdf_url.startsWith('/uploads/')) {
      const localPath = path.resolve(APP_ROOT, ebook.pdf_url.slice(1));
      if (fs.existsSync(localPath)) {
        res.download(localPath, `${slugify(ebook.title)}.pdf`);
        return;
      }
    }
    const pdfBuf = buildMinimalPdfBuffer(
      ebook.title,
      ebook.subtitle,
      [
        ebook.description,
        `Resmi disusun tim lapangan Travelerspapua di Sorong & Waisai. Kunjungi ${db.website_settings.whatsapp_link} untuk konsultasi langsung jadwal kapal cepat Sorong-Waisai, penginapan Selat Dampier, serta pengurusan retribusi resmi.`,
      ]
    );
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${slugify(ebook.title)}.pdf"`);
    res.send(pdfBuf);
  });

  app.post('/api/public/bookings', rateLimit('booking', 15, 60_000), (req, res) => {
    const validation = validateBookingInput(req.body);
    if (!validation.valid) {
      res.status(400).json({ error: 'Validasi formulir gagal.', errors: validation.errors });
      return;
    }

    const db = getDb();
    const serviceId = Number(req.body.service_id);
    const service = db.services.find((s) => s.id === serviceId && !s.deleted_at && s.is_published);
    if (!service) {
      res.status(404).json({ error: 'Layanan tidak ditemukan atau tidak aktif.' });
      return;
    }

    const now = new Date().toISOString();
    const prefix = db.website_settings.booking_code_prefix || 'TP';
    const bookingCode = generateBookingCode().replace(/^TP/, prefix);
    const guestsCount = Number(req.body.guests_count);
    const { totalAmount, dpRequiredAmount } = computeBookingAmounts({
      unitPriceIdr: service.price_idr || 1500000,
      adultsCount: guestsCount,
      minDpPercentage: db.website_settings.min_dp_percentage ?? 30,
    });
    const newBooking = {
      id: nextId(db.bookings),
      booking_code: bookingCode,
      service_id: service.id,
      service_name: service.name,
      schedule_id: null,
      source: 'public' as const,
      guest_user_id: null,
      agent_id: null,
      full_name: String(req.body.full_name).trim(),
      email: String(req.body.email).trim(),
      whatsapp: String(req.body.whatsapp).trim(),
      country: String(req.body.country).trim(),
      arrival_date: String(req.body.arrival_date),
      departure_date: String(req.body.departure_date),
      guests_count: guestsCount,
      adults_count: guestsCount,
      children_count: 0,
      rooms_count: Number(req.body.rooms_count || 0),
      special_request: String(req.body.special_request || '').trim(),
      payment_choice: 'dp' as const,
      total_amount: totalAmount,
      dp_required_amount: dpRequiredAmount,
      paid_amount: 0,
      remaining_amount: totalAmount,
      payment_status: 'unpaid' as const,
      status: 'awaiting_confirmation' as BookingStatus,
      participants: [],
      documents: [],
      notes: [],
      created_at: now,
      updated_at: now,
      deleted_at: null,
    };

    db.bookings.unshift(newBooking);
    pushNotification(db, {
      recipient_user_id: null,
      recipient_role: 'admin',
      title: 'Permintaan Booking Website Baru',
      message: `${newBooking.full_name} mengajukan booking ${newBooking.booking_code} untuk ${service.name}.`,
      category: 'booking',
      link_tab: 'bookings',
    });
    appendLog(db, {
      user_id: null,
      user_name: newBooking.full_name,
      action: 'BOOKING_CREATED',
      entity_type: 'booking',
      entity_id: newBooking.booking_code,
      details: `Permintaan booking baru untuk ${service.name} (${newBooking.guests_count} orang).`,
      ip_address: req.ip || '',
    });
    saveDb(db);

    res.status(201).json({
      booking: newBooking,
      message: 'Permintaan booking berhasil dikirim dan sedang menunggu konfirmasi tim kami bersama mitra lokal.',
    });
  });

  app.post('/api/public/contact', rateLimit('contact', 15, 60_000), (req, res) => {
    const validation = validateContactInput(req.body);
    if (!validation.valid) {
      res.status(400).json({ error: 'Validasi formulir gagal.', errors: validation.errors });
      return;
    }
    const db = getDb();
    const now = new Date().toISOString();
    const msg = {
      id: nextId(db.contact_messages),
      name: String(req.body.name).trim(),
      email: String(req.body.email).trim(),
      whatsapp: String(req.body.whatsapp).trim(),
      subject: String(req.body.subject).trim(),
      message: String(req.body.message).trim(),
      is_read: false,
      admin_reply_note: '',
      created_at: now,
      updated_at: now,
    };
    db.contact_messages.unshift(msg);
    saveDb(db);
    res.status(201).json({ message: msg });
  });

  app.post('/api/public/testimonials', rateLimit('testimonial', 15, 60_000), (req, res) => {
    const validation = validateTestimonialInput(req.body);
    if (!validation.valid) {
      res.status(400).json({ error: 'Validasi formulir ulasan gagal.', errors: validation.errors });
      return;
    }

    const db = getDb();
    const now = new Date().toISOString();
    const rating = Math.max(1, Math.min(5, Math.round(Number(req.body.rating))));
    const item = {
      id: nextId(db.testimonials),
      guest_name: String(req.body.guest_name).trim(),
      origin_country: String(req.body.origin_country).trim(),
      service_visited: String(req.body.service_visited || '').trim(),
      rating,
      quote: String(req.body.quote).trim(),
      consent_verified: true,
      is_published: true,
      visit_date: now.slice(0, 10),
      created_at: now,
      updated_at: now,
    };

    db.testimonials.unshift(item);
    appendLog(db, {
      user_id: null,
      user_name: item.guest_name,
      action: 'TESTIMONIAL_CREATED',
      entity_type: 'testimonial',
      entity_id: String(item.id),
      details: `Ulasan baru ${rating}★ dari ${item.guest_name} (${item.origin_country}).`,
      ip_address: req.ip || '',
    });
    saveDb(db);
    scheduleAutoTranslateAllLocales();

    res.status(201).json({ testimonial: item });
  });

  app.post('/api/public/ebook-orders', rateLimit('ebook_order', 20, 60_000), (req, res) => {
    const validation = validateEbookOrderInput(req.body);
    if (!validation.valid) {
      res.status(400).json({ error: 'Validasi formulir order e-book gagal.', errors: validation.errors });
      return;
    }

    const db = getDb();
    const ebookId = Number(req.body.ebook_id);
    const ebook = db.ebooks.find((e) => e.id === ebookId && !e.deleted_at && e.is_active);
    if (!ebook) {
      res.status(404).json({ error: 'E-book tidak ditemukan atau tidak aktif.' });
      return;
    }

    const currency = req.body.currency as EbookCurrency;
    const quantity = Math.max(1, Math.min(20, Math.floor(Number(req.body.quantity))));
    const calc = calculateEbookOrderTotal(
      currency,
      ebook.price_idr ?? 150000,
      ebook.price_usd ?? 10,
      quantity
    );
    const now = new Date().toISOString();
    const order = {
      id: nextId(db.ebook_orders),
      order_code: generateEbookOrderCode(),
      ebook_id: ebook.id,
      ebook_title: ebook.title,
      currency,
      unit_price: calc.unitPrice,
      quantity,
      total_amount: calc.totalAmount,
      buyer_name: String(req.body.buyer_name).trim(),
      buyer_email: String(req.body.buyer_email).trim(),
      buyer_whatsapp: String(req.body.buyer_whatsapp).trim(),
      notes: String(req.body.notes || '').trim(),
      status: 'pending' as EbookOrderStatus,
      created_at: now,
      updated_at: now,
    };

    db.ebook_orders.unshift(order);
    appendLog(db, {
      user_id: null,
      user_name: order.buyer_name,
      action: 'EBOOK_ORDER_CREATED',
      entity_type: 'ebook_order',
      entity_id: order.order_code,
      details: `Order e-book ${ebook.title} (${quantity}x · ${calc.formattedTotal}).`,
      ip_address: req.ip || '',
    });
    saveDb(db);

    res.status(201).json({
      order,
      message: 'Order e-book berhasil dibuat. Silakan lanjutkan konfirmasi ke WhatsApp Admin.',
    });
  });

  // ========================
  // AUTH API
  // ========================
  app.post('/api/auth/login', rateLimit('login', 10, 60_000), (req, res) => {
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');
    if (!email || !password) {
      res.status(400).json({ error: 'Email dan password wajib diisi.' });
      return;
    }
    const db = getDb();
    const user = db.users.find((u) => u.email.toLowerCase() === email);
    if (!user) {
      res.status(401).json({ error: 'Email atau password salah.' });
      return;
    }
    if (!user.password_hash || user.password_hash.trim() === '') {
      res.status(403).json({
        error: 'Password akun Anda telah dihapus atau direset oleh Super Admin. Silakan ajukan kode reset melalui portal Lupa Password.',
      });
      return;
    }
    if (!verifyPassword(password, user.password_hash)) {
      res.status(401).json({ error: 'Email atau password salah.' });
      return;
    }
    if (!user.is_active) {
      if (user.role_slug === 'agent') {
        const agentProf = db.agent_profiles.find((a) => a.user_id === user.id);
        const msg =
          agentProf?.verification_status === 'pending'
            ? 'Akun Agent Anda sedang menunggu verifikasi Super Admin.'
            : 'Akun Agent Anda sedang dinonaktifkan / ditolak.';
        res.status(403).json({ error: msg });
        return;
      }
      res.status(403).json({ error: 'Akun Anda sedang dinonaktifkan oleh administrator.' });
      return;
    }

    const token = crypto.randomBytes(32).toString('hex');
    sessions.set(token, { userId: user.id, expiresAt: Date.now() + 1000 * 60 * 60 * 12 });
    user.last_login_at = new Date().toISOString();
    appendLog(db, {
      user_id: user.id,
      user_name: user.name,
      user_role: user.role_slug,
      action: 'LOGIN',
      entity_type: 'auth',
      entity_id: String(user.id),
      details: `Login sebagai ${user.role_slug}.`,
      ip_address: req.ip || '',
    });
    saveDb(db);

    const role = db.roles.find((r) => r.id === user.role_id);
    const safeUser: User = {
      ...sanitizeUser(user),
      role_slug: role?.slug ?? user.role_slug,
      permissions: role?.slug === 'super_admin' ? user.permissions : (role?.permissions ?? user.permissions),
    };

    res.setHeader('Set-Cookie', `tp_session=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=43200`);
    res.json({ token, user: safeUser });
  });

  app.post('/api/auth/logout', (req, res) => {
    const token = getSessionToken(req);
    if (token) sessions.delete(token);
    res.setHeader('Set-Cookie', 'tp_session=; Path=/; HttpOnly; Max-Age=0');
    res.json({ ok: true });
  });

  app.get('/api/auth/me', requireAuth, (req: AuthedRequest, res) => {
    res.json({ user: req.authUser });
  });

  app.post('/api/auth/change-password', requireAuth, (req: AuthedRequest, res) => {
    const currentPassword = String(req.body.current_password || '');
    const newPassword = String(req.body.new_password || '');
    if (newPassword.length < 8) {
      res.status(400).json({ error: 'Password baru minimal 8 karakter.' });
      return;
    }
    const db = getDb();
    const user = db.users.find((u) => u.id === req.authUser!.id);
    if (!user || !verifyPassword(currentPassword, user.password_hash)) {
      res.status(400).json({ error: 'Password saat ini tidak sesuai.' });
      return;
    }
    user.password_hash = hashPassword(newPassword);
    user.password_updated_at = new Date().toISOString();
    user.updated_at = user.password_updated_at;
    appendLog(db, {
      user_id: user.id,
      user_name: user.name,
      action: 'PASSWORD_CHANGED',
      entity_type: 'user',
      entity_id: String(user.id),
      details: 'Mengubah kata sandi akun.',
      ip_address: req.ip || '',
    });
    saveDb(db);
    res.json({ ok: true });
  });

  app.post('/api/auth/forgot-password-request', rateLimit('forgot_password_req', 10, 60_000), (req, res) => {
    const validation = validatePasswordResetRequestInput({
      requester_name: req.body?.requester_name,
      email: req.body?.email,
      whatsapp: req.body?.whatsapp,
    });
    if (!validation.valid) {
      const firstErr = Object.values(validation.errors)[0] || 'Data permintaan lupa password belum valid.';
      res.status(400).json({ error: firstErr, errors: validation.errors });
      return;
    }

    const db = getDb();
    const normalizedEmail = String(req.body.email).trim().toLowerCase();
    const matchedUser = db.users.find((u) => u.email.toLowerCase() === normalizedEmail);
    const now = new Date().toISOString();
    const requestCode = `RST-${crypto.randomInt(100000, 999999)}`;
    const hint = req.body?.account_type_hint;
    const accountTypeHint =
      hint === 'admin' || hint === 'agent' || hint === 'guest' || hint === 'super_admin' ? hint : undefined;

    const record = {
      id: nextId(db.password_resets),
      request_code: requestCode,
      user_id: matchedUser?.id ?? null,
      user_name_matched: matchedUser?.name,
      user_role_slug: matchedUser?.role_slug ?? ('unknown' as const),
      requester_name: String(req.body.requester_name).trim(),
      email: normalizedEmail,
      whatsapp: String(req.body.whatsapp).trim(),
      account_type_hint: accountTypeHint,
      note: String(req.body?.note || '').trim(),
      status: 'pending' as const,
      created_at: now,
      updated_at: now,
    };

    db.password_resets.unshift(record);
    pushNotification(db, {
      recipient_user_id: null,
      recipient_role: 'super_admin',
      title: 'Permintaan Lupa Password Baru',
      message: `${record.requester_name} (${record.email}) meminta izin buat password baru ke WhatsApp ${record.whatsapp}.`,
      category: 'system',
      link_tab: 'users',
    });
    appendLog(db, {
      user_id: matchedUser?.id ?? null,
      user_name: record.requester_name,
      user_role: matchedUser?.role_slug,
      action: 'PASSWORD_RESET_REQUESTED',
      entity_type: 'password_reset',
      entity_id: requestCode,
      details: `Permintaan lupa password untuk ${record.email} (WhatsApp: ${record.whatsapp}).`,
      ip_address: req.ip || '',
    });
    saveDb(db);

    res.status(201).json({
      request_code: requestCode,
      admin_whatsapp: db.website_settings.whatsapp_number,
      message:
        'Permintaan reset password berhasil dikirim ke Super Admin. Super Admin akan memeriksa dan mengirimkan kode izin buat password baru ke nomor WhatsApp Anda.',
    });
  });

  app.post('/api/auth/reset-password-confirm', rateLimit('forgot_password_confirm', 15, 60_000), (req, res) => {
    const validation = validatePasswordResetConfirmInput({
      email: req.body?.email,
      reset_code: req.body?.reset_code,
      new_password: req.body?.new_password,
      confirm_password: req.body?.confirm_password,
    });
    if (!validation.valid) {
      const firstErr = Object.values(validation.errors)[0] || 'Data pembuatan password baru belum valid.';
      res.status(400).json({ error: firstErr, errors: validation.errors });
      return;
    }

    const db = getDb();
    const normalizedEmail = String(req.body.email).trim().toLowerCase();
    const normalizedCode = String(req.body.reset_code).trim().toUpperCase();
    const nowMs = Date.now();
    const now = new Date(nowMs).toISOString();

    const user = db.users.find((u) => u.email.toLowerCase() === normalizedEmail);
    const matchingReq = db.password_resets.find((r) => {
      if (r.email.toLowerCase() !== normalizedEmail) return false;
      if (r.status !== 'approved' || !r.reset_code) return false;
      if (r.expires_at && new Date(r.expires_at).getTime() < nowMs) return false;
      return r.reset_code.trim().toUpperCase() === normalizedCode;
    });

    if (!user || !matchingReq) {
      res.status(400).json({
        error: 'Kode izin reset tidak valid, belum disetujui Super Admin, atau sudah kedaluwarsa.',
      });
      return;
    }

    user.password_hash = hashPassword(String(req.body.new_password));
    user.password_updated_at = now;
    user.updated_at = now;

    matchingReq.status = 'completed';
    matchingReq.completed_at = now;
    matchingReq.updated_at = now;

    // Complete any older approved reset requests for the same email
    for (const item of db.password_resets) {
      if (item.id !== matchingReq.id && item.email.toLowerCase() === normalizedEmail && item.status === 'approved') {
        item.status = 'completed';
        item.completed_at = now;
        item.updated_at = now;
      }
    }

    destroyUserSessions(user.id);
    appendLog(db, {
      user_id: user.id,
      user_name: user.name,
      user_role: user.role_slug,
      action: 'PASSWORD_RESET_COMPLETED',
      entity_type: 'user',
      entity_id: String(user.id),
      details: `Membuat password baru menggunakan kode izin ${matchingReq.request_code} dari Super Admin.`,
      ip_address: req.ip || '',
    });
    saveDb(db);

    res.json({
      ok: true,
      role_slug: user.role_slug,
      message: 'Password baru berhasil dibuat! Silakan masuk menggunakan password baru Anda.',
    });
  });

  // ========================
  // MODULAR PORTAL & OPERATIONS ROUTES
  // ========================
  registerPortalRoutes(app);
  registerOperationsRoutes(app);

  // Upload image or PDF safely (validated mime & extension, max 10MB)
  app.post('/api/admin/upload', requireAuth, (req: AuthedRequest, res) => {
    const { filename, dataUrl } = req.body as { filename?: string; dataUrl?: string };
    if (!filename || !dataUrl || !dataUrl.startsWith('data:')) {
      res.status(400).json({ error: 'Format file upload tidak valid.' });
      return;
    }
    const match = dataUrl.match(/^data:(image\/(png|jpeg|jpg|webp)|application\/pdf);base64,(.+)$/i);
    if (!match) {
      res.status(400).json({ error: 'Hanya file PNG, JPG, WEBP, atau PDF yang diperbolehkan.' });
      return;
    }
    const mime = match[1].toLowerCase();
    const base64Data = match[3];
    const buf = Buffer.from(base64Data, 'base64');
    if (buf.length > 10 * 1024 * 1024) {
      res.status(400).json({ error: 'Ukuran file maksimal 10MB.' });
      return;
    }
    const ext = mime === 'application/pdf' ? 'pdf' : mime.split('/')[1].replace('jpeg', 'jpg');
    const safeName = `${Date.now()}-${slugify(path.parse(filename).name).slice(0, 40) || 'file'}.${ext}`;
    fs.writeFileSync(path.join(UPLOADS_DIR, safeName), buf);

    const db = getDb();
    appendLog(db, {
      user_id: req.authUser!.id,
      user_name: req.authUser!.name,
      action: 'FILE_UPLOADED',
      entity_type: 'upload',
      entity_id: safeName,
      details: `Mengunggah file ${safeName}.`,
      ip_address: req.ip || '',
    });
    saveDb(db);

    res.json({ url: `/uploads/${safeName}` });
  });

  // Bookings management
  app.get('/api/admin/bookings', requireAuth, requirePermission('manage_bookings'), (_req, res) => {
    const db = getDb();
    res.json({ bookings: db.bookings.filter((b) => !b.deleted_at) });
  });

  app.patch('/api/admin/bookings/:id/status', requireAuth, requirePermission('manage_bookings'), (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const status = req.body.status as BookingStatus;
    if (!BOOKING_STATUS_ORDER.includes(status)) {
      res.status(400).json({ error: 'Status booking tidak valid.' });
      return;
    }
    const db = getDb();
    const booking = db.bookings.find((b) => b.id === id && !b.deleted_at);
    if (!booking) {
      res.status(404).json({ error: 'Booking tidak ditemukan.' });
      return;
    }
    const prev = booking.status;
    booking.status = status;
    booking.updated_at = new Date().toISOString();

    const targetGuestUserId =
      booking.guest_user_id ??
      db.users.find((u) => u.role_slug === 'guest' && u.email.toLowerCase() === booking.email.toLowerCase())?.id ??
      null;
    if (prev !== status && targetGuestUserId) {
      pushNotification(db, {
        recipient_user_id: targetGuestUserId,
        recipient_role: 'guest',
        title: `Pembaruan Booking ${booking.booking_code}`,
        message: `Status pesanan ${booking.service_name} Anda diperbarui menjadi: ${status}.`,
        category: 'booking',
        link_tab: 'bookings',
      });
    }

    appendLog(db, {
      user_id: req.authUser!.id,
      user_name: req.authUser!.name,
      action: 'BOOKING_STATUS_UPDATED',
      entity_type: 'booking',
      entity_id: booking.booking_code,
      details: `Status diubah dari ${prev} ke ${status}.`,
      ip_address: req.ip || '',
    });
    saveDb(db);
    res.json({ booking });
  });

  app.post('/api/admin/bookings/:id/notes', requireAuth, requirePermission('manage_bookings'), (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const noteText = String(req.body.note || '').trim();
    if (!noteText) {
      res.status(400).json({ error: 'Catatan tidak boleh kosong.' });
      return;
    }
    const db = getDb();
    const booking = db.bookings.find((b) => b.id === id && !b.deleted_at);
    if (!booking) {
      res.status(404).json({ error: 'Booking tidak ditemukan.' });
      return;
    }
    booking.notes = booking.notes || [];
    const newNote = {
      id: nextId(booking.notes),
      booking_id: booking.id,
      author_name: req.authUser!.name,
      note: noteText,
      created_at: new Date().toISOString(),
    };
    booking.notes.push(newNote);
    booking.updated_at = new Date().toISOString();
    saveDb(db);
    res.status(201).json({ note: newNote, booking });
  });

  app.delete('/api/admin/bookings/:id', requireAuth, requirePermission('manage_bookings'), (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const booking = db.bookings.find((b) => b.id === id && !b.deleted_at);
    if (!booking) {
      res.status(404).json({ error: 'Booking tidak ditemukan.' });
      return;
    }
    booking.deleted_at = new Date().toISOString();
    appendLog(db, {
      user_id: req.authUser!.id,
      user_name: req.authUser!.name,
      action: 'BOOKING_DELETED',
      entity_type: 'booking',
      entity_id: booking.booking_code,
      details: `Menghapus booking ${booking.full_name}.`,
      ip_address: req.ip || '',
    });
    saveDb(db);
    res.json({ ok: true });
  });

  app.get('/api/admin/bookings/export/csv', requireAuth, requirePermission('export_data'), (_req, res) => {
    const db = getDb();
    const rows = db.bookings.filter((b) => !b.deleted_at);
    const headers = [
      'Kode Booking',
      'Nama Lengkap',
      'Email',
      'WhatsApp',
      'Negara',
      'Layanan',
      'Tanggal Kedatangan',
      'Tanggal Selesai',
      'Jumlah Orang',
      'Jumlah Kamar',
      'Status',
      'Permintaan Khusus',
      'Tanggal Pesan',
    ];
    const lines = [
      headers.map(escapeCsvCell).join(','),
      ...rows.map((b) =>
        [
          b.booking_code,
          b.full_name,
          b.email,
          b.whatsapp,
          b.country,
          b.service_name,
          b.arrival_date,
          b.departure_date,
          b.guests_count,
          b.rooms_count,
          b.status,
          b.special_request,
          b.created_at,
        ]
          .map(escapeCsvCell)
          .join(',')
      ),
    ];
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="travelerspapua-bookings.csv"');
    res.send('\uFEFF' + lines.join('\r\n'));
  });

  // Services & Categories CRUD
  app.get('/api/admin/services', requireAuth, requirePermission('manage_services'), (_req, res) => {
    const db = getDb();
    res.json({
      services: db.services.filter((s) => !s.deleted_at),
      categories: db.service_categories,
    });
  });

  app.post('/api/admin/services', requireAuth, requirePermission('manage_services'), (req: AuthedRequest, res) => {
    const db = getDb();
    const { name, category_id, short_description, full_description, price_idr, price_label, location } = req.body;
    if (!name || !category_id || !short_description || !location) {
      res.status(400).json({ error: 'Nama layanan, kategori, deskripsi singkat, dan lokasi wajib diisi.' });
      return;
    }
    const category = db.service_categories.find((c) => c.id === Number(category_id));
    if (!category) {
      res.status(400).json({ error: 'Kategori layanan tidak valid.' });
      return;
    }
    const now = new Date().toISOString();
    const baseSlug = slugify(String(name));
    const uniqueSlug = db.services.some((s) => s.slug === baseSlug) ? `${baseSlug}-${Date.now()}` : baseSlug;
    const defaultImg = '/src/assets/images/dampier_homestay_1796791820739.jpg';
    const galleryImages = normalizeServicePhotos(
      Array.isArray(req.body.gallery_images) ? req.body.gallery_images : [],
      String(req.body.featured_image || '').trim() || defaultImg
    );
    const featuredImage = galleryImages[0] || defaultImg;
    const item = {
      id: nextId(db.services),
      category_id: category.id,
      category_name: category.name,
      category_slug: category.slug,
      name: String(name).trim(),
      slug: uniqueSlug,
      short_description: String(short_description).trim(),
      full_description: String(full_description || short_description).trim(),
      price_idr: price_idr !== null && price_idr !== undefined && price_idr !== '' ? Number(price_idr) : null,
      price_label: String(price_label || 'Hubungi kami untuk tarif').trim(),
      location: String(location).trim(),
      duration_label: String(req.body.duration_label || '').trim(),
      meeting_point: String(req.body.meeting_point || '').trim(),
      itinerary: normalizeItinerary(req.body.itinerary),
      exclusions: normalizeItinerary(req.body.exclusions),
      requirements: normalizeItinerary(req.body.requirements),
      facilities: normalizeItinerary(req.body.facilities),
      additional_info: String(req.body.additional_info || '').trim(),
      cancellation_policy: String(req.body.cancellation_policy || '').trim(),
      contact_whatsapp: String(req.body.contact_whatsapp || db.website_settings.whatsapp_link).trim(),
      featured_image: featuredImage,
      gallery_images: galleryImages.length > 0 ? galleryImages : [featuredImage],
      is_published: req.body.is_published !== false,
      is_featured: Boolean(req.body.is_featured),
      sort_order: Number(req.body.sort_order || db.services.length + 1),
      created_at: now,
      updated_at: now,
      deleted_at: null,
    };
    db.services.push(item);
    appendLog(db, {
      user_id: req.authUser!.id,
      user_name: req.authUser!.name,
      action: 'SERVICE_CREATED',
      entity_type: 'service',
      entity_id: String(item.id),
      details: `Menambahkan layanan ${item.name}.`,
      ip_address: req.ip || '',
    });
    saveDb(db);
    scheduleAutoTranslateAllLocales();
    res.status(201).json({ service: item });
  });

  app.put('/api/admin/services/:id', requireAuth, requirePermission('manage_services'), (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const idx = db.services.findIndex((s) => s.id === id && !s.deleted_at);
    if (idx === -1) {
      res.status(404).json({ error: 'Layanan tidak ditemukan.' });
      return;
    }
    const existing = db.services[idx];
    const catId = Number(req.body.category_id ?? existing.category_id);
    const category = db.service_categories.find((c) => c.id === catId);
    const incomingGallery = Array.isArray(req.body.gallery_images)
      ? req.body.gallery_images
      : existing.gallery_images;
    const incomingFeatured =
      req.body.featured_image !== undefined ? String(req.body.featured_image || '').trim() : existing.featured_image;
    const galleryImages = normalizeServicePhotos(incomingGallery, incomingFeatured);
    const featuredImage = galleryImages[0] || incomingFeatured || existing.featured_image;
    const itinerary =
      req.body.itinerary !== undefined ? normalizeItinerary(req.body.itinerary) : existing.itinerary || [];
    const facilities =
      req.body.facilities !== undefined ? normalizeItinerary(req.body.facilities) : existing.facilities || [];
    const exclusions =
      req.body.exclusions !== undefined ? normalizeItinerary(req.body.exclusions) : existing.exclusions || [];
    const requirements =
      req.body.requirements !== undefined ? normalizeItinerary(req.body.requirements) : existing.requirements || [];

    const nextDuration =
      req.body.duration_label !== undefined ? String(req.body.duration_label || '').trim() : existing.duration_label || '';
    const nextMeetingPoint =
      req.body.meeting_point !== undefined ? String(req.body.meeting_point || '').trim() : existing.meeting_point || '';
    const nextAdditionalInfo =
      req.body.additional_info !== undefined ? String(req.body.additional_info || '').trim() : existing.additional_info || '';
    const nextCancellationPolicy =
      req.body.cancellation_policy !== undefined
        ? String(req.body.cancellation_policy || '').trim()
        : existing.cancellation_policy || '';
    const nextWhatsapp =
      req.body.contact_whatsapp !== undefined
        ? String(req.body.contact_whatsapp || '').trim()
        : existing.contact_whatsapp || '';

    const updatedBase = {
      ...existing,
      ...req.body,
      id: existing.id,
      category_id: catId,
      category_name: category?.name ?? existing.category_name,
      category_slug: category?.slug ?? existing.category_slug,
      duration_label: nextDuration,
      meeting_point: nextMeetingPoint,
      additional_info: nextAdditionalInfo,
      cancellation_policy: nextCancellationPolicy,
      contact_whatsapp: nextWhatsapp,
      featured_image: featuredImage,
      gallery_images: galleryImages.length > 0 ? galleryImages : [featuredImage],
      itinerary,
      facilities,
      exclusions,
      requirements,
      updated_at: new Date().toISOString(),
    };

    const strChanged = (a?: string, b?: string) => (a || '').trim() !== (b || '').trim();
    const arrChanged = (a?: string[], b?: string[]) =>
      JSON.stringify(a || []) !== JSON.stringify(b || []);

    const preservedTranslations = existing.translations ? { ...existing.translations } : undefined;
    if (preservedTranslations) {
      for (const locKey of Object.keys(preservedTranslations) as Array<keyof typeof preservedTranslations>) {
        const entry = { ...(preservedTranslations[locKey] || {}) };
        if (strChanged(existing.name, updatedBase.name)) delete entry.name;
        if (strChanged(existing.category_name, updatedBase.category_name)) delete entry.category_name;
        if (strChanged(existing.location, updatedBase.location)) delete entry.location;
        if (strChanged(existing.short_description, updatedBase.short_description)) delete entry.short_description;
        if (strChanged(existing.full_description, updatedBase.full_description)) delete entry.full_description;
        if (strChanged(existing.price_label, updatedBase.price_label)) delete entry.price_label;
        if (strChanged(existing.duration_label, updatedBase.duration_label)) delete entry.duration_label;
        if (strChanged(existing.meeting_point, updatedBase.meeting_point)) delete entry.meeting_point;
        if (strChanged(existing.additional_info, updatedBase.additional_info)) delete entry.additional_info;
        if (strChanged(existing.cancellation_policy, updatedBase.cancellation_policy)) delete entry.cancellation_policy;
        if (arrChanged(existing.itinerary, updatedBase.itinerary)) delete entry.itinerary;
        if (arrChanged(existing.facilities, updatedBase.facilities)) delete entry.facilities;
        if (arrChanged(existing.exclusions, updatedBase.exclusions)) delete entry.exclusions;
        if (arrChanged(existing.requirements, updatedBase.requirements)) delete entry.requirements;
        preservedTranslations[locKey] = entry;
      }
    }

    const updated = {
      ...updatedBase,
      translations: preservedTranslations,
    };
    db.services[idx] = updated;
    appendLog(db, {
      user_id: req.authUser!.id,
      user_name: req.authUser!.name,
      action: 'SERVICE_UPDATED',
      entity_type: 'service',
      entity_id: String(id),
      details: `Memperbarui layanan ${updated.name}.`,
      ip_address: req.ip || '',
    });
    saveDb(db);
    scheduleAutoTranslateAllLocales();
    res.json({ service: updated });
  });

  app.delete('/api/admin/services/:id', requireAuth, requirePermission('manage_services'), (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const item = db.services.find((s) => s.id === id && !s.deleted_at);
    if (!item) {
      res.status(404).json({ error: 'Layanan tidak ditemukan.' });
      return;
    }
    item.deleted_at = new Date().toISOString();
    saveDb(db);
    res.json({ ok: true });
  });

  app.post('/api/admin/categories', requireAuth, requirePermission('manage_services'), (req, res) => {
    const db = getDb();
    const name = String(req.body.name || '').trim();
    if (!name) {
      res.status(400).json({ error: 'Nama kategori wajib diisi.' });
      return;
    }
    const now = new Date().toISOString();
    const cat = {
      id: nextId(db.service_categories),
      name,
      slug: slugify(name),
      description: String(req.body.description || '').trim(),
      sort_order: Number(req.body.sort_order || db.service_categories.length + 1),
      is_active: req.body.is_active !== false,
      created_at: now,
      updated_at: now,
    };
    db.service_categories.push(cat);
    saveDb(db);
    scheduleAutoTranslateAllLocales();
    res.status(201).json({ category: cat });
  });

  // Ebooks CRUD
  app.get('/api/admin/ebooks', requireAuth, requirePermission('manage_ebooks'), (_req, res) => {
    const db = getDb();
    res.json({ ebooks: db.ebooks.filter((e) => !e.deleted_at).sort((a, b) => a.sort_order - b.sort_order) });
  });

  app.post('/api/admin/ebooks', requireAuth, requirePermission('manage_ebooks'), (req, res) => {
    const db = getDb();
    const {
      title,
      subtitle,
      description,
      cover_image,
      pdf_url,
      price_idr,
      price_usd,
      cta_label,
      external_link,
      sort_order,
      is_active,
    } = req.body;
    if (!title || !description) {
      res.status(400).json({ error: 'Judul dan deskripsi ebook wajib diisi.' });
      return;
    }
    const now = new Date().toISOString();
    const id = nextId(db.ebooks);
    const ebook = {
      id,
      title: String(title).trim(),
      subtitle: String(subtitle || '').trim(),
      description: String(description).trim(),
      cover_image: String(cover_image || '/src/assets/images/ebook_raja_ampat_cover_1796791821949.jpg'),
      pdf_url: String(pdf_url || `/api/public/ebooks/${id}/download`),
      price_idr: Number(price_idr ?? 150000),
      price_usd: Number(price_usd ?? 10),
      cta_label: String(cta_label || 'Order via WhatsApp Admin'),
      external_link: String(external_link || ''),
      sort_order: Number(sort_order || db.ebooks.length + 1),
      is_active: is_active !== false,
      created_at: now,
      updated_at: now,
      deleted_at: null,
    };
    db.ebooks.push(ebook);
    saveDb(db);
    scheduleAutoTranslateAllLocales();
    res.status(201).json({ ebook });
  });

  app.put('/api/admin/ebooks/:id', requireAuth, requirePermission('manage_ebooks'), (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const idx = db.ebooks.findIndex((e) => e.id === id && !e.deleted_at);
    if (idx === -1) {
      res.status(404).json({ error: 'E-book tidak ditemukan.' });
      return;
    }
    db.ebooks[idx] = clearEntityTranslations({
      ...db.ebooks[idx],
      ...req.body,
      id,
      price_idr: req.body.price_idr !== undefined ? Number(req.body.price_idr) : db.ebooks[idx].price_idr,
      price_usd: req.body.price_usd !== undefined ? Number(req.body.price_usd) : db.ebooks[idx].price_usd,
      updated_at: new Date().toISOString(),
    });
    saveDb(db);
    scheduleAutoTranslateAllLocales();
    res.json({ ebook: db.ebooks[idx] });
  });

  app.delete('/api/admin/ebooks/:id', requireAuth, requirePermission('manage_ebooks'), (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const ebook = db.ebooks.find((e) => e.id === id && !e.deleted_at);
    if (!ebook) {
      res.status(404).json({ error: 'E-book tidak ditemukan.' });
      return;
    }
    ebook.deleted_at = new Date().toISOString();
    saveDb(db);
    res.json({ ok: true });
  });

  app.get('/api/admin/ebook-orders', requireAuth, requirePermission('manage_ebooks'), (_req, res) => {
    const db = getDb();
    res.json({ orders: db.ebook_orders });
  });

  app.patch('/api/admin/ebook-orders/:id', requireAuth, requirePermission('manage_ebooks'), (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const order = db.ebook_orders.find((o) => o.id === id);
    if (!order) {
      res.status(404).json({ error: 'Order e-book tidak ditemukan.' });
      return;
    }
    const allowed: EbookOrderStatus[] = ['pending', 'paid', 'delivered', 'cancelled'];
    if (req.body.status && allowed.includes(req.body.status)) {
      order.status = req.body.status;
    }
    order.updated_at = new Date().toISOString();
    appendLog(db, {
      user_id: req.authUser!.id,
      user_name: req.authUser!.name,
      action: 'EBOOK_ORDER_UPDATED',
      entity_type: 'ebook_order',
      entity_id: order.order_code,
      details: `Memperbarui status order e-book menjadi ${order.status}.`,
      ip_address: req.ip || '',
    });
    saveDb(db);
    res.json({ order });
  });

  // Travel Guides CRUD
  app.get('/api/admin/guides', requireAuth, requirePermission('manage_guides'), (_req, res) => {
    const db = getDb();
    res.json({ guides: db.travel_guides.sort((a, b) => a.sort_order - b.sort_order) });
  });

  app.put('/api/admin/guides/:id', requireAuth, requirePermission('manage_guides'), (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const idx = db.travel_guides.findIndex((g) => g.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Panduan tidak ditemukan.' });
      return;
    }
    db.travel_guides[idx] = clearEntityTranslations({
      ...db.travel_guides[idx],
      ...req.body,
      id,
      updated_at: new Date().toISOString(),
    });
    appendLog(db, {
      user_id: req.authUser!.id,
      user_name: req.authUser!.name,
      action: 'GUIDE_UPDATED',
      entity_type: 'travel_guide',
      entity_id: String(id),
      details: `Memperbarui poin panduan: ${db.travel_guides[idx].title}.`,
      ip_address: req.ip || '',
    });
    saveDb(db);
    scheduleAutoTranslateAllLocales();
    res.json({ guide: db.travel_guides[idx] });
  });

  app.post('/api/admin/guides', requireAuth, requirePermission('manage_guides'), (req, res) => {
    const db = getDb();
    const { title, summary, content, details } = req.body;
    if (!title || !content) {
      res.status(400).json({ error: 'Judul dan isi panduan wajib diisi.' });
      return;
    }
    const id = nextId(db.travel_guides);
    const step = {
      id,
      step_number: db.travel_guides.length + 1,
      title: String(title).trim(),
      summary: String(summary || '').trim(),
      content: String(content).trim(),
      details: Array.isArray(details) ? details : [],
      is_active: true,
      sort_order: db.travel_guides.length + 1,
      updated_at: new Date().toISOString(),
    };
    db.travel_guides.push(step);
    saveDb(db);
    scheduleAutoTranslateAllLocales();
    res.status(201).json({ guide: step });
  });

  // Articles & Categories CRUD
  app.get('/api/admin/articles', requireAuth, requirePermission('manage_articles'), (_req, res) => {
    const db = getDb();
    res.json({
      articles: db.articles.filter((a) => !a.deleted_at),
      categories: db.article_categories,
    });
  });

  app.post('/api/admin/articles', requireAuth, requirePermission('manage_articles'), (req: AuthedRequest, res) => {
    const db = getDb();
    const { title, category_id, excerpt, content, featured_image, status, tags, seo_title, meta_description, published_at } = req.body;
    if (!title || !content) {
      res.status(400).json({ error: 'Judul dan isi artikel wajib diisi.' });
      return;
    }
    const cat = db.article_categories.find((c) => c.id === Number(category_id)) || db.article_categories[0];
    const now = new Date().toISOString();
    const baseSlug = slugify(String(title));
    const slug = db.articles.some((a) => a.slug === baseSlug) ? `${baseSlug}-${Date.now()}` : baseSlug;
    const article = {
      id: nextId(db.articles),
      category_id: cat.id,
      category_name: cat.name,
      title: String(title).trim(),
      slug,
      excerpt: String(excerpt || '').trim(),
      content: String(content),
      featured_image: String(featured_image || '/src/assets/images/hero_raja_ampat_1796791820892.jpg'),
      author_name: req.authUser!.name,
      tags: Array.isArray(tags) ? tags : [],
      status: (status || 'draft') as 'draft' | 'published' | 'scheduled',
      published_at: published_at || now,
      seo_title: String(seo_title || title).trim(),
      meta_description: String(meta_description || excerpt || '').trim(),
      created_at: now,
      updated_at: now,
      deleted_at: null,
    };
    db.articles.unshift(article);
    saveDb(db);
    scheduleAutoTranslateAllLocales();
    res.status(201).json({ article });
  });

  app.put('/api/admin/articles/:id', requireAuth, requirePermission('manage_articles'), (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const idx = db.articles.findIndex((a) => a.id === id && !a.deleted_at);
    if (idx === -1) {
      res.status(404).json({ error: 'Artikel tidak ditemukan.' });
      return;
    }
    const catId = Number(req.body.category_id ?? db.articles[idx].category_id);
    const cat = db.article_categories.find((c) => c.id === catId);
    db.articles[idx] = clearEntityTranslations({
      ...db.articles[idx],
      ...req.body,
      id,
      category_id: catId,
      category_name: cat?.name ?? db.articles[idx].category_name,
      updated_at: new Date().toISOString(),
    });
    saveDb(db);
    scheduleAutoTranslateAllLocales();
    res.json({ article: db.articles[idx] });
  });

  app.delete('/api/admin/articles/:id', requireAuth, requirePermission('manage_articles'), (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const item = db.articles.find((a) => a.id === id && !a.deleted_at);
    if (!item) {
      res.status(404).json({ error: 'Artikel tidak ditemukan.' });
      return;
    }
    item.deleted_at = new Date().toISOString();
    saveDb(db);
    res.json({ ok: true });
  });

  // Team CRUD
  app.get('/api/admin/team', requireAuth, requirePermission('manage_team'), (_req, res) => {
    const db = getDb();
    res.json({ team: db.team_members.sort((a, b) => a.sort_order - b.sort_order) });
  });

  app.post('/api/admin/team', requireAuth, requirePermission('manage_team'), (req, res) => {
    const db = getDb();
    const { name, role_title, bio, photo, instagram, facebook, linkedin, whatsapp, sort_order, is_active } = req.body;
    if (!name || !role_title) {
      res.status(400).json({ error: 'Nama dan jabatan anggota tim wajib diisi.' });
      return;
    }
    const now = new Date().toISOString();
    const member = {
      id: nextId(db.team_members),
      name: String(name).trim(),
      role_title: String(role_title).trim(),
      bio: String(bio || '').trim(),
      photo: String(photo || '/src/assets/images/team_papua_field_1796791822819.jpg'),
      instagram: String(instagram || ''),
      facebook: String(facebook || ''),
      linkedin: String(linkedin || ''),
      whatsapp: String(whatsapp || ''),
      sort_order: Number(sort_order || db.team_members.length + 1),
      is_active: is_active !== false,
      created_at: now,
      updated_at: now,
    };
    db.team_members.push(member);
    saveDb(db);
    scheduleAutoTranslateAllLocales();
    res.status(201).json({ member });
  });

  app.put('/api/admin/team/:id', requireAuth, requirePermission('manage_team'), (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const idx = db.team_members.findIndex((m) => m.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Anggota tim tidak ditemukan.' });
      return;
    }
    db.team_members[idx] = clearEntityTranslations({
      ...db.team_members[idx],
      ...req.body,
      id,
      updated_at: new Date().toISOString(),
    });
    saveDb(db);
    scheduleAutoTranslateAllLocales();
    res.json({ member: db.team_members[idx] });
  });

  app.delete('/api/admin/team/:id', requireAuth, requirePermission('manage_team'), (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    db.team_members = db.team_members.filter((m) => m.id !== id);
    saveDb(db);
    res.json({ ok: true });
  });

  // Galleries & Testimonials
  app.get('/api/admin/galleries', requireAuth, requirePermission('manage_galleries'), (_req, res) => {
    res.json({ galleries: getDb().galleries });
  });

  app.post('/api/admin/galleries', requireAuth, requirePermission('manage_galleries'), (req, res) => {
    const db = getDb();
    const now = new Date().toISOString();
    const item = {
      id: nextId(db.galleries),
      title: String(req.body.title || 'Dokumentasi Raja Ampat').trim(),
      location: String(req.body.location || 'Raja Ampat').trim(),
      caption: String(req.body.caption || '').trim(),
      image_url: String(req.body.image_url || '/src/assets/images/hero_raja_ampat_1796791820892.jpg'),
      sort_order: Number(req.body.sort_order || db.galleries.length + 1),
      is_active: true,
      created_at: now,
      updated_at: now,
    };
    db.galleries.push(item);
    saveDb(db);
    scheduleAutoTranslateAllLocales();
    res.status(201).json({ gallery: item });
  });

  app.delete('/api/admin/galleries/:id', requireAuth, requirePermission('manage_galleries'), (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    db.galleries = db.galleries.filter((g) => g.id !== id);
    saveDb(db);
    res.json({ ok: true });
  });

  app.get('/api/admin/testimonials', requireAuth, requirePermission('manage_testimonials'), (_req, res) => {
    res.json({ testimonials: getDb().testimonials });
  });

  app.post('/api/admin/testimonials', requireAuth, requirePermission('manage_testimonials'), (req, res) => {
    const db = getDb();
    if (!req.body.consent_verified) {
      res.status(400).json({ error: 'Testimoni hanya dapat disimpan jika telah mendapat persetujuan pelanggan.' });
      return;
    }
    const now = new Date().toISOString();
    const rawRating = Number(req.body.rating ?? 5);
    const rating = Number.isFinite(rawRating) ? Math.max(1, Math.min(5, Math.round(rawRating))) : 5;
    const item = {
      id: nextId(db.testimonials),
      guest_name: String(req.body.guest_name || '').trim(),
      origin_country: String(req.body.origin_country || '').trim(),
      service_visited: String(req.body.service_visited || '').trim(),
      rating,
      quote: String(req.body.quote || '').trim(),
      consent_verified: true,
      is_published: req.body.is_published !== false,
      visit_date: String(req.body.visit_date || now.slice(0, 10)),
      created_at: now,
      updated_at: now,
    };
    db.testimonials.unshift(item);
    saveDb(db);
    scheduleAutoTranslateAllLocales();
    res.status(201).json({ testimonial: item });
  });

  app.put('/api/admin/testimonials/:id', requireAuth, requirePermission('manage_testimonials'), (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const idx = db.testimonials.findIndex((t) => t.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Ulasan tidak ditemukan.' });
      return;
    }
    const existing = db.testimonials[idx];
    const rawRating = req.body.rating !== undefined ? Number(req.body.rating) : existing.rating ?? 5;
    const rating = Number.isFinite(rawRating) ? Math.max(1, Math.min(5, Math.round(rawRating))) : 5;
    db.testimonials[idx] = clearEntityTranslations({
      ...existing,
      ...req.body,
      id: existing.id,
      rating,
      updated_at: new Date().toISOString(),
    });
    saveDb(db);
    scheduleAutoTranslateAllLocales();
    res.json({ testimonial: db.testimonials[idx] });
  });

  app.delete('/api/admin/testimonials/:id', requireAuth, requirePermission('manage_testimonials'), (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    db.testimonials = db.testimonials.filter((t) => t.id !== id);
    saveDb(db);
    res.json({ ok: true });
  });

  // Contact Messages
  app.get('/api/admin/messages', requireAuth, requirePermission('manage_messages'), (_req, res) => {
    res.json({ messages: getDb().contact_messages });
  });

  app.patch('/api/admin/messages/:id', requireAuth, requirePermission('manage_messages'), (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const msg = db.contact_messages.find((m) => m.id === id);
    if (!msg) {
      res.status(404).json({ error: 'Pesan tidak ditemukan.' });
      return;
    }
    if (typeof req.body.is_read === 'boolean') {
      msg.is_read = req.body.is_read;
    }
    if (typeof req.body.admin_reply_note === 'string') {
      const nextReply = req.body.admin_reply_note.trim();
      msg.admin_reply_note = nextReply;
      if (nextReply) {
        msg.replied_by = req.authUser?.name || 'Super Admin';
        msg.replied_at = new Date().toISOString();
        if (typeof req.body.is_read !== 'boolean') {
          msg.is_read = true;
        }
        appendLog(db, {
          user_id: req.authUser!.id,
          user_name: req.authUser!.name,
          user_role: req.authUser!.role_slug,
          action: 'MESSAGE_REPLIED',
          entity_type: 'contact_message',
          entity_id: String(id),
          details: `Membalas pesan kontak dari ${msg.name} (${msg.subject}).`,
          ip_address: req.ip || '',
        });
      }
    }
    msg.updated_at = new Date().toISOString();
    saveDb(db);
    res.json({ message: msg });
  });

  app.put('/api/admin/messages/:id', requireAuth, requireSuperAdmin, (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const idx = db.contact_messages.findIndex((m) => m.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Pesan tidak ditemukan.' });
      return;
    }
    const check = validateContactMessageEdit(req.body);
    if (!check.valid) {
      res.status(400).json({ error: Object.values(check.errors)[0], errors: check.errors });
      return;
    }
    const existing = db.contact_messages[idx];
    const nextReply =
      typeof req.body.admin_reply_note === 'string'
        ? req.body.admin_reply_note.trim()
        : existing.admin_reply_note;
    const replyChanged = nextReply !== (existing.admin_reply_note || '');
    const updated = {
      ...existing,
      name: String(req.body.name).trim(),
      email: String(req.body.email).trim(),
      whatsapp: String(req.body.whatsapp).trim(),
      subject: String(req.body.subject).trim(),
      message: String(req.body.message).trim(),
      is_read: typeof req.body.is_read === 'boolean' ? req.body.is_read : existing.is_read,
      admin_reply_note: nextReply,
      replied_by: nextReply && replyChanged ? req.authUser?.name || existing.replied_by : existing.replied_by,
      replied_at: nextReply && replyChanged ? new Date().toISOString() : existing.replied_at,
      updated_at: new Date().toISOString(),
    };
    db.contact_messages[idx] = updated;
    appendLog(db, {
      user_id: req.authUser!.id,
      user_name: req.authUser!.name,
      user_role: req.authUser!.role_slug,
      action: 'MESSAGE_UPDATED',
      entity_type: 'contact_message',
      entity_id: String(id),
      details: `Memperbarui pesan kontak dari ${updated.name} (${updated.subject}).`,
      ip_address: req.ip || '',
    });
    saveDb(db);
    res.json({ message: updated });
  });

  app.delete('/api/admin/messages/:id', requireAuth, requireSuperAdmin, (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const idx = db.contact_messages.findIndex((m) => m.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Pesan tidak ditemukan.' });
      return;
    }
    const [removed] = db.contact_messages.splice(idx, 1);
    appendLog(db, {
      user_id: req.authUser!.id,
      user_name: req.authUser!.name,
      user_role: req.authUser!.role_slug,
      action: 'MESSAGE_DELETED',
      entity_type: 'contact_message',
      entity_id: String(id),
      details: `Menghapus pesan kontak dari ${removed.name} (${removed.subject}).`,
      ip_address: req.ip || '',
    });
    saveDb(db);
    res.json({ ok: true });
  });

  // Website Settings, SEO, Translations, Users & Roles (Super Admin)
  app.put('/api/admin/settings', requireAuth, requirePermission('manage_settings'), (req: AuthedRequest, res) => {
    const db = getDb();
    db.website_settings = clearEntityTranslations({
      ...db.website_settings,
      ...req.body,
      updated_at: new Date().toISOString(),
    });
    appendLog(db, {
      user_id: req.authUser!.id,
      user_name: req.authUser!.name,
      action: 'SETTINGS_UPDATED',
      entity_type: 'website_settings',
      entity_id: 'global',
      details: 'Memperbarui pengaturan website, identitas, kontak, atau SEO.',
      ip_address: req.ip || '',
    });
    saveDb(db);
    scheduleAutoTranslateAllLocales();
    res.json({ settings: db.website_settings });
  });

  app.put('/api/admin/translations', requireAuth, requirePermission('manage_languages'), (req: AuthedRequest, res) => {
    const { locale, entries } = req.body as { locale: string; entries: Record<string, string> };
    const db = getDb();
    db.translations[locale as keyof typeof db.translations] = {
      ...(db.translations[locale as keyof typeof db.translations] || {}),
      ...entries,
    };
    saveDb(db);
    res.json({ translations: db.translations });
  });

  app.post('/api/admin/auto-translate-all', requireAuth, requirePermission('manage_languages'), async (req: AuthedRequest, res) => {
    try {
      const forceReset = Boolean(req.body?.forceReset);
      const updated = await translateAllTargetLocales(forceReset);
      const db = getDb();
      appendLog(db, {
        user_id: req.authUser!.id,
        user_name: req.authUser!.name,
        action: 'AUTO_TRANSLATE_SYNC',
        entity_type: 'translations',
        entity_id: 'all',
        details: forceReset
          ? 'Sinkronisasi ulang seluruh terjemahan otomatis 6 bahasa dari konten Bahasa Indonesia.'
          : 'Menyelaraskan terjemahan otomatis 6 bahasa untuk konten terbaru.',
        ip_address: req.ip || '',
      });
      saveDb(db);
      res.json({ ok: true, updated });
    } catch {
      res.status(500).json({ error: 'Gagal menyinkronkan terjemahan otomatis.' });
    }
  });

  app.get('/api/admin/users', requireAuth, requireSuperAdmin, (_req, res) => {
    const db = getDb();
    const safeUsers = db.users.map(sanitizeUser);
    res.json({
      users: safeUsers,
      roles: db.roles,
      password_resets: db.password_resets,
      summary: summarizeRegisteredUsers(safeUsers),
    });
  });

  app.get('/api/admin/users/export/csv', requireAuth, requireSuperAdmin, (_req, res) => {
    const db = getDb();
    const safeUsers = db.users.map(sanitizeUser);
    const headers = [
      'ID User',
      'Nama Lengkap',
      'Email',
      'No. HP / WhatsApp',
      'Role',
      'Status Akun',
      'Status Password',
      'Login Terakhir',
      'Tanggal Terdaftar',
    ];
    const lines = [
      headers.map(escapeCsvCell).join(','),
      ...safeUsers.map((u) =>
        [
          u.id,
          u.name,
          u.email,
          u.phone || '-',
          u.role_slug === 'super_admin'
            ? 'Super Admin'
            : u.role_slug === 'admin'
              ? 'Admin Operasional'
              : u.role_slug === 'agent'
                ? 'Agent Travel'
                : 'Guest / Tamu',
          u.is_active ? 'Aktif' : 'Nonaktif',
          u.has_password ? 'Terpasang' : 'Dihapus / Terkunci',
          u.last_login_at ? new Date(u.last_login_at).toLocaleString('id-ID') : 'Belum pernah login',
          new Date(u.created_at).toLocaleString('id-ID'),
        ]
          .map(escapeCsvCell)
          .join(',')
      ),
    ];
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="travelerspapua-users-report.csv"');
    res.send('\uFEFF' + lines.join('\r\n'));
  });

  app.post('/api/admin/users', requireAuth, requireSuperAdmin, (req: AuthedRequest, res) => {
    const validation = validateNewUserInput({
      name: req.body?.name,
      email: req.body?.email,
      password: req.body?.password,
      role_id: Number(req.body?.role_id),
    });
    if (!validation.valid) {
      const firstErr = Object.values(validation.errors)[0] || 'Data user tidak valid.';
      res.status(400).json({ error: firstErr, errors: validation.errors });
      return;
    }

    const db = getDb();
    const { name, email, password, role_id, permissions, phone } = req.body;
    const normalizedEmail = String(email).trim().toLowerCase();
    if (db.users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
      res.status(400).json({ error: 'Email sudah terdaftar.' });
      return;
    }
    const role = db.roles.find((r) => r.id === Number(role_id));
    if (!role) {
      res.status(400).json({ error: 'Role tidak ditemukan.' });
      return;
    }
    const now = new Date().toISOString();
    const user: StoredUser = {
      id: nextId(db.users),
      name: String(name).trim(),
      email: normalizedEmail,
      phone: phone ? String(phone).trim() : undefined,
      role_id: role.id,
      role_slug: role.slug,
      permissions: Array.isArray(permissions) ? permissions : role.permissions,
      is_active: true,
      password_hash: hashPassword(String(password)),
      password_updated_at: now,
      created_at: now,
      updated_at: now,
    };
    db.users.push(user);
    appendLog(db, {
      user_id: req.authUser!.id,
      user_name: req.authUser!.name,
      action: 'ADMIN_CREATED',
      entity_type: 'user',
      entity_id: String(user.id),
      details: `Membuat akun ${user.email} (${role.name}).`,
      ip_address: req.ip || '',
    });
    saveDb(db);
    res.status(201).json({ user: sanitizeUser(user) });
  });

  app.put('/api/admin/users/:id', requireAuth, requireSuperAdmin, (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID user tidak valid.' });
      return;
    }
    const validation = validateUserEditInput({
      name: req.body?.name,
      email: req.body?.email,
      phone: req.body?.phone,
      role_id: Number(req.body?.role_id),
    });
    if (!validation.valid) {
      const firstErr = Object.values(validation.errors)[0] || 'Data user tidak valid.';
      res.status(400).json({ error: firstErr, errors: validation.errors });
      return;
    }

    const db = getDb();
    const user = db.users.find((u) => u.id === id);
    if (!user) {
      res.status(404).json({ error: 'User tidak ditemukan.' });
      return;
    }

    const nextEmail = String(req.body.email).trim().toLowerCase();
    if (db.users.some((u) => u.id !== id && u.email.toLowerCase() === nextEmail)) {
      res.status(400).json({ error: 'Email sudah digunakan oleh akun lain.' });
      return;
    }

    const nextRole = db.roles.find((r) => r.id === Number(req.body.role_id));
    if (!nextRole) {
      res.status(400).json({ error: 'Role tidak ditemukan.' });
      return;
    }

    if (user.id === req.authUser!.id && nextRole.slug !== 'super_admin') {
      res.status(400).json({ error: 'Tidak dapat mengubah role Super Admin pada akun yang sedang Anda gunakan.' });
      return;
    }
    if (user.role_slug === 'super_admin' && nextRole.slug !== 'super_admin') {
      const otherActive = db.users.filter((u) => u.role_slug === 'super_admin' && u.is_active && u.id !== user.id);
      if (otherActive.length === 0) {
        res.status(400).json({ error: 'Minimal harus tersisa satu akun Super Admin aktif.' });
        return;
      }
    }

    const nextActive = typeof req.body?.is_active === 'boolean' ? req.body.is_active : user.is_active;
    if (!nextActive && user.id === req.authUser!.id) {
      res.status(400).json({ error: 'Tidak dapat menonaktifkan akun yang sedang Anda gunakan.' });
      return;
    }

    const prevEmail = user.email;
    const roleChanged = user.role_id !== nextRole.id;
    user.name = String(req.body.name).trim();
    user.email = nextEmail;
    user.phone = req.body?.phone ? String(req.body.phone).trim() : '';
    user.role_id = nextRole.id;
    user.role_slug = nextRole.slug;
    if (roleChanged) {
      user.permissions = nextRole.permissions;
    }
    user.is_active = nextActive;
    if (!user.is_active) {
      destroyUserSessions(user.id);
    }
    user.updated_at = new Date().toISOString();

    const agentProf = db.agent_profiles.find((a) => a.user_id === user.id || a.email.toLowerCase() === prevEmail.toLowerCase());
    if (agentProf) {
      agentProf.email = user.email;
      if (user.phone) agentProf.phone = user.phone;
      agentProf.updated_at = user.updated_at;
    }
    const guestProf = db.guest_profiles.find((g) => g.user_id === user.id || g.email.toLowerCase() === prevEmail.toLowerCase());
    if (guestProf) {
      guestProf.full_name = user.name;
      guestProf.email = user.email;
      if (user.phone) {
        guestProf.phone = user.phone;
        guestProf.whatsapp = user.phone;
      }
      guestProf.updated_at = user.updated_at;
    }

    appendLog(db, {
      user_id: req.authUser!.id,
      user_name: req.authUser!.name,
      action: 'USER_UPDATED',
      entity_type: 'user',
      entity_id: String(user.id),
      details: `Memperbarui profil/role akun ${user.email} (${nextRole.name}).`,
      ip_address: req.ip || '',
    });
    saveDb(db);
    res.json({ user: sanitizeUser(user) });
  });

  app.put('/api/admin/users/:id/password', requireAuth, requireSuperAdmin, (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID user tidak valid.' });
      return;
    }
    const newPassword = String(req.body?.new_password || '');
    if (newPassword.length < 8) {
      res.status(400).json({ error: 'Password baru minimal 8 karakter.' });
      return;
    }
    const db = getDb();
    const user = db.users.find((u) => u.id === id);
    if (!user) {
      res.status(404).json({ error: 'User tidak ditemukan.' });
      return;
    }

    const now = new Date().toISOString();
    user.password_hash = hashPassword(newPassword);
    user.password_updated_at = now;
    user.updated_at = now;

    if (user.id !== req.authUser!.id) {
      destroyUserSessions(user.id);
    }

    const resolveReqId = Number(req.body?.resolve_request_id);
    if (resolveReqId > 0) {
      const resetReq = db.password_resets.find((r) => r.id === resolveReqId);
      if (resetReq) {
        resetReq.status = 'completed';
        resetReq.completed_at = now;
        resetReq.approved_by = resetReq.approved_by || req.authUser!.name;
        resetReq.updated_at = now;
      }
    } else {
      for (const r of db.password_resets) {
        if (r.email.toLowerCase() === user.email.toLowerCase() && (r.status === 'pending' || r.status === 'approved')) {
          r.status = 'completed';
          r.completed_at = now;
          r.approved_by = r.approved_by || req.authUser!.name;
          r.updated_at = now;
        }
      }
    }

    appendLog(db, {
      user_id: req.authUser!.id,
      user_name: req.authUser!.name,
      action: 'USER_PASSWORD_UPDATED_BY_SUPERADMIN',
      entity_type: 'user',
      entity_id: String(user.id),
      details: `Super Admin memperbarui password untuk akun ${user.email} (${user.role_slug}).`,
      ip_address: req.ip || '',
    });
    saveDb(db);
    res.json({ user: sanitizeUser(user), message: `Password untuk ${user.name} berhasil diubah.` });
  });

  app.delete('/api/admin/users/:id/password', requireAuth, requireSuperAdmin, (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID user tidak valid.' });
      return;
    }
    const db = getDb();
    const check = canDeleteUserPassword(db.users, id, req.authUser!.id);
    if (!check.allowed) {
      res.status(400).json({ error: check.reason || 'Password tidak dapat dihapus.' });
      return;
    }
    const user = db.users.find((u) => u.id === id)!;
    const now = new Date().toISOString();
    user.password_hash = '';
    user.password_updated_at = now;
    user.updated_at = now;
    destroyUserSessions(user.id);

    appendLog(db, {
      user_id: req.authUser!.id,
      user_name: req.authUser!.name,
      action: 'USER_PASSWORD_DELETED_BY_SUPERADMIN',
      entity_type: 'user',
      entity_id: String(user.id),
      details: `Super Admin menghapus/mencabut password akun ${user.email} (${user.role_slug}).`,
      ip_address: req.ip || '',
    });
    saveDb(db);
    res.json({ user: sanitizeUser(user), message: `Password untuk ${user.name} berhasil dihapus.` });
  });

  app.post('/api/admin/users/:id/issue-reset-code', requireAuth, requireSuperAdmin, (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID user tidak valid.' });
      return;
    }
    const db = getDb();
    const user = db.users.find((u) => u.id === id);
    if (!user) {
      res.status(404).json({ error: 'User tidak ditemukan.' });
      return;
    }
    const whatsapp = String(req.body?.whatsapp || user.phone || '').trim();
    const nowMs = Date.now();
    const now = new Date(nowMs).toISOString();
    const expiresAt = new Date(nowMs + 24 * 60 * 60 * 1000).toISOString();
    const resetCode = `TP-${crypto.randomInt(100000, 999999)}`;
    const requestCode = `RST-${crypto.randomInt(100000, 999999)}`;

    const resetRequest = {
      id: nextId(db.password_resets),
      request_code: requestCode,
      user_id: user.id,
      user_name_matched: user.name,
      user_role_slug: user.role_slug,
      requester_name: user.name,
      email: user.email,
      whatsapp,
      account_type_hint: user.role_slug,
      note: 'Izin buat password baru diterbitkan langsung oleh Super Admin.',
      status: 'approved' as const,
      reset_code: resetCode,
      approved_by: req.authUser!.name,
      approved_at: now,
      expires_at: expiresAt,
      created_at: now,
      updated_at: now,
    };

    db.password_resets.unshift(resetRequest);
    appendLog(db, {
      user_id: req.authUser!.id,
      user_name: req.authUser!.name,
      action: 'PASSWORD_RESET_CODE_ISSUED',
      entity_type: 'password_reset',
      entity_id: requestCode,
      details: `Super Admin menerbitkan kode izin buat password baru untuk ${user.email}.`,
      ip_address: req.ip || '',
    });
    saveDb(db);
    res.status(201).json({ reset_request: resetRequest });
  });

  app.post('/api/admin/password-resets/:id/approve', requireAuth, requireSuperAdmin, (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const resetReq = db.password_resets.find((r) => r.id === id);
    if (!resetReq) {
      res.status(404).json({ error: 'Permintaan lupa password tidak ditemukan.' });
      return;
    }
    const user =
      db.users.find((u) => u.id === resetReq.user_id) ||
      db.users.find((u) => u.email.toLowerCase() === resetReq.email.toLowerCase());
    if (!user) {
      res.status(400).json({
        error: `Email ${resetReq.email} belum terdaftar di sistem. Silakan buat akun atau hubungi pemohon via WhatsApp.`,
      });
      return;
    }

    const nowMs = Date.now();
    const now = new Date(nowMs).toISOString();
    const expiresAt = new Date(nowMs + 24 * 60 * 60 * 1000).toISOString();
    const resetCode = `TP-${crypto.randomInt(100000, 999999)}`;

    resetReq.user_id = user.id;
    resetReq.user_name_matched = user.name;
    resetReq.user_role_slug = user.role_slug;
    if (req.body?.whatsapp && String(req.body.whatsapp).trim()) {
      resetReq.whatsapp = String(req.body.whatsapp).trim();
    }
    resetReq.status = 'approved';
    resetReq.reset_code = resetCode;
    resetReq.approved_by = req.authUser!.name;
    resetReq.approved_at = now;
    resetReq.expires_at = expiresAt;
    resetReq.updated_at = now;

    appendLog(db, {
      user_id: req.authUser!.id,
      user_name: req.authUser!.name,
      action: 'PASSWORD_RESET_APPROVED',
      entity_type: 'password_reset',
      entity_id: resetReq.request_code,
      details: `Menyetujui permintaan lupa password ${resetReq.email} untuk pengiriman WhatsApp ke ${resetReq.whatsapp}.`,
      ip_address: req.ip || '',
    });
    saveDb(db);
    res.json({ reset_request: resetReq });
  });

  app.post('/api/admin/password-resets/:id/reject', requireAuth, requireSuperAdmin, (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const resetReq = db.password_resets.find((r) => r.id === id);
    if (!resetReq) {
      res.status(404).json({ error: 'Permintaan lupa password tidak ditemukan.' });
      return;
    }
    const now = new Date().toISOString();
    resetReq.status = 'rejected';
    resetReq.rejection_reason = String(req.body?.reason || 'Ditolak oleh Super Admin.').trim();
    resetReq.approved_by = req.authUser!.name;
    resetReq.updated_at = now;

    appendLog(db, {
      user_id: req.authUser!.id,
      user_name: req.authUser!.name,
      action: 'PASSWORD_RESET_REJECTED',
      entity_type: 'password_reset',
      entity_id: resetReq.request_code,
      details: `Menolak permintaan lupa password ${resetReq.email}.`,
      ip_address: req.ip || '',
    });
    saveDb(db);
    res.json({ reset_request: resetReq });
  });

  app.delete('/api/admin/password-resets/:id', requireAuth, requireSuperAdmin, (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const idx = db.password_resets.findIndex((r) => r.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Permintaan lupa password tidak ditemukan.' });
      return;
    }
    db.password_resets.splice(idx, 1);
    saveDb(db);
    res.json({ ok: true });
  });

  app.patch('/api/admin/users/:id', requireAuth, requireSuperAdmin, (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID user tidak valid.' });
      return;
    }
    const db = getDb();
    const user = db.users.find((u) => u.id === id);
    if (!user) {
      res.status(404).json({ error: 'User tidak ditemukan.' });
      return;
    }

    if (typeof req.body?.is_active === 'boolean') {
      if (!req.body.is_active && user.id === req.authUser!.id) {
        res.status(400).json({ error: 'Tidak dapat menonaktifkan akun yang sedang Anda gunakan.' });
        return;
      }
      if (!req.body.is_active && user.role_slug === 'super_admin') {
        const otherActive = db.users.filter((u) => u.role_slug === 'super_admin' && u.is_active && u.id !== user.id);
        if (otherActive.length === 0) {
          res.status(400).json({ error: 'Minimal harus tersisa satu Super Admin aktif.' });
          return;
        }
      }
      user.is_active = req.body.is_active;
      if (!user.is_active) {
        destroyUserSessions(user.id);
      }
    }

    user.updated_at = new Date().toISOString();
    appendLog(db, {
      user_id: req.authUser!.id,
      user_name: req.authUser!.name,
      action: 'USER_STATUS_UPDATED',
      entity_type: 'user',
      entity_id: String(user.id),
      details: `Memperbarui status ${user.email} menjadi ${user.is_active ? 'Aktif' : 'Nonaktif'}.`,
      ip_address: req.ip || '',
    });
    saveDb(db);
    res.json({ user: sanitizeUser(user) });
  });

  app.delete('/api/admin/users/:id', requireAuth, requireSuperAdmin, (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID user tidak valid.' });
      return;
    }
    const db = getDb();
    const check = canDeleteUser(db.users, id, req.authUser!.id);
    if (!check.allowed) {
      res.status(400).json({ error: check.reason || 'User tidak dapat dihapus.' });
      return;
    }
    const target = db.users.find((u) => u.id === id)!;
    db.users = db.users.filter((u) => u.id !== id);
    destroyUserSessions(id);
    appendLog(db, {
      user_id: req.authUser!.id,
      user_name: req.authUser!.name,
      action: 'USER_DELETED',
      entity_type: 'user',
      entity_id: String(id),
      details: `Menghapus akun user ${target.email} (${target.name}).`,
      ip_address: req.ip || '',
    });
    saveDb(db);
    res.json({ ok: true, deleted_id: id });
  });

  app.put('/api/admin/roles/:id/permissions', requireAuth, requireSuperAdmin, (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const role = db.roles.find((r) => r.id === id);
    if (!role || role.slug === 'super_admin') {
      res.status(400).json({ error: 'Role tidak dapat diubah.' });
      return;
    }
    role.permissions = Array.isArray(req.body.permissions) ? req.body.permissions : role.permissions;
    role.updated_at = new Date().toISOString();
    for (const u of db.users) {
      if (u.role_id === role.id) {
        u.permissions = role.permissions;
      }
    }
    saveDb(db);
    res.json({ role });
  });

  app.get('/api/admin/logs', requireAuth, requireSuperAdmin, (_req, res) => {
    res.json({ logs: getDb().activity_logs.slice(0, 150) });
  });

  app.get('/api/admin/backup', requireAuth, requireSuperAdmin, (_req, res) => {
    const db = getDb();
    const safeBackup = {
      ...db,
      users: db.users.map(sanitizeUser),
    };
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', 'attachment; filename="travelerspapua-backup.json"');
    res.send(JSON.stringify(safeBackup, null, 2));
  });

  app.get('/api/admin/cpanel-blueprint', requireAuth, (_req, res) => {
    res.json({
      mysql_schema_sql: MYSQL_SCHEMA_SQL,
      laravel_mvc_blueprint: LARAVEL_MVC_BLUEPRINT,
      cpanel_guide: CPANEL_DEPLOYMENT_GUIDE,
    });
  });

  // ========================
  // SEO: SITEMAP & ROBOTS
  // ========================
  app.get('/robots.txt', (req, res) => {
    const base = `${req.protocol}://${req.get('host')}`;
    res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /admin\nSitemap: ${base}/sitemap.xml\n`);
  });

  app.get('/sitemap.xml', (req, res) => {
    const db = getDb();
    const base = `${req.protocol}://${req.get('host')}`;
    const staticRoutes = ['/', '/jelajah', '/tentang-kami', '/berita', '/kontak'];
    const serviceUrls = db.services
      .filter((s) => !s.deleted_at && s.is_published)
      .map((s) => `/jelajah/${s.slug}`);
    const articleUrls = db.articles
      .filter((a) => !a.deleted_at && a.status === 'published')
      .map((a) => `/berita/${a.slug}`);
    const allUrls = [...staticRoutes, ...serviceUrls, ...articleUrls];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${allUrls
      .map((u) => `  <url><loc>${base}${u}</loc><changefreq>weekly</changefreq></url>`)
      .join('\n')}\n</urlset>`;
    res.type('application/xml').send(xml);
  });

  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'Endpoint API tidak ditemukan.' });
  });

  // ========================
  // VITE / STATIC SPA FALLBACK
  // ========================
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(APP_ROOT, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Travelerspapua server listening on port ${PORT}`);
  });
}

startServer();
