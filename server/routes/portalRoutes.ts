import type { Express } from 'express';
import { getDb, hashPassword, nextId, saveDb, type StoredUser } from '../db';
import {
  buildMinimalPdfBuffer,
  logWithSnapshot,
  pushNotification,
  rateLimit,
  requireAuth,
  requireRole,
  sanitizeUser,
  saveUploadedDataUrl,
  syncAgentCommission,
  syncBookingPaymentLedger,
  type AuthedRequest,
} from '../shared';
import { generateBookingCode, validateBookingInput } from '../../src/utils/validation';
import {
  checkScheduleCapacity,
  computeBookingAmounts,
  generateSerialCode,
  isNotificationForUser,
  resolveGuestTicketLookup,
  validateAgentRegistration,
  validateGuestRegistration,
} from '../../src/utils/travelSystem';
import type { BookingParticipant, BookingStatus, PaymentKind } from '../../src/types';

export function registerPortalRoutes(app: Express): void {
  // Public Schedules & QR Verification
  app.get('/api/public/schedules', (_req, res) => {
    const db = getDb();
    const schedules = db.trip_schedules
      .filter((s) => s.status === 'open' || s.status === 'full')
      .sort((a, b) => a.departure_date.localeCompare(b.departure_date));
    res.json({ schedules });
  });

  app.get('/api/public/payment-info', (_req, res) => {
    const db = getDb();
    res.json({
      payment_banks: (db.website_settings.payment_banks || []).filter((b) => b.is_active),
      min_dp_percentage: db.website_settings.min_dp_percentage ?? 30,
      settlement_deadline_days: db.website_settings.settlement_deadline_days ?? 7,
      whatsapp_number: db.website_settings.whatsapp_number,
      whatsapp_link: db.website_settings.whatsapp_link,
    });
  });

  app.get('/api/public/verify-ticket/:code', rateLimit('verify_ticket', 60, 60_000), (req, res) => {
    const code = decodeURIComponent(String(req.params.code || '')).trim();
    const db = getDb();
    const lookup = resolveGuestTicketLookup(code, db.tickets, db.bookings);
    if (lookup.outcome !== 'ticket_registered' || !lookup.ticket) {
      res.json(lookup);
      return;
    }
    const t = lookup.ticket;
    res.json({
      ...lookup,
      ticket: {
        ...t,
        guest_email: '',
        guest_phone: '',
      },
    });
  });

  // Guest Self-Registration
  app.post('/api/auth/register-guest', rateLimit('register_guest', 15, 60_000), (req, res) => {
    const validation = validateGuestRegistration(req.body || {});
    if (!validation.valid) {
      const firstErr = Object.values(validation.errors)[0] || 'Data pendaftaran tamu tidak valid.';
      res.status(400).json({ error: firstErr, errors: validation.errors });
      return;
    }

    const db = getDb();
    const rawEmail = String(req.body.email || '').trim().toLowerCase();
    const rawPhone = String(req.body.phone || '').trim();
    const email = rawEmail || `${rawPhone.replace(/[^\d]/g, '')}@guest.travelerspapua.local`;

    if (db.users.some((u) => u.email.toLowerCase() === email)) {
      res.status(400).json({ error: 'Email sudah terdaftar. Silakan login atau gunakan email lain.' });
      return;
    }

    const now = new Date().toISOString();
    const guestRole = db.roles.find((r) => r.slug === 'guest');
    const newUser: StoredUser = {
      id: nextId(db.users),
      name: String(req.body.name).trim(),
      email,
      phone: rawPhone || undefined,
      role_id: guestRole?.id ?? 3,
      role_slug: 'guest',
      permissions: [],
      is_active: true,
      password_hash: hashPassword(String(req.body.password)),
      created_at: now,
      updated_at: now,
    };
    db.users.push(newUser);

    db.guest_profiles.push({
      id: nextId(db.guest_profiles),
      user_id: newUser.id,
      full_name: newUser.name,
      email: newUser.email,
      phone: rawPhone,
      whatsapp: rawPhone,
      country: String(req.body.country || 'Indonesia').trim(),
      identity_number: '',
      address: '',
      notes: '',
      created_at: now,
      updated_at: now,
    });

    pushNotification(db, {
      recipient_user_id: null,
      recipient_role: 'admin',
      title: 'Tamu Baru Mendaftar',
      message: `${newUser.name} baru saja membuat akun Tamu di Travelerspapua.`,
      category: 'system',
    });

    saveDb(db);
    res.status(201).json({
      message: 'Pendaftaran akun Tamu berhasil. Silakan login dengan akun Anda.',
      user: sanitizeUser(newUser),
    });
  });

  // Agent Registration (Requires Super Admin Verification)
  app.post('/api/auth/register-agent', rateLimit('register_agent', 10, 60_000), (req, res) => {
    const validation = validateAgentRegistration(req.body || {});
    if (!validation.valid) {
      const firstErr = Object.values(validation.errors)[0] || 'Data pendaftaran Agent belum lengkap.';
      res.status(400).json({ error: firstErr, errors: validation.errors });
      return;
    }

    const db = getDb();
    const email = String(req.body.email).trim().toLowerCase();
    if (db.users.some((u) => u.email.toLowerCase() === email)) {
      res.status(400).json({ error: 'Email sudah terdaftar di sistem.' });
      return;
    }

    const now = new Date().toISOString();
    const agentRole = db.roles.find((r) => r.slug === 'agent');
    const newUser: StoredUser = {
      id: nextId(db.users),
      name: String(req.body.agency_name).trim(),
      email,
      phone: String(req.body.phone).trim(),
      role_id: agentRole?.id ?? 4,
      role_slug: 'agent',
      permissions: [],
      is_active: false, // Activated upon Super Admin verification
      password_hash: hashPassword(String(req.body.password)),
      created_at: now,
      updated_at: now,
    };
    db.users.push(newUser);

    const agentId = nextId(db.agent_profiles);
    const agentProfile = {
      id: agentId,
      user_id: newUser.id,
      agent_code: `AGT-TP-${String(agentId).padStart(3, '0')}`,
      agency_name: String(req.body.agency_name).trim(),
      pic_name: String(req.body.pic_name).trim(),
      email,
      phone: String(req.body.phone).trim(),
      address: String(req.body.address).trim(),
      city: String(req.body.city).trim(),
      province: String(req.body.province).trim(),
      bank_name: String(req.body.bank_name).trim(),
      bank_account_number: String(req.body.bank_account_number).trim(),
      bank_account_holder: String(req.body.bank_account_holder).trim(),
      commission_type: db.website_settings.default_agent_commission_type || 'percentage',
      commission_rate: db.website_settings.default_agent_commission_rate ?? 10,
      verification_status: 'pending' as const,
      bank_history: [],
      created_at: now,
      updated_at: now,
    };
    db.agent_profiles.push(agentProfile);

    pushNotification(db, {
      recipient_user_id: null,
      recipient_role: 'super_admin',
      title: 'Pendaftar Agent Baru Menunggu Verifikasi',
      message: `${agentProfile.agency_name} (${agentProfile.city}, ${agentProfile.province}) mengajukan aktivasi akun Agent.`,
      category: 'agent',
      link_tab: 'agents',
    });

    saveDb(db);
    res.status(201).json({
      message: 'Pendaftaran Agent berhasil dikirim. Akun akan aktif setelah diverifikasi oleh Super Admin.',
      agent: agentProfile,
    });
  });

  // Portal Upload (Guest / Agent proof of transfer & identity docs)
  app.post('/api/portal/upload', requireAuth, (req: AuthedRequest, res) => {
    const { filename, dataUrl } = req.body as { filename?: string; dataUrl?: string };
    const saved = saveUploadedDataUrl(filename || '', dataUrl || '');
    if (!saved.ok) {
      res.status(400).json({ error: saved.error });
      return;
    }
    const db = getDb();
    logWithSnapshot(db, req, {
      action: 'PORTAL_FILE_UPLOADED',
      entity_type: 'upload',
      entity_id: saved.filename,
      details: `Mengunggah dokumen ${saved.filename}.`,
    });
    saveDb(db);
    res.json({ url: saved.url, filename: saved.filename });
  });

  // Notifications for logged-in user (strict per-user scoping for guests/agents)
  app.get('/api/portal/notifications', requireAuth, (req: AuthedRequest, res) => {
    const db = getDb();
    const user = req.authUser!;
    const list = db.notifications
      .filter((n) => isNotificationForUser(n, user))
      .slice(0, 40);
    res.json({
      notifications: list,
      unread_count: list.filter((n) => !n.is_read).length,
    });
  });

  app.patch('/api/portal/notifications/:id/read', requireAuth, (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const user = req.authUser!;
    const item = db.notifications.find((n) => n.id === id);
    if (!item || !isNotificationForUser(item, user)) {
      res.status(404).json({ error: 'Notifikasi tidak ditemukan.' });
      return;
    }
    item.is_read = true;
    saveDb(db);
    res.json({ ok: true });
  });

  app.post('/api/portal/notifications/read-all', requireAuth, (req: AuthedRequest, res) => {
    const db = getDb();
    const user = req.authUser!;
    for (const n of db.notifications) {
      if (isNotificationForUser(n, user)) {
        n.is_read = true;
      }
    }
    saveDb(db);
    res.json({ ok: true });
  });

  // Download E-Ticket PDF (scoped to owner Guest / Agent or Admin / Super Admin)
  app.get('/api/tickets/:ticketNumber/pdf', requireAuth, (req: AuthedRequest, res) => {
    const ticketNumber = decodeURIComponent(String(req.params.ticketNumber || '')).trim();
    const db = getDb();
    const ticket = db.tickets.find((t) => t.ticket_number === ticketNumber);
    if (!ticket) {
      res.status(404).json({ error: 'E-Ticket tidak ditemukan.' });
      return;
    }
    const booking = db.bookings.find((b) => b.id === ticket.booking_id);
    const user = req.authUser!;
    const isStaff = user.role_slug === 'super_admin' || user.role_slug === 'admin';
    const isGuestOwner =
      user.role_slug === 'guest' &&
      booking &&
      (booking.guest_user_id === user.id || booking.email.toLowerCase() === user.email.toLowerCase());
    const agentProf = db.agent_profiles.find((a) => a.user_id === user.id);
    const isAgentOwner = user.role_slug === 'agent' && booking && agentProf && booking.agent_id === agentProf.id;

    if (!isStaff && !isGuestOwner && !isAgentOwner) {
      res.status(403).json({ error: 'Anda tidak memiliki akses untuk mengunduh tiket ini.' });
      return;
    }

    const buf = buildMinimalPdfBuffer(
      `E-TICKET TRAVELERSPAPUA: ${ticket.ticket_number}`,
      `Kode Booking: ${ticket.booking_code} | Status Tiket: ${ticket.status.toUpperCase()}`,
      [
        `Nama Tamu: ${ticket.guest_name}`,
        `Email / HP: ${ticket.guest_email} / ${ticket.guest_phone}`,
        `Paket / Layanan: ${ticket.service_name}`,
        `Tanggal Keberangkatan: ${ticket.departure_date} s/d ${ticket.return_date}`,
        `Jumlah Peserta: ${ticket.guests_count} orang`,
        `Daftar Peserta: ${ticket.participant_names.join(', ') || ticket.guest_name}`,
        `Status Pembayaran: ${ticket.payment_status}`,
        `Titik Kumpul: ${ticket.meeting_point}`,
        `Kontak Admin: ${ticket.admin_contact}`,
        `QR Verifikasi: ${ticket.qr_payload}`,
        `Syarat & Ketentuan: ${ticket.terms}`,
      ]
    );
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${ticket.ticket_number}.pdf"`);
    res.send(buf);
  });

  // =====================================
  // GUEST PORTAL ROUTES (Strict Ownership)
  // =====================================
  app.get('/api/guest/dashboard', requireAuth, requireRole('guest'), (req: AuthedRequest, res) => {
    const db = getDb();
    const user = req.authUser!;
    const profile = db.guest_profiles.find((g) => g.user_id === user.id) || null;
    const myBookings = db.bookings.filter(
      (b) => !b.deleted_at && (b.guest_user_id === user.id || b.email.toLowerCase() === user.email.toLowerCase())
    );
    const myBookingIds = new Set(myBookings.map((b) => b.id));
    const myPayments = db.payments.filter((p) => myBookingIds.has(p.booking_id));
    const myTickets = db.tickets.filter((t) => myBookingIds.has(t.booking_id));

    res.json({
      profile,
      bookings: myBookings,
      payments: myPayments,
      tickets: myTickets,
      payment_banks: (db.website_settings.payment_banks || []).filter((b) => b.is_active),
      min_dp_percentage: db.website_settings.min_dp_percentage ?? 30,
    });
  });

  app.put('/api/guest/profile', requireAuth, requireRole('guest'), (req: AuthedRequest, res) => {
    const db = getDb();
    const user = req.authUser!;
    const storedUser = db.users.find((u) => u.id === user.id);
    if (storedUser && req.body.full_name) {
      storedUser.name = String(req.body.full_name).trim();
      storedUser.phone = String(req.body.phone || storedUser.phone || '').trim();
      storedUser.updated_at = new Date().toISOString();
    }
    let profile = db.guest_profiles.find((g) => g.user_id === user.id);
    const now = new Date().toISOString();
    if (!profile) {
      profile = {
        id: nextId(db.guest_profiles),
        user_id: user.id,
        full_name: String(req.body.full_name || user.name).trim(),
        email: user.email,
        phone: String(req.body.phone || '').trim(),
        whatsapp: String(req.body.whatsapp || req.body.phone || '').trim(),
        country: String(req.body.country || 'Indonesia').trim(),
        identity_number: String(req.body.identity_number || '').trim(),
        address: String(req.body.address || '').trim(),
        notes: '',
        created_at: now,
        updated_at: now,
      };
      db.guest_profiles.push(profile);
    } else {
      profile.full_name = String(req.body.full_name || profile.full_name).trim();
      profile.phone = String(req.body.phone ?? profile.phone).trim();
      profile.whatsapp = String(req.body.whatsapp ?? profile.whatsapp).trim();
      profile.country = String(req.body.country ?? profile.country).trim();
      profile.identity_number = String(req.body.identity_number ?? profile.identity_number).trim();
      profile.address = String(req.body.address ?? profile.address).trim();
      profile.updated_at = now;
    }
    saveDb(db);
    res.json({ profile });
  });

  app.post('/api/guest/bookings', requireAuth, requireRole('guest'), (req: AuthedRequest, res) => {
    const validation = validateBookingInput(req.body);
    if (!validation.valid) {
      res.status(400).json({ error: 'Validasi formulir booking gagal.', errors: validation.errors });
      return;
    }
    const db = getDb();
    const user = req.authUser!;
    const service = db.services.find((s) => s.id === Number(req.body.service_id) && !s.deleted_at && s.is_published);
    if (!service) {
      res.status(404).json({ error: 'Trip / layanan tidak ditemukan.' });
      return;
    }

    const scheduleId = req.body.schedule_id ? Number(req.body.schedule_id) : null;
    const guestsCount = Number(req.body.guests_count);
    const adultsCount = Number(req.body.adults_count ?? guestsCount);
    const childrenCount = Number(req.body.children_count ?? 0);

    let unitPrice = service.price_idr || 1500000;
    let childPrice = Math.round(unitPrice * 0.75);
    const schedule = scheduleId ? db.trip_schedules.find((sc) => sc.id === scheduleId) : undefined;
    if (schedule) {
      const capCheck = checkScheduleCapacity(schedule, guestsCount);
      if (!capCheck.ok) {
        res.status(400).json({ error: capCheck.error });
        return;
      }
      unitPrice = schedule.adult_price_idr || unitPrice;
      childPrice = schedule.child_price_idr || childPrice;
      schedule.booked_seats += guestsCount;
      if (schedule.booked_seats >= schedule.capacity) {
        schedule.status = 'full';
      }
      schedule.updated_at = new Date().toISOString();
    }

    const { totalAmount, dpRequiredAmount } = computeBookingAmounts({
      unitPriceIdr: unitPrice,
      adultsCount,
      childrenCount,
      childPriceIdr: childPrice,
      minDpPercentage: db.website_settings.min_dp_percentage ?? 30,
    });

    const now = new Date().toISOString();
    const prefix = db.website_settings.booking_code_prefix || 'TP';
    const bookingCode = generateBookingCode(new Date()).replace(/^TP/, prefix);
    const participantsRaw = Array.isArray(req.body.participants) ? req.body.participants : [];
    const participants: BookingParticipant[] = participantsRaw.map((p: Partial<BookingParticipant>, idx: number) => ({
      id: idx + 1,
      full_name: String(p.full_name || req.body.full_name).trim(),
      identity_type: (p.identity_type as BookingParticipant['identity_type']) || 'KTP',
      identity_number: String(p.identity_number || '').trim(),
      age_group: p.age_group === 'child' ? 'child' : 'adult',
      phone: String(p.phone || '').trim(),
      emergency_contact: String(p.emergency_contact || '').trim(),
    }));

    const hasInitialProof = Boolean(req.body.initial_payment_proof_url && Number(req.body.initial_payment_amount) > 0);
    const newBooking = {
      id: nextId(db.bookings),
      booking_code: bookingCode,
      service_id: service.id,
      service_name: service.name,
      schedule_id: schedule?.id ?? null,
      source: 'guest' as const,
      guest_user_id: user.id,
      agent_id: null,
      full_name: String(req.body.full_name).trim(),
      email: String(req.body.email || user.email).trim(),
      whatsapp: String(req.body.whatsapp).trim(),
      country: String(req.body.country || 'Indonesia').trim(),
      arrival_date: schedule?.departure_date || String(req.body.arrival_date),
      departure_date: schedule?.return_date || String(req.body.departure_date),
      guests_count: guestsCount,
      adults_count: adultsCount,
      children_count: childrenCount,
      rooms_count: Number(req.body.rooms_count || 0),
      special_request: String(req.body.special_request || '').trim(),
      payment_choice: (req.body.payment_choice === 'full' ? 'full' : 'dp') as 'dp' | 'full',
      total_amount: totalAmount,
      dp_required_amount: dpRequiredAmount,
      paid_amount: 0,
      remaining_amount: totalAmount,
      payment_status: hasInitialProof ? ('awaiting_verification' as const) : ('unpaid' as const),
      status: 'awaiting_confirmation' as BookingStatus,
      participants,
      documents: [],
      notes: [],
      created_at: now,
      updated_at: now,
      deleted_at: null,
    };
    db.bookings.unshift(newBooking);

    if (hasInitialProof) {
      const kind: PaymentKind = req.body.payment_choice === 'full' ? 'full' : 'dp';
      db.payments.unshift({
        id: nextId(db.payments),
        payment_code: generateSerialCode('PAY'),
        booking_id: newBooking.id,
        booking_code: newBooking.booking_code,
        customer_name: newBooking.full_name,
        payment_kind: kind,
        amount: Math.max(0, Number(req.body.initial_payment_amount)),
        transfer_date: String(req.body.initial_transfer_date || now.slice(0, 10)),
        sender_name: String(req.body.initial_sender_name || newBooking.full_name).trim(),
        bank_method: String(req.body.initial_bank_method || 'Transfer Bank').trim(),
        proof_url: String(req.body.initial_payment_proof_url),
        status: 'awaiting_verification',
        is_locked: false,
        created_by_user_id: user.id,
        created_at: now,
        updated_at: now,
      });
    }

    pushNotification(db, {
      recipient_user_id: null,
      recipient_role: 'admin',
      title: 'Booking Baru dari Tamu',
      message: `${newBooking.full_name} membuat booking ${newBooking.booking_code} (${service.name}).`,
      category: 'booking',
      link_tab: 'bookings',
    });

    pushNotification(db, {
      recipient_user_id: user.id,
      recipient_role: 'guest',
      title: `Booking ${newBooking.booking_code} Terdaftar`,
      message: `Pesanan ${service.name} berhasil masuk dan menunggu konfirmasi tim kami.`,
      category: 'booking',
      link_tab: 'bookings',
    });

    logWithSnapshot(db, req, {
      action: 'GUEST_BOOKING_CREATED',
      entity_type: 'booking',
      entity_id: newBooking.booking_code,
      details: `Booking oleh tamu ${newBooking.full_name} untuk ${service.name}.`,
    });

    saveDb(db);
    res.status(201).json({ booking: newBooking });
  });

  app.post('/api/guest/bookings/:id/payments', requireAuth, requireRole('guest'), (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const user = req.authUser!;
    const booking = db.bookings.find(
      (b) =>
        b.id === id &&
        !b.deleted_at &&
        (b.guest_user_id === user.id || b.email.toLowerCase() === user.email.toLowerCase())
    );
    if (!booking) {
      res.status(404).json({ error: 'Booking tidak ditemukan pada akun Anda.' });
      return;
    }

    const amount = Number(req.body.amount);
    const senderName = String(req.body.sender_name || '').trim();
    const bankMethod = String(req.body.bank_method || '').trim();
    const transferDate = String(req.body.transfer_date || new Date().toISOString().slice(0, 10));
    const proofUrl = String(req.body.proof_url || '').trim();
    const paymentKind: PaymentKind =
      req.body.payment_kind === 'full' || req.body.payment_kind === 'settlement' ? req.body.payment_kind : 'dp';

    if (!Number.isFinite(amount) || amount <= 0 || !senderName || !bankMethod || !proofUrl) {
      res.status(400).json({ error: 'Nominal, nama pengirim, bank tujuan, dan bukti transfer wajib diisi.' });
      return;
    }

    const now = new Date().toISOString();
    const payment = {
      id: nextId(db.payments),
      payment_code: generateSerialCode('PAY'),
      booking_id: booking.id,
      booking_code: booking.booking_code,
      customer_name: booking.full_name,
      payment_kind: paymentKind,
      amount: Math.round(amount),
      transfer_date: transferDate,
      sender_name: senderName,
      bank_method: bankMethod,
      proof_url: proofUrl,
      status: 'awaiting_verification' as const,
      is_locked: false,
      created_by_user_id: user.id,
      created_at: now,
      updated_at: now,
    };
    db.payments.unshift(payment);
    syncBookingPaymentLedger(db, booking.id);

    pushNotification(db, {
      recipient_user_id: null,
      recipient_role: 'admin',
      title: 'Bukti Pembayaran Baru',
      message: `${booking.full_name} mengunggah bukti ${paymentKind.toUpperCase()} Rp${payment.amount.toLocaleString('id-ID')} (${booking.booking_code}).`,
      category: 'payment',
      link_tab: 'payments',
    });

    pushNotification(db, {
      recipient_user_id: user.id,
      recipient_role: 'guest',
      title: `Bukti Pembayaran ${payment.payment_code} Diterima`,
      message: `Bukti ${paymentKind.toUpperCase()} Rp${payment.amount.toLocaleString('id-ID')} untuk booking ${booking.booking_code} sedang diverifikasi admin.`,
      category: 'payment',
      link_tab: 'bookings',
    });

    logWithSnapshot(db, req, {
      action: 'GUEST_PAYMENT_SUBMITTED',
      entity_type: 'payment',
      entity_id: payment.payment_code,
      details: `Tamu mengunggah bukti transfer ${payment.payment_kind} senilai Rp${payment.amount}.`,
    });

    saveDb(db);
    res.status(201).json({ payment, booking });
  });

  // =====================================
  // AGENT PORTAL ROUTES (Strict Ownership)
  // =====================================
  app.get('/api/agent/dashboard', requireAuth, requireRole('agent'), (req: AuthedRequest, res) => {
    const db = getDb();
    const user = req.authUser!;
    const profile = db.agent_profiles.find((a) => a.user_id === user.id);
    if (!profile) {
      res.status(404).json({ error: 'Profil agent tidak ditemukan.' });
      return;
    }
    const myBookings = db.bookings.filter((b) => !b.deleted_at && b.agent_id === profile.id);
    const myBookingIds = new Set(myBookings.map((b) => b.id));
    const myPayments = db.payments.filter((p) => myBookingIds.has(p.booking_id));
    const myTickets = db.tickets.filter((t) => myBookingIds.has(t.booking_id));
    const myCommissions = db.commissions.filter((c) => c.agent_id === profile.id);
    const myPayouts = db.commission_payouts.filter((p) => p.agent_id === profile.id);

    res.json({
      profile,
      bookings: myBookings,
      payments: myPayments,
      tickets: myTickets,
      commissions: myCommissions,
      payouts: myPayouts,
      payment_banks: (db.website_settings.payment_banks || []).filter((b) => b.is_active),
      min_dp_percentage: db.website_settings.min_dp_percentage ?? 30,
    });
  });

  app.put('/api/agent/profile', requireAuth, requireRole('agent'), (req: AuthedRequest, res) => {
    const db = getDb();
    const user = req.authUser!;
    const profile = db.agent_profiles.find((a) => a.user_id === user.id);
    if (!profile) {
      res.status(404).json({ error: 'Profil agent tidak ditemukan.' });
      return;
    }
    const before = {
      phone: profile.phone,
      address: profile.address,
      bank_name: profile.bank_name,
      bank_account_number: profile.bank_account_number,
      bank_account_holder: profile.bank_account_holder,
    };

    const bankChanged =
      (req.body.bank_name && req.body.bank_name !== profile.bank_name) ||
      (req.body.bank_account_number && req.body.bank_account_number !== profile.bank_account_number) ||
      (req.body.bank_account_holder && req.body.bank_account_holder !== profile.bank_account_holder);

    if (req.body.pic_name) profile.pic_name = String(req.body.pic_name).trim();
    if (req.body.phone) profile.phone = String(req.body.phone).trim();
    if (req.body.address) profile.address = String(req.body.address).trim();
    if (req.body.city) profile.city = String(req.body.city).trim();
    if (req.body.province) profile.province = String(req.body.province).trim();
    if (req.body.bank_name) profile.bank_name = String(req.body.bank_name).trim();
    if (req.body.bank_account_number) profile.bank_account_number = String(req.body.bank_account_number).trim();
    if (req.body.bank_account_holder) profile.bank_account_holder = String(req.body.bank_account_holder).trim();
    profile.updated_at = new Date().toISOString();

    if (bankChanged) {
      profile.bank_history = profile.bank_history || [];
      profile.bank_history.unshift({
        changed_at: profile.updated_at,
        changed_by: user.name,
        summary: `Rekening diubah dari ${before.bank_name} (${before.bank_account_number}) ke ${profile.bank_name} (${profile.bank_account_number}).`,
      });
    }

    logWithSnapshot(db, req, {
      action: 'AGENT_PROFILE_UPDATED',
      entity_type: 'agent',
      entity_id: profile.agent_code,
      details: `Agent ${profile.agency_name} memperbarui profil/rekening.`,
      before,
      after: {
        phone: profile.phone,
        bank_name: profile.bank_name,
        bank_account_number: profile.bank_account_number,
      },
    });
    saveDb(db);
    res.json({ profile });
  });

  app.post('/api/agent/bookings', requireAuth, requireRole('agent'), (req: AuthedRequest, res) => {
    const db = getDb();
    const user = req.authUser!;
    const agent = db.agent_profiles.find((a) => a.user_id === user.id);
    if (!agent || agent.verification_status !== 'approved') {
      res.status(403).json({ error: 'Akun Agent belum terverifikasi atau sedang ditangguhkan.' });
      return;
    }

    const validation = validateBookingInput(req.body);
    if (!validation.valid) {
      res.status(400).json({ error: 'Validasi data tamu & trip gagal.', errors: validation.errors });
      return;
    }

    const service = db.services.find((s) => s.id === Number(req.body.service_id) && !s.deleted_at && s.is_published);
    if (!service) {
      res.status(404).json({ error: 'Layanan trip tidak ditemukan.' });
      return;
    }

    const scheduleId = req.body.schedule_id ? Number(req.body.schedule_id) : null;
    const guestsCount = Number(req.body.guests_count);
    const adultsCount = Number(req.body.adults_count ?? guestsCount);
    const childrenCount = Number(req.body.children_count ?? 0);

    let unitPrice = service.price_idr || 1500000;
    let childPrice = Math.round(unitPrice * 0.75);
    const schedule = scheduleId ? db.trip_schedules.find((sc) => sc.id === scheduleId) : undefined;
    if (schedule) {
      const capCheck = checkScheduleCapacity(schedule, guestsCount);
      if (!capCheck.ok) {
        res.status(400).json({ error: capCheck.error });
        return;
      }
      unitPrice = schedule.adult_price_idr || unitPrice;
      childPrice = schedule.child_price_idr || childPrice;
      schedule.booked_seats += guestsCount;
      if (schedule.booked_seats >= schedule.capacity) {
        schedule.status = 'full';
      }
      schedule.updated_at = new Date().toISOString();
    }

    const { totalAmount, dpRequiredAmount } = computeBookingAmounts({
      unitPriceIdr: unitPrice,
      adultsCount,
      childrenCount,
      childPriceIdr: childPrice,
      minDpPercentage: db.website_settings.min_dp_percentage ?? 30,
    });

    const now = new Date().toISOString();
    const prefix = db.website_settings.booking_code_prefix || 'TP';
    const bookingCode = generateBookingCode(new Date()).replace(/^TP/, prefix);
    const participantsRaw = Array.isArray(req.body.participants) ? req.body.participants : [];
    const participants: BookingParticipant[] = participantsRaw.map((p: Partial<BookingParticipant>, idx: number) => ({
      id: idx + 1,
      full_name: String(p.full_name || req.body.full_name).trim(),
      identity_type: (p.identity_type as BookingParticipant['identity_type']) || 'KTP',
      identity_number: String(p.identity_number || '').trim(),
      age_group: p.age_group === 'child' ? 'child' : 'adult',
      phone: String(p.phone || '').trim(),
    }));

    const hasInitialProof = Boolean(req.body.initial_payment_proof_url && Number(req.body.initial_payment_amount) > 0);
    const newBooking = {
      id: nextId(db.bookings),
      booking_code: bookingCode,
      service_id: service.id,
      service_name: service.name,
      schedule_id: schedule?.id ?? null,
      source: 'agent' as const,
      guest_user_id: null,
      agent_id: agent.id,
      agent_name: agent.agency_name,
      full_name: String(req.body.full_name).trim(),
      email: String(req.body.email).trim(),
      whatsapp: String(req.body.whatsapp).trim(),
      country: String(req.body.country || 'Indonesia').trim(),
      arrival_date: schedule?.departure_date || String(req.body.arrival_date),
      departure_date: schedule?.return_date || String(req.body.departure_date),
      guests_count: guestsCount,
      adults_count: adultsCount,
      children_count: childrenCount,
      rooms_count: Number(req.body.rooms_count || 0),
      special_request: String(req.body.special_request || '').trim(),
      payment_choice: (req.body.payment_choice === 'full' ? 'full' : 'dp') as 'dp' | 'full',
      total_amount: totalAmount,
      dp_required_amount: dpRequiredAmount,
      paid_amount: 0,
      remaining_amount: totalAmount,
      payment_status: hasInitialProof ? ('awaiting_verification' as const) : ('unpaid' as const),
      status: 'awaiting_confirmation' as BookingStatus,
      participants,
      documents: req.body.ktp_doc_url
        ? [
            {
              id: 1,
              doc_type: 'ktp' as const,
              file_name: 'identitas-tamu',
              file_url: String(req.body.ktp_doc_url),
              uploaded_by: agent.agency_name,
              created_at: now,
            },
          ]
        : [],
      notes: [],
      created_at: now,
      updated_at: now,
      deleted_at: null,
    };

    db.bookings.unshift(newBooking);

    if (hasInitialProof) {
      const kind: PaymentKind = req.body.payment_choice === 'full' ? 'full' : 'dp';
      db.payments.unshift({
        id: nextId(db.payments),
        payment_code: generateSerialCode('PAY'),
        booking_id: newBooking.id,
        booking_code: newBooking.booking_code,
        customer_name: newBooking.full_name,
        payment_kind: kind,
        amount: Math.max(0, Number(req.body.initial_payment_amount)),
        transfer_date: String(req.body.initial_transfer_date || now.slice(0, 10)),
        sender_name: String(req.body.initial_sender_name || agent.agency_name).trim(),
        bank_method: String(req.body.initial_bank_method || 'Transfer Bank').trim(),
        proof_url: String(req.body.initial_payment_proof_url),
        status: 'awaiting_verification',
        is_locked: false,
        created_by_user_id: user.id,
        created_at: now,
        updated_at: now,
      });
    }

    syncAgentCommission(db, newBooking.id);

    pushNotification(db, {
      recipient_user_id: null,
      recipient_role: 'admin',
      title: 'Booking Baru dari Agent',
      message: `${agent.agency_name} mendaftarkan tamu ${newBooking.full_name} (${newBooking.booking_code}).`,
      category: 'booking',
      link_tab: 'bookings',
    });

    logWithSnapshot(db, req, {
      action: 'AGENT_BOOKING_CREATED',
      entity_type: 'booking',
      entity_id: newBooking.booking_code,
      details: `Agent ${agent.agency_name} membuat booking ${newBooking.booking_code} untuk ${newBooking.full_name}.`,
    });

    saveDb(db);
    res.status(201).json({ booking: newBooking });
  });

  app.post('/api/agent/bookings/:id/payments', requireAuth, requireRole('agent'), (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const user = req.authUser!;
    const agent = db.agent_profiles.find((a) => a.user_id === user.id);
    const booking = db.bookings.find(
      (b) => b.id === id && !b.deleted_at && agent && b.agent_id === agent.id
    );
    if (!booking) {
      res.status(404).json({ error: 'Booking tidak ditemukan pada daftar agent Anda.' });
      return;
    }

    const amount = Number(req.body.amount);
    const senderName = String(req.body.sender_name || '').trim();
    const bankMethod = String(req.body.bank_method || '').trim();
    const transferDate = String(req.body.transfer_date || new Date().toISOString().slice(0, 10));
    const proofUrl = String(req.body.proof_url || '').trim();
    const paymentKind: PaymentKind =
      req.body.payment_kind === 'full' || req.body.payment_kind === 'settlement' ? req.body.payment_kind : 'dp';

    if (!Number.isFinite(amount) || amount <= 0 || !senderName || !bankMethod || !proofUrl) {
      res.status(400).json({ error: 'Nominal, nama pengirim, bank tujuan, dan bukti transfer wajib diisi.' });
      return;
    }

    const now = new Date().toISOString();
    const payment = {
      id: nextId(db.payments),
      payment_code: generateSerialCode('PAY'),
      booking_id: booking.id,
      booking_code: booking.booking_code,
      customer_name: booking.full_name,
      payment_kind: paymentKind,
      amount: Math.round(amount),
      transfer_date: transferDate,
      sender_name: senderName,
      bank_method: bankMethod,
      proof_url: proofUrl,
      status: 'awaiting_verification' as const,
      is_locked: false,
      created_by_user_id: user.id,
      created_at: now,
      updated_at: now,
    };
    db.payments.unshift(payment);
    syncBookingPaymentLedger(db, booking.id);

    pushNotification(db, {
      recipient_user_id: null,
      recipient_role: 'admin',
      title: 'Bukti Transfer Agent Baru',
      message: `${agent!.agency_name} mengunggah ${paymentKind.toUpperCase()} Rp${payment.amount.toLocaleString('id-ID')} untuk ${booking.booking_code}.`,
      category: 'payment',
      link_tab: 'payments',
    });

    saveDb(db);
    res.status(201).json({ payment, booking });
  });
}
