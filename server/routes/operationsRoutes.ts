import type { Express } from 'express';
import { getDb, nextId, saveDb } from '../db';
import {
  destroyUserSessions,
  logWithSnapshot,
  pushNotification,
  requireAuth,
  requirePermission,
  requireSuperAdmin,
  syncAgentCommission,
  syncBookingPaymentLedger,
  type AuthedRequest,
} from '../shared';
import { BOOKING_STATUS_ORDER, escapeCsvCell } from '../../src/utils/validation';
import {
  canIssueETicket,
  computeFinancialSummary,
  evaluateTicketScan,
  generateSerialCode,
  matchesAnalyticsFilter,
  type AnalyticsFilter,
} from '../../src/utils/travelSystem';
import type {
  AgentVerificationStatus,
  ApprovalStatus,
  CommissionStatus,
  DashboardStats,
  ExpenseRecord,
  PaymentKind,
  TicketStatus,
  TripReport,
} from '../../src/types';

export function registerOperationsRoutes(app: Express): void {
  // Comprehensive Dashboard Stats + Filters + Chart.js Datasets
  app.get('/api/admin/stats', requireAuth, (req: AuthedRequest, res) => {
    if (req.authUser!.role_slug !== 'super_admin' && req.authUser!.role_slug !== 'admin') {
      res.status(403).json({ error: 'Akses khusus Admin / Super Admin.' });
      return;
    }

    const db = getDb();
    const filter: AnalyticsFilter = {
      dateFrom: req.query.dateFrom ? String(req.query.dateFrom) : undefined,
      dateTo: req.query.dateTo ? String(req.query.dateTo) : undefined,
      month: req.query.month ? String(req.query.month) : undefined,
      year: req.query.year ? String(req.query.year) : undefined,
      adminId: req.query.adminId ? Number(req.query.adminId) : null,
      agentId: req.query.agentId ? Number(req.query.agentId) : null,
      serviceId: req.query.serviceId ? Number(req.query.serviceId) : null,
    };

    const activeBookings = db.bookings.filter((b) => {
      if (b.deleted_at) return false;
      return matchesAnalyticsFilter(
        b.created_at,
        { adminId: b.assigned_admin_id ?? null, agentId: b.agent_id ?? null, serviceId: b.service_id },
        filter
      );
    });

    const filteredBookingIds = new Set(activeBookings.map((b) => b.id));
    const hasFilter = Boolean(
      filter.dateFrom || filter.dateTo || filter.month || filter.year || filter.adminId || filter.agentId || filter.serviceId
    );
    const filteredPayments = db.payments.filter((p) => {
      if (hasFilter && !filteredBookingIds.has(p.booking_id)) return false;
      return matchesAnalyticsFilter(p.transfer_date || p.created_at, {}, {
        dateFrom: filter.dateFrom,
        dateTo: filter.dateTo,
        month: filter.month,
        year: filter.year,
      });
    });

    const filteredExpenses = db.expenses.filter((e) =>
      matchesAnalyticsFilter(e.expense_date || e.created_at, { adminId: e.created_by_id }, {
        dateFrom: filter.dateFrom,
        dateTo: filter.dateTo,
        month: filter.month,
        year: filter.year,
        adminId: filter.adminId,
      })
    );

    const filteredCommissions = db.commissions.filter((c) => {
      if (filter.agentId && c.agent_id !== filter.agentId) return false;
      if (hasFilter && !filteredBookingIds.has(c.booking_id)) return false;
      return true;
    });

    const filteredRefunds = db.refunds.filter((r) => (hasFilter ? filteredBookingIds.has(r.booking_id) : true));

    const financial = computeFinancialSummary({
      bookings: activeBookings,
      payments: filteredPayments,
      expenses: filteredExpenses,
      commissions: filteredCommissions,
      refunds: filteredRefunds,
    });

    // Monthly bookings + revenue
    const monthMap = new Map<string, { count: number; revenue: number }>();
    for (const b of activeBookings) {
      const m = b.created_at.slice(0, 7);
      const cur = monthMap.get(m) || { count: 0, revenue: 0 };
      cur.count += 1;
      if (b.status !== 'cancelled' && b.status !== 'rejected') {
        cur.revenue += b.total_amount || 0;
      }
      monthMap.set(m, cur);
    }
    const monthly_bookings = Array.from(monthMap.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, v]) => ({ month, count: v.count, revenue: v.revenue }));

    // Monthly DP vs Settlement payments
    const payMonthMap = new Map<string, { dp: number; settlement: number }>();
    for (const p of filteredPayments.filter((x) => x.status === 'verified')) {
      const m = (p.transfer_date || p.created_at).slice(0, 7);
      const cur = payMonthMap.get(m) || { dp: 0, settlement: 0 };
      if (p.payment_kind === 'dp') cur.dp += p.amount;
      else cur.settlement += p.amount;
      payMonthMap.set(m, cur);
    }
    const monthly_payments = Array.from(payMonthMap.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, v]) => ({ month, dp: v.dp, settlement: v.settlement }));

    // Agent performance
    const agentPerfMap = new Map<string, { bookings: number; revenue: number; commission: number }>();
    for (const b of activeBookings) {
      if (!b.agent_id) continue;
      const label = b.agent_name || `Agent #${b.agent_id}`;
      const cur = agentPerfMap.get(label) || { bookings: 0, revenue: 0, commission: 0 };
      cur.bookings += 1;
      cur.revenue += b.total_amount || 0;
      agentPerfMap.set(label, cur);
    }
    for (const c of filteredCommissions) {
      const cur = agentPerfMap.get(c.agent_name) || { bookings: 0, revenue: 0, commission: 0 };
      cur.commission += c.commission_amount;
      agentPerfMap.set(c.agent_name, cur);
    }
    const agent_performance = Array.from(agentPerfMap.entries())
      .map(([agent_name, v]) => ({ agent_name, ...v }))
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 8);

    // Trip / Service sales
    const srvMap = new Map<string, { count: number; revenue: number }>();
    for (const b of activeBookings) {
      const cur = srvMap.get(b.service_name) || { count: 0, revenue: 0 };
      cur.count += 1;
      if (b.status !== 'cancelled' && b.status !== 'rejected') {
        cur.revenue += b.total_amount || 0;
      }
      srvMap.set(b.service_name, cur);
    }
    const popular_services = Array.from(srvMap.entries())
      .map(([name, v]) => ({ name, count: v.count, revenue: v.revenue }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);

    const bookings_by_status = BOOKING_STATUS_ORDER.map((status) => ({
      status,
      count: activeBookings.filter((b) => b.status === status).length,
    }));

    const stats: DashboardStats = {
      total_bookings: activeBookings.length,
      new_bookings: activeBookings.filter((b) => b.status === 'pending' || b.status === 'awaiting_confirmation').length,
      pending_bookings: activeBookings.filter((b) => b.status === 'pending' || b.status === 'awaiting_confirmation').length,
      awaiting_payment_bookings: activeBookings.filter(
        (b) => b.status === 'awaiting_payment' || b.payment_status === 'unpaid' || b.payment_status === 'awaiting_verification'
      ).length,
      dp_bookings: activeBookings.filter((b) => b.status === 'dp_paid' || b.payment_status === 'dp_received').length,
      confirmed_bookings: activeBookings.filter((b) => b.status === 'confirmed' || b.status === 'dp_paid' || b.status === 'paid').length,
      paid_bookings: activeBookings.filter((b) => b.status === 'paid' || b.payment_status === 'paid').length,
      ongoing_trips: activeBookings.filter((b) => b.status === 'ongoing').length +
        db.trip_schedules.filter((s) => s.status === 'ongoing').length,
      upcoming_trips: db.trip_schedules.filter((s) => s.status === 'open' || s.status === 'full').length,
      completed_bookings: activeBookings.filter((b) => b.status === 'completed').length,
      rejected_bookings: activeBookings.filter((b) => b.status === 'rejected').length,
      cancelled_bookings: activeBookings.filter((b) => b.status === 'cancelled').length,
      total_guests: db.users.filter((u) => u.role_slug === 'guest').length + db.guest_profiles.length,
      total_agents: db.agent_profiles.length,
      pending_agents: db.agent_profiles.filter((a) => a.verification_status === 'pending').length,
      total_tickets: db.tickets.length,
      pending_reports: db.trip_reports.filter((r) => r.approval_status === 'pending').length,
      pending_payments_count: db.payments.filter((p) => p.status === 'awaiting_verification').length,
      total_services: db.services.filter((s) => !s.deleted_at).length,
      total_articles: db.articles.filter((a) => !a.deleted_at).length,
      total_visitors: db.website_settings.visitor_count || 0,
      unread_messages: db.contact_messages.filter((m) => !m.is_read).length,
      financial,
      monthly_bookings,
      monthly_payments,
      agent_performance,
      popular_services,
      bookings_by_status,
    };

    res.json({ stats });
  });

  // Global Search across bookings, guests, agents, and e-tickets
  app.get('/api/admin/search', requireAuth, (req: AuthedRequest, res) => {
    if (req.authUser!.role_slug !== 'super_admin' && req.authUser!.role_slug !== 'admin') {
      res.status(403).json({ error: 'Akses ditolak.' });
      return;
    }
    const q = String(req.query.q || '').trim().toLowerCase();
    if (!q) {
      res.json({ bookings: [], tickets: [], agents: [], guests: [] });
      return;
    }
    const db = getDb();
    const bookings = db.bookings
      .filter((b) => !b.deleted_at && `${b.booking_code} ${b.full_name} ${b.email} ${b.service_name}`.toLowerCase().includes(q))
      .slice(0, 8);
    const tickets = db.tickets
      .filter((t) => `${t.ticket_number} ${t.booking_code} ${t.guest_name} ${t.service_name}`.toLowerCase().includes(q))
      .slice(0, 8);
    const agents = db.agent_profiles
      .filter((a) => `${a.agent_code} ${a.agency_name} ${a.pic_name} ${a.email}`.toLowerCase().includes(q))
      .slice(0, 6);
    const guests = db.guest_profiles
      .filter((g) => `${g.full_name} ${g.email} ${g.whatsapp}`.toLowerCase().includes(q))
      .slice(0, 6);
    res.json({ bookings, tickets, agents, guests });
  });

  // =====================================
  // TRIP SCHEDULES & CAPACITY MANAGEMENT
  // =====================================
  app.get('/api/admin/schedules', requireAuth, requirePermission('manage_schedules'), (_req, res) => {
    const db = getDb();
    res.json({ schedules: db.trip_schedules });
  });

  app.post('/api/admin/schedules', requireAuth, requirePermission('manage_schedules'), (req: AuthedRequest, res) => {
    const db = getDb();
    const service = db.services.find((s) => s.id === Number(req.body.service_id) && !s.deleted_at);
    if (!service) {
      res.status(400).json({ error: 'Pilih produk trip yang valid.' });
      return;
    }
    const departureDate = String(req.body.departure_date || '').trim();
    const returnDate = String(req.body.return_date || departureDate).trim();
    const capacity = Math.max(1, Number(req.body.capacity || 10));
    if (!departureDate) {
      res.status(400).json({ error: 'Tanggal keberangkatan wajib diisi.' });
      return;
    }
    const now = new Date().toISOString();
    const schedule = {
      id: nextId(db.trip_schedules),
      service_id: service.id,
      service_name: service.name,
      schedule_code: generateSerialCode('SCH'),
      departure_date: departureDate,
      return_date: returnDate,
      meeting_point: String(req.body.meeting_point || 'Dermaga Pelabuhan Waisai').trim(),
      guide_name: String(req.body.guide_name || 'Tim Lapangan Waisai').trim(),
      adult_price_idr: Math.max(0, Number(req.body.adult_price_idr ?? service.price_idr ?? 1500000)),
      child_price_idr: Math.max(0, Number(req.body.child_price_idr ?? Math.round((service.price_idr || 1500000) * 0.75))),
      capacity,
      booked_seats: 0,
      status: 'open' as const,
      notes: String(req.body.notes || '').trim(),
      created_at: now,
      updated_at: now,
    };
    db.trip_schedules.unshift(schedule);
    logWithSnapshot(db, req, {
      action: 'SCHEDULE_CREATED',
      entity_type: 'trip_schedule',
      entity_id: schedule.schedule_code,
      details: `Membuat jadwal ${schedule.service_name} (${schedule.departure_date}, kuota ${schedule.capacity}).`,
    });
    saveDb(db);
    res.status(201).json({ schedule });
  });

  app.put('/api/admin/schedules/:id', requireAuth, requirePermission('manage_schedules'), (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const sched = db.trip_schedules.find((s) => s.id === id);
    if (!sched) {
      res.status(404).json({ error: 'Jadwal tidak ditemukan.' });
      return;
    }
    const newCapacity = req.body.capacity !== undefined ? Math.max(sched.booked_seats, Number(req.body.capacity)) : sched.capacity;
    sched.departure_date = String(req.body.departure_date ?? sched.departure_date);
    sched.return_date = String(req.body.return_date ?? sched.return_date);
    sched.meeting_point = String(req.body.meeting_point ?? sched.meeting_point);
    sched.guide_name = String(req.body.guide_name ?? sched.guide_name);
    sched.adult_price_idr = req.body.adult_price_idr !== undefined ? Number(req.body.adult_price_idr) : sched.adult_price_idr;
    sched.child_price_idr = req.body.child_price_idr !== undefined ? Number(req.body.child_price_idr) : sched.child_price_idr;
    sched.capacity = newCapacity;
    if (req.body.status) sched.status = req.body.status;
    else if (sched.booked_seats >= sched.capacity) sched.status = 'full';
    sched.notes = String(req.body.notes ?? sched.notes);
    sched.updated_at = new Date().toISOString();
    saveDb(db);
    res.json({ schedule: sched });
  });

  app.delete('/api/admin/schedules/:id', requireAuth, requirePermission('manage_schedules'), (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    db.trip_schedules = db.trip_schedules.filter((s) => s.id !== id);
    saveDb(db);
    res.json({ ok: true });
  });

  // =====================================
  // BOOKING APPROVALS & WORKFLOW
  // =====================================
  app.post('/api/admin/bookings/:id/reject', requireAuth, requirePermission('manage_bookings'), (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const reason = String(req.body.reason || '').trim();
    if (!reason) {
      res.status(400).json({ error: 'Alasan penolakan booking wajib diisi.' });
      return;
    }
    const db = getDb();
    const booking = db.bookings.find((b) => b.id === id && !b.deleted_at);
    if (!booking) {
      res.status(404).json({ error: 'Booking tidak ditemukan.' });
      return;
    }
    const before = { status: booking.status };
    booking.status = 'rejected';
    booking.rejection_reason = reason;
    booking.updated_at = new Date().toISOString();

    // Release seats if linked to schedule
    if (booking.schedule_id) {
      const sched = db.trip_schedules.find((s) => s.id === booking.schedule_id);
      if (sched) {
        sched.booked_seats = Math.max(0, sched.booked_seats - booking.guests_count);
        if (sched.status === 'full' && sched.booked_seats < sched.capacity) {
          sched.status = 'open';
        }
      }
    }
    syncAgentCommission(db, booking.id);

    if (booking.guest_user_id) {
      pushNotification(db, {
        recipient_user_id: booking.guest_user_id,
        recipient_role: 'guest',
        title: `Booking ${booking.booking_code} Ditolak`,
        message: `Mohon maaf, booking Anda ditolak dengan alasan: ${reason}`,
        category: 'booking',
      });
    }
    if (booking.agent_id) {
      const ag = db.agent_profiles.find((a) => a.id === booking.agent_id);
      if (ag) {
        pushNotification(db, {
          recipient_user_id: ag.user_id,
          recipient_role: 'agent',
          title: `Booking ${booking.booking_code} Ditolak`,
          message: `Alasan: ${reason}`,
          category: 'booking',
        });
      }
    }

    logWithSnapshot(db, req, {
      action: 'BOOKING_REJECTED',
      entity_type: 'booking',
      entity_id: booking.booking_code,
      details: `Booking ditolak: ${reason}`,
      before,
      after: { status: 'rejected', reason },
    });
    saveDb(db);
    res.json({ booking });
  });

  // =====================================
  // PAYMENTS LEDGER, VERIFICATION & REFUNDS
  // =====================================
  app.get('/api/admin/payments', requireAuth, requirePermission('manage_payments'), (_req, res) => {
    const db = getDb();
    res.json({ payments: db.payments, refunds: db.refunds });
  });

  app.post('/api/admin/payments/:id/verify', requireAuth, requirePermission('manage_payments'), (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const decision = req.body.decision as 'verified' | 'rejected';
    const note = String(req.body.note || '').trim();
    if (decision !== 'verified' && decision !== 'rejected') {
      res.status(400).json({ error: 'Keputusan verifikasi harus verified atau rejected.' });
      return;
    }

    const db = getDb();
    const payment = db.payments.find((p) => p.id === id);
    if (!payment) {
      res.status(404).json({ error: 'Transaksi pembayaran tidak ditemukan.' });
      return;
    }
    if (payment.is_locked && req.authUser!.role_slug !== 'super_admin') {
      res.status(400).json({ error: 'Transaksi yang sudah terverifikasi tidak dapat diubah langsung.' });
      return;
    }

    const now = new Date().toISOString();
    const before = { status: payment.status, amount: payment.amount };
    payment.status = decision;
    payment.verified_by_id = req.authUser!.id;
    payment.verified_by_name = req.authUser!.name;
    payment.verified_at = now;
    if (decision === 'verified') {
      payment.is_locked = true;
      payment.rejection_note = '';
    } else {
      payment.rejection_note = note || 'Bukti transfer tidak sesuai atau belum masuk mutasi.';
    }
    payment.updated_at = now;

    syncBookingPaymentLedger(db, payment.booking_id);
    syncAgentCommission(db, payment.booking_id);

    const booking = db.bookings.find((b) => b.id === payment.booking_id);
    if (booking?.guest_user_id) {
      pushNotification(db, {
        recipient_user_id: booking.guest_user_id,
        recipient_role: 'guest',
        title: decision === 'verified' ? 'Pembayaran Diverifikasi' : 'Pembayaran Ditolak',
        message:
          decision === 'verified'
            ? `Pembayaran ${payment.payment_code} senilai Rp${payment.amount.toLocaleString('id-ID')} telah diverifikasi.`
            : `Pembayaran ${payment.payment_code} ditolak: ${payment.rejection_note}`,
        category: 'payment',
      });
    }
    if (booking?.agent_id) {
      const ag = db.agent_profiles.find((a) => a.id === booking.agent_id);
      if (ag) {
        pushNotification(db, {
          recipient_user_id: ag.user_id,
          recipient_role: 'agent',
          title: decision === 'verified' ? 'Pembayaran Tamu Diverifikasi' : 'Pembayaran Tamu Ditolak',
          message: `Booking ${booking.booking_code}: ${payment.payment_code} (${decision}).`,
          category: 'payment',
        });
      }
    }

    logWithSnapshot(db, req, {
      action: decision === 'verified' ? 'PAYMENT_VERIFIED' : 'PAYMENT_REJECTED',
      entity_type: 'payment',
      entity_id: payment.payment_code,
      details: `${decision === 'verified' ? 'Memverifikasi' : 'Menolak'} transaksi ${payment.payment_code} Rp${payment.amount.toLocaleString('id-ID')}.`,
      before,
      after: { status: payment.status, note },
    });

    saveDb(db);
    res.json({ payment, booking });
  });

  // Recorded correction for already-verified transaction (strict audit trail)
  app.post('/api/admin/payments/:id/correct', requireAuth, requirePermission('manage_payments'), (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const correctedAmount = Number(req.body.amount);
    const correctionNote = String(req.body.correction_note || '').trim();
    if (!Number.isFinite(correctedAmount) || correctedAmount <= 0 || correctionNote.length < 5) {
      res.status(400).json({ error: 'Nominal koreksi valid dan catatan alasan koreksi (min 5 karakter) wajib diisi.' });
      return;
    }
    const db = getDb();
    const payment = db.payments.find((p) => p.id === id);
    if (!payment) {
      res.status(404).json({ error: 'Transaksi tidak ditemukan.' });
      return;
    }
    const before = { amount: payment.amount, correction_note: payment.correction_note };
    payment.amount = Math.round(correctedAmount);
    payment.correction_note = `${correctionNote} (oleh ${req.authUser!.name})`;
    payment.updated_at = new Date().toISOString();
    syncBookingPaymentLedger(db, payment.booking_id);
    syncAgentCommission(db, payment.booking_id);

    logWithSnapshot(db, req, {
      action: 'PAYMENT_CORRECTED',
      entity_type: 'payment',
      entity_id: payment.payment_code,
      details: `Koreksi nominal transaksi dari Rp${before.amount} menjadi Rp${payment.amount}. Alasan: ${correctionNote}`,
      before,
      after: { amount: payment.amount, correction_note: payment.correction_note },
    });
    saveDb(db);
    res.json({ payment });
  });

  // Super Admin Full Edit & Delete Payment
  app.put('/api/admin/payments/:id', requireAuth, requireSuperAdmin, (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const payment = db.payments.find((p) => p.id === id);
    if (!payment) {
      res.status(404).json({ error: 'Transaksi pembayaran tidak ditemukan.' });
      return;
    }

    const nextAmount = req.body.amount !== undefined ? Number(req.body.amount) : payment.amount;
    if (!Number.isFinite(nextAmount) || nextAmount <= 0) {
      res.status(400).json({ error: 'Nominal pembayaran harus lebih dari 0.' });
      return;
    }
    const nextKind = req.body.payment_kind as PaymentKind | undefined;
    if (nextKind && !['dp', 'settlement', 'full'].includes(nextKind)) {
      res.status(400).json({ error: 'Jenis pembayaran tidak valid.' });
      return;
    }
    const nextStatus = req.body.status as 'awaiting_verification' | 'verified' | 'rejected' | undefined;
    if (nextStatus && !['awaiting_verification', 'verified', 'rejected'].includes(nextStatus)) {
      res.status(400).json({ error: 'Status pembayaran tidak valid.' });
      return;
    }

    const before = {
      amount: payment.amount,
      payment_kind: payment.payment_kind,
      status: payment.status,
      sender_name: payment.sender_name,
      bank_method: payment.bank_method,
      transfer_date: payment.transfer_date,
    };

    payment.amount = Math.round(nextAmount);
    if (nextKind) payment.payment_kind = nextKind;
    if (nextStatus) {
      payment.status = nextStatus;
      if (nextStatus === 'verified') {
        payment.is_locked = true;
        payment.verified_by_id = payment.verified_by_id || req.authUser!.id;
        payment.verified_by_name = payment.verified_by_name || req.authUser!.name;
        payment.verified_at = payment.verified_at || new Date().toISOString();
      } else if (nextStatus === 'awaiting_verification') {
        payment.is_locked = false;
      }
    }
    if (req.body.transfer_date !== undefined) payment.transfer_date = String(req.body.transfer_date).trim();
    if (req.body.sender_name !== undefined) payment.sender_name = String(req.body.sender_name).trim();
    if (req.body.bank_method !== undefined) payment.bank_method = String(req.body.bank_method).trim();
    if (req.body.proof_url !== undefined) payment.proof_url = String(req.body.proof_url).trim();
    if (req.body.rejection_note !== undefined) payment.rejection_note = String(req.body.rejection_note).trim();
    if (req.body.correction_note !== undefined) payment.correction_note = String(req.body.correction_note).trim();
    payment.updated_at = new Date().toISOString();

    syncBookingPaymentLedger(db, payment.booking_id);
    syncAgentCommission(db, payment.booking_id);

    logWithSnapshot(db, req, {
      action: 'PAYMENT_SUPERADMIN_EDITED',
      entity_type: 'payment',
      entity_id: payment.payment_code,
      details: `Super Admin memperbarui transaksi ${payment.payment_code} (${formatAmountText(payment.amount)}).`,
      before,
      after: {
        amount: payment.amount,
        payment_kind: payment.payment_kind,
        status: payment.status,
        sender_name: payment.sender_name,
        bank_method: payment.bank_method,
        transfer_date: payment.transfer_date,
      },
    });
    saveDb(db);
    res.json({ payment });
  });

  app.delete('/api/admin/payments/:id', requireAuth, requireSuperAdmin, (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const idx = db.payments.findIndex((p) => p.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Transaksi pembayaran tidak ditemukan.' });
      return;
    }
    const [removed] = db.payments.splice(idx, 1);
    syncBookingPaymentLedger(db, removed.booking_id);
    syncAgentCommission(db, removed.booking_id);

    logWithSnapshot(db, req, {
      action: 'PAYMENT_SUPERADMIN_DELETED',
      entity_type: 'payment',
      entity_id: removed.payment_code,
      details: `Super Admin menghapus transaksi ${removed.payment_code} (${removed.booking_code}) senilai ${formatAmountText(removed.amount)}.`,
      before: removed,
    });
    saveDb(db);
    res.json({ ok: true });
  });

  // Refunds
  app.post('/api/admin/refunds', requireAuth, requirePermission('manage_payments'), (req: AuthedRequest, res) => {
    const db = getDb();
    const bookingId = Number(req.body.booking_id);
    const amount = Number(req.body.amount);
    const reason = String(req.body.reason || '').trim();
    const bankDest = String(req.body.bank_destination || '').trim();
    const booking = db.bookings.find((b) => b.id === bookingId && !b.deleted_at);
    if (!booking) {
      res.status(404).json({ error: 'Booking tidak ditemukan.' });
      return;
    }
    if (!Number.isFinite(amount) || amount <= 0 || !reason || !bankDest) {
      res.status(400).json({ error: 'Nominal refund, alasan, dan rekening tujuan wajib diisi.' });
      return;
    }
    const now = new Date().toISOString();
    const refund = {
      id: nextId(db.refunds),
      refund_code: generateSerialCode('RFD'),
      booking_id: booking.id,
      booking_code: booking.booking_code,
      customer_name: booking.full_name,
      amount: Math.round(amount),
      reason,
      bank_destination: bankDest,
      status: 'processing' as const,
      proof_url: String(req.body.proof_url || ''),
      processed_by_name: req.authUser!.name,
      created_at: now,
      updated_at: now,
    };
    db.refunds.unshift(refund);
    syncBookingPaymentLedger(db, booking.id);
    logWithSnapshot(db, req, {
      action: 'REFUND_CREATED',
      entity_type: 'refund',
      entity_id: refund.refund_code,
      details: `Pengajuan refund ${booking.booking_code} senilai Rp${refund.amount.toLocaleString('id-ID')}.`,
    });
    saveDb(db);
    res.status(201).json({ refund });
  });

  app.patch('/api/admin/refunds/:id', requireAuth, requirePermission('manage_payments'), (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const refund = db.refunds.find((r) => r.id === id);
    if (!refund) {
      res.status(404).json({ error: 'Data refund tidak ditemukan.' });
      return;
    }
    if (req.body.status) refund.status = req.body.status;
    if (req.body.proof_url) refund.proof_url = String(req.body.proof_url);
    if (refund.status === 'completed') {
      refund.processed_at = new Date().toISOString();
    }
    refund.updated_at = new Date().toISOString();
    syncBookingPaymentLedger(db, refund.booking_id);
    logWithSnapshot(db, req, {
      action: 'REFUND_UPDATED',
      entity_type: 'refund',
      entity_id: refund.refund_code,
      details: `Status refund diubah menjadi ${refund.status}.`,
    });
    saveDb(db);
    res.json({ refund });
  });

  app.put('/api/admin/refunds/:id', requireAuth, requireSuperAdmin, (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const refund = db.refunds.find((r) => r.id === id);
    if (!refund) {
      res.status(404).json({ error: 'Data refund tidak ditemukan.' });
      return;
    }
    const nextAmount = req.body.amount !== undefined ? Number(req.body.amount) : refund.amount;
    if (!Number.isFinite(nextAmount) || nextAmount <= 0) {
      res.status(400).json({ error: 'Nominal refund harus lebih dari 0.' });
      return;
    }
    const nextStatus = req.body.status as 'processing' | 'completed' | 'rejected' | undefined;
    if (nextStatus && !['processing', 'completed', 'rejected'].includes(nextStatus)) {
      res.status(400).json({ error: 'Status refund tidak valid.' });
      return;
    }

    const before = { ...refund };
    refund.amount = Math.round(nextAmount);
    if (req.body.reason !== undefined) refund.reason = String(req.body.reason).trim();
    if (req.body.bank_destination !== undefined) refund.bank_destination = String(req.body.bank_destination).trim();
    if (req.body.proof_url !== undefined) refund.proof_url = String(req.body.proof_url).trim();
    if (nextStatus) {
      refund.status = nextStatus;
      if (nextStatus === 'completed') {
        refund.processed_at = refund.processed_at || new Date().toISOString();
      }
    }
    refund.updated_at = new Date().toISOString();
    syncBookingPaymentLedger(db, refund.booking_id);

    logWithSnapshot(db, req, {
      action: 'REFUND_SUPERADMIN_EDITED',
      entity_type: 'refund',
      entity_id: refund.refund_code,
      details: `Super Admin memperbarui refund ${refund.refund_code}.`,
      before,
      after: refund,
    });
    saveDb(db);
    res.json({ refund });
  });

  app.delete('/api/admin/refunds/:id', requireAuth, requireSuperAdmin, (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const idx = db.refunds.findIndex((r) => r.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Data refund tidak ditemukan.' });
      return;
    }
    const [removed] = db.refunds.splice(idx, 1);
    syncBookingPaymentLedger(db, removed.booking_id);
    logWithSnapshot(db, req, {
      action: 'REFUND_SUPERADMIN_DELETED',
      entity_type: 'refund',
      entity_id: removed.refund_code,
      details: `Super Admin menghapus refund ${removed.refund_code} (${removed.booking_code}).`,
      before: removed,
    });
    saveDb(db);
    res.json({ ok: true });
  });

  // =====================================
  // E-TICKETS & QR VERIFICATION
  // =====================================
  app.get('/api/admin/tickets', requireAuth, requirePermission('manage_tickets'), (_req, res) => {
    const db = getDb();
    res.json({ tickets: db.tickets, checkins: db.ticket_checkins });
  });

  app.post('/api/admin/tickets/issue', requireAuth, requirePermission('manage_tickets'), (req: AuthedRequest, res) => {
    const bookingId = Number(req.body.booking_id);
    const db = getDb();
    const booking = db.bookings.find((b) => b.id === bookingId && !b.deleted_at);
    if (!booking) {
      res.status(404).json({ error: 'Booking tidak ditemukan.' });
      return;
    }
    const check = canIssueETicket(booking);
    if (!check.allowed) {
      res.status(400).json({ error: check.reason });
      return;
    }
    const existing = db.tickets.find((t) => t.booking_id === booking.id);
    if (existing) {
      res.json({ ticket: existing, already_exists: true });
      return;
    }

    const schedule = booking.schedule_id ? db.trip_schedules.find((s) => s.id === booking.schedule_id) : undefined;
    const now = new Date().toISOString();
    const ticketNumber = generateSerialCode('TKT-TP');
    const participantNames =
      booking.participants && booking.participants.length > 0
        ? booking.participants.map((p) => p.full_name)
        : [booking.full_name];

    const ticket = {
      id: nextId(db.tickets),
      ticket_number: ticketNumber,
      booking_id: booking.id,
      booking_code: booking.booking_code,
      service_name: booking.service_name,
      guest_name: booking.full_name,
      guest_email: booking.email,
      guest_phone: booking.whatsapp,
      departure_date: booking.arrival_date,
      return_date: booking.departure_date,
      guests_count: booking.guests_count,
      participant_names: participantNames,
      payment_status: booking.payment_status,
      status: 'valid' as TicketStatus,
      qr_payload: `TRAVELERSPAPUA|${ticketNumber}|${booking.booking_code}|${booking.arrival_date}`,
      meeting_point: String(req.body.meeting_point || schedule?.meeting_point || 'Dermaga Pelabuhan Waisai').trim(),
      admin_contact: String(req.body.admin_contact || `${db.website_settings.whatsapp_number} (${req.authUser!.name})`).trim(),
      terms: String(req.body.terms || db.website_settings.ticket_terms || 'Bawa KTP/Paspor & Kartu BLUD saat check-in.').trim(),
      issued_by_name: req.authUser!.name,
      issued_at: now,
      sent_to_guest_at: now,
      created_at: now,
      updated_at: now,
    };

    db.tickets.unshift(ticket);
    if (booking.guest_user_id) {
      pushNotification(db, {
        recipient_user_id: booking.guest_user_id,
        recipient_role: 'guest',
        title: 'E-Ticket Anda Telah Terbit',
        message: `Tiket ${ticket.ticket_number} untuk ${booking.service_name} telah aktif di dashboard Anda.`,
        category: 'ticket',
        link_tab: 'tickets',
      });
    }
    if (booking.agent_id) {
      const ag = db.agent_profiles.find((a) => a.id === booking.agent_id);
      if (ag) {
        pushNotification(db, {
          recipient_user_id: ag.user_id,
          recipient_role: 'agent',
          title: `E-Ticket Terbit (${booking.booking_code})`,
          message: `E-Ticket ${ticket.ticket_number} untuk tamu ${booking.full_name} sudah tersedia.`,
          category: 'ticket',
          link_tab: 'tickets',
        });
      }
    }

    logWithSnapshot(db, req, {
      action: 'ETICKET_ISSUED',
      entity_type: 'ticket',
      entity_id: ticket.ticket_number,
      details: `Menerbitkan E-Ticket ${ticket.ticket_number} untuk booking ${booking.booking_code}.`,
    });
    saveDb(db);
    res.status(201).json({ ticket });
  });

  app.patch('/api/admin/tickets/:id/status', requireAuth, requirePermission('manage_tickets'), (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const status = req.body.status as TicketStatus;
    if (!['valid', 'used', 'cancelled', 'invalid'].includes(status)) {
      res.status(400).json({ error: 'Status tiket tidak valid.' });
      return;
    }
    const db = getDb();
    const ticket = db.tickets.find((t) => t.id === id);
    if (!ticket) {
      res.status(404).json({ error: 'Tiket tidak ditemukan.' });
      return;
    }
    ticket.status = status;
    ticket.updated_at = new Date().toISOString();
    logWithSnapshot(db, req, {
      action: 'ETICKET_STATUS_UPDATED',
      entity_type: 'ticket',
      entity_id: ticket.ticket_number,
      details: `Mengubah status tiket menjadi ${status}.`,
    });
    saveDb(db);
    res.json({ ticket });
  });

  app.put('/api/admin/tickets/:id', requireAuth, requireSuperAdmin, (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const ticket = db.tickets.find((t) => t.id === id);
    if (!ticket) {
      res.status(404).json({ error: 'E-Ticket tidak ditemukan.' });
      return;
    }
    const nextStatus = req.body.status as TicketStatus | undefined;
    if (nextStatus && !['valid', 'used', 'cancelled', 'invalid'].includes(nextStatus)) {
      res.status(400).json({ error: 'Status E-Ticket tidak valid.' });
      return;
    }
    const nextGuestsCount = req.body.guests_count !== undefined ? Number(req.body.guests_count) : ticket.guests_count;
    if (!Number.isFinite(nextGuestsCount) || nextGuestsCount < 1) {
      res.status(400).json({ error: 'Jumlah peserta minimal 1 orang.' });
      return;
    }

    const before = { ...ticket };
    if (req.body.service_name !== undefined) ticket.service_name = String(req.body.service_name).trim();
    if (req.body.guest_name !== undefined) ticket.guest_name = String(req.body.guest_name).trim();
    if (req.body.guest_email !== undefined) ticket.guest_email = String(req.body.guest_email).trim();
    if (req.body.guest_phone !== undefined) ticket.guest_phone = String(req.body.guest_phone).trim();
    if (req.body.departure_date !== undefined) ticket.departure_date = String(req.body.departure_date).trim();
    if (req.body.return_date !== undefined) ticket.return_date = String(req.body.return_date).trim();
    ticket.guests_count = Math.round(nextGuestsCount);
    if (Array.isArray(req.body.participant_names)) {
      ticket.participant_names = req.body.participant_names
        .map((n: unknown) => String(n).trim())
        .filter(Boolean);
    }
    if (nextStatus) ticket.status = nextStatus;
    if (req.body.meeting_point !== undefined) ticket.meeting_point = String(req.body.meeting_point).trim();
    if (req.body.admin_contact !== undefined) ticket.admin_contact = String(req.body.admin_contact).trim();
    if (req.body.terms !== undefined) ticket.terms = String(req.body.terms).trim();
    ticket.qr_payload = `TRAVELERSPAPUA|${ticket.ticket_number}|${ticket.booking_code}|${ticket.departure_date}`;
    ticket.updated_at = new Date().toISOString();

    logWithSnapshot(db, req, {
      action: 'ETICKET_SUPERADMIN_EDITED',
      entity_type: 'ticket',
      entity_id: ticket.ticket_number,
      details: `Super Admin memperbarui E-Ticket ${ticket.ticket_number} (${ticket.guest_name}).`,
      before,
      after: ticket,
    });
    saveDb(db);
    res.json({ ticket });
  });

  app.delete('/api/admin/tickets/:id', requireAuth, requireSuperAdmin, (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const idx = db.tickets.findIndex((t) => t.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'E-Ticket tidak ditemukan.' });
      return;
    }
    const [removed] = db.tickets.splice(idx, 1);
    db.ticket_checkins = db.ticket_checkins.filter((c) => c.ticket_id !== id);
    logWithSnapshot(db, req, {
      action: 'ETICKET_SUPERADMIN_DELETED',
      entity_type: 'ticket',
      entity_id: removed.ticket_number,
      details: `Super Admin menghapus E-Ticket ${removed.ticket_number} (${removed.booking_code}).`,
      before: removed,
    });
    saveDb(db);
    res.json({ ok: true });
  });

  app.post('/api/admin/tickets/verify-qr', requireAuth, requirePermission('manage_tickets'), (req: AuthedRequest, res) => {
    const rawCode = String(req.body.code || '').trim();
    const extracted = rawCode.includes('|') ? rawCode.split('|')[1] || rawCode : rawCode;
    const db = getDb();
    const ticket = db.tickets.find(
      (t) => t.ticket_number.toUpperCase() === extracted.toUpperCase() || t.booking_code.toUpperCase() === extracted.toUpperCase()
    );
    const evalRes = evaluateTicketScan(ticket);
    if (!ticket) {
      res.status(404).json(evalRes);
      return;
    }
    if (evalRes.valid && req.body.mark_used !== false) {
      const now = new Date().toISOString();
      ticket.status = 'used';
      ticket.checked_in_at = now;
      ticket.checked_in_by = req.authUser!.name;
      ticket.updated_at = now;
      db.ticket_checkins.unshift({
        id: nextId(db.ticket_checkins),
        ticket_id: ticket.id,
        ticket_number: ticket.ticket_number,
        checked_by_user_id: req.authUser!.id,
        checked_by_name: req.authUser!.name,
        location_note: String(req.body.location_note || ticket.meeting_point),
        status: 'checked_in',
        checked_at: now,
      });
      logWithSnapshot(db, req, {
        action: 'ETICKET_CHECKIN',
        entity_type: 'ticket',
        entity_id: ticket.ticket_number,
        details: `Check-in QR berhasil untuk ${ticket.guest_name} (${ticket.guests_count} peserta).`,
      });
      saveDb(db);
    }
    res.json({ ...evalRes, ticket });
  });

  // =====================================
  // AGENTS & COMMISSIONS (SUPER ADMIN)
  // =====================================
  app.get('/api/admin/agents', requireAuth, (req: AuthedRequest, res) => {
    if (req.authUser!.role_slug !== 'super_admin' && !req.authUser!.permissions.includes('manage_agents')) {
      res.status(403).json({ error: 'Akses ditolak.' });
      return;
    }
    const db = getDb();
    res.json({
      agents: db.agent_profiles,
      guests: db.guest_profiles,
      commissions: db.commissions,
      payouts: db.commission_payouts,
    });
  });

  app.patch('/api/admin/agents/:id/verify', requireAuth, requireSuperAdmin, (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const status = req.body.status as AgentVerificationStatus;
    if (!['approved', 'rejected', 'suspended', 'pending'].includes(status)) {
      res.status(400).json({ error: 'Status verifikasi agent tidak valid.' });
      return;
    }
    const db = getDb();
    const agent = db.agent_profiles.find((a) => a.id === id);
    if (!agent) {
      res.status(404).json({ error: 'Agent tidak ditemukan.' });
      return;
    }
    const now = new Date().toISOString();
    agent.verification_status = status;
    agent.verified_by = req.authUser!.name;
    agent.verified_at = now;
    agent.rejection_reason = status === 'rejected' || status === 'suspended' ? String(req.body.reason || '') : undefined;
    agent.updated_at = now;

    const user = db.users.find((u) => u.id === agent.user_id);
    if (user) {
      user.is_active = status === 'approved';
      user.updated_at = now;
      if (!user.is_active) destroyUserSessions(user.id);
    }

    pushNotification(db, {
      recipient_user_id: agent.user_id,
      recipient_role: 'agent',
      title: status === 'approved' ? 'Akun Agent Disetujui' : 'Pembaruan Status Akun Agent',
      message:
        status === 'approved'
          ? 'Selamat! Akun Agent Anda telah diverifikasi Super Admin dan siap menerima booking.'
          : `Status akun Agent Anda diubah menjadi: ${status}.`,
      category: 'agent',
    });

    logWithSnapshot(db, req, {
      action: 'AGENT_VERIFICATION_UPDATED',
      entity_type: 'agent',
      entity_id: agent.agent_code,
      details: `Status agent ${agent.agency_name} diubah menjadi ${status}.`,
    });
    saveDb(db);
    res.json({ agent });
  });

  app.patch('/api/admin/agents/:id/commission', requireAuth, requireSuperAdmin, (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const agent = db.agent_profiles.find((a) => a.id === id);
    if (!agent) {
      res.status(404).json({ error: 'Agent tidak ditemukan.' });
      return;
    }
    const before = { commission_type: agent.commission_type, commission_rate: agent.commission_rate };
    if (req.body.commission_type === 'percentage' || req.body.commission_type === 'fixed_per_guest') {
      agent.commission_type = req.body.commission_type;
    }
    if (req.body.commission_rate !== undefined && Number(req.body.commission_rate) >= 0) {
      agent.commission_rate = Number(req.body.commission_rate);
    }
    agent.updated_at = new Date().toISOString();
    logWithSnapshot(db, req, {
      action: 'AGENT_COMMISSION_UPDATED',
      entity_type: 'agent',
      entity_id: agent.agent_code,
      details: `Mengatur tarif komisi ${agent.agency_name} menjadi ${agent.commission_rate} (${agent.commission_type}).`,
      before,
      after: { commission_type: agent.commission_type, commission_rate: agent.commission_rate },
    });
    saveDb(db);
    res.json({ agent });
  });

  app.post('/api/admin/commissions/payout', requireAuth, requireSuperAdmin, (req: AuthedRequest, res) => {
    const db = getDb();
    const agentId = Number(req.body.agent_id);
    const commissionIds: number[] = Array.isArray(req.body.commission_ids) ? req.body.commission_ids.map(Number) : [];
    const agent = db.agent_profiles.find((a) => a.id === agentId);
    if (!agent) {
      res.status(404).json({ error: 'Agent tidak ditemukan.' });
      return;
    }
    const targets = db.commissions.filter(
      (c) => c.agent_id === agentId && c.status === 'eligible' && (commissionIds.length === 0 || commissionIds.includes(c.id))
    );
    if (targets.length === 0) {
      res.status(400).json({ error: 'Tidak ada komisi eligible yang dapat dibayarkan untuk agent ini.' });
      return;
    }
    const totalAmount = targets.reduce((s, c) => s + c.commission_amount, 0);
    const now = new Date().toISOString();
    const payout = {
      id: nextId(db.commission_payouts),
      payout_code: generateSerialCode('PAYCOM'),
      agent_id: agent.id,
      agent_name: agent.agency_name,
      commission_ids: targets.map((t) => t.id),
      total_amount: totalAmount,
      bank_name: agent.bank_name,
      bank_account_number: agent.bank_account_number,
      bank_account_holder: agent.bank_account_holder,
      transfer_date: String(req.body.transfer_date || now.slice(0, 10)),
      proof_url: String(req.body.proof_url || ''),
      paid_by_name: req.authUser!.name,
      notes: String(req.body.notes || 'Pembayaran komisi partner agent').trim(),
      created_at: now,
    };
    db.commission_payouts.unshift(payout);
    for (const c of targets) {
      c.status = 'paid';
      c.payout_id = payout.id;
      c.updated_at = now;
    }

    pushNotification(db, {
      recipient_user_id: agent.user_id,
      recipient_role: 'agent',
      title: 'Komisi Telah Dibayarkan',
      message: `Pencairan komisi ${payout.payout_code} senilai Rp${totalAmount.toLocaleString('id-ID')} dikirim ke ${agent.bank_name} (${agent.bank_account_number}).`,
      category: 'commission',
      link_tab: 'commissions',
    });

    logWithSnapshot(db, req, {
      action: 'COMMISSION_PAID',
      entity_type: 'commission_payout',
      entity_id: payout.payout_code,
      details: `Membayar komisi ${agent.agency_name} total Rp${totalAmount.toLocaleString('id-ID')}.`,
    });
    saveDb(db);
    res.status(201).json({ payout });
  });

  app.put('/api/admin/commissions/:id', requireAuth, requireSuperAdmin, (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const commission = db.commissions.find((c) => c.id === id);
    if (!commission) {
      res.status(404).json({ error: 'Data komisi tidak ditemukan.' });
      return;
    }
    const nextStatus = req.body.status as CommissionStatus | undefined;
    if (nextStatus && !['pending', 'eligible', 'paid', 'cancelled'].includes(nextStatus)) {
      res.status(400).json({ error: 'Status komisi tidak valid.' });
      return;
    }
    const nextAmount =
      req.body.commission_amount !== undefined ? Number(req.body.commission_amount) : commission.commission_amount;
    const nextBookingTotal =
      req.body.booking_total !== undefined ? Number(req.body.booking_total) : commission.booking_total;
    const nextGuests =
      req.body.guests_count !== undefined ? Number(req.body.guests_count) : commission.guests_count;
    const nextRate = req.body.rate_applied !== undefined ? Number(req.body.rate_applied) : commission.rate_applied;

    if (
      !Number.isFinite(nextAmount) ||
      nextAmount < 0 ||
      !Number.isFinite(nextBookingTotal) ||
      nextBookingTotal < 0 ||
      !Number.isFinite(nextGuests) ||
      nextGuests < 1 ||
      !Number.isFinite(nextRate) ||
      nextRate < 0
    ) {
      res.status(400).json({ error: 'Nilai komisi, tarif, total booking, dan peserta harus valid.' });
      return;
    }

    const before = { ...commission };
    if (req.body.service_name !== undefined) commission.service_name = String(req.body.service_name).trim();
    if (req.body.commission_type === 'percentage' || req.body.commission_type === 'fixed_per_guest') {
      commission.commission_type = req.body.commission_type;
    }
    commission.guests_count = Math.round(nextGuests);
    commission.booking_total = Math.round(nextBookingTotal);
    commission.rate_applied = nextRate;
    commission.commission_amount = Math.round(nextAmount);
    if (nextStatus) {
      commission.status = nextStatus;
      if (nextStatus !== 'paid') {
        commission.payout_id = null;
      }
    }
    commission.updated_at = new Date().toISOString();

    logWithSnapshot(db, req, {
      action: 'COMMISSION_SUPERADMIN_EDITED',
      entity_type: 'commission',
      entity_id: commission.commission_code,
      details: `Super Admin memperbarui komisi ${commission.commission_code}.`,
      before,
      after: commission,
    });
    saveDb(db);
    res.json({ commission });
  });

  app.delete('/api/admin/commissions/:id', requireAuth, requireSuperAdmin, (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const idx = db.commissions.findIndex((c) => c.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Data komisi tidak ditemukan.' });
      return;
    }
    const [removed] = db.commissions.splice(idx, 1);
    for (const p of db.commission_payouts) {
      if (p.commission_ids.includes(id)) {
        p.commission_ids = p.commission_ids.filter((cid) => cid !== id);
      }
    }
    logWithSnapshot(db, req, {
      action: 'COMMISSION_SUPERADMIN_DELETED',
      entity_type: 'commission',
      entity_id: removed.commission_code,
      details: `Super Admin menghapus komisi ${removed.commission_code} (${removed.agent_name}).`,
      before: removed,
    });
    saveDb(db);
    res.json({ ok: true });
  });

  app.put('/api/admin/commission-payouts/:id', requireAuth, requireSuperAdmin, (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const payout = db.commission_payouts.find((p) => p.id === id);
    if (!payout) {
      res.status(404).json({ error: 'Data pencairan komisi tidak ditemukan.' });
      return;
    }
    const nextTotal = req.body.total_amount !== undefined ? Number(req.body.total_amount) : payout.total_amount;
    if (!Number.isFinite(nextTotal) || nextTotal <= 0) {
      res.status(400).json({ error: 'Nominal pencairan harus lebih dari 0.' });
      return;
    }
    const before = { ...payout };
    payout.total_amount = Math.round(nextTotal);
    if (req.body.bank_name !== undefined) payout.bank_name = String(req.body.bank_name).trim();
    if (req.body.bank_account_number !== undefined) payout.bank_account_number = String(req.body.bank_account_number).trim();
    if (req.body.bank_account_holder !== undefined) payout.bank_account_holder = String(req.body.bank_account_holder).trim();
    if (req.body.transfer_date !== undefined) payout.transfer_date = String(req.body.transfer_date).trim();
    if (req.body.proof_url !== undefined) payout.proof_url = String(req.body.proof_url).trim();
    if (req.body.notes !== undefined) payout.notes = String(req.body.notes).trim();

    logWithSnapshot(db, req, {
      action: 'COMMISSION_PAYOUT_SUPERADMIN_EDITED',
      entity_type: 'commission_payout',
      entity_id: payout.payout_code,
      details: `Super Admin memperbarui pencairan komisi ${payout.payout_code}.`,
      before,
      after: payout,
    });
    saveDb(db);
    res.json({ payout });
  });

  app.delete('/api/admin/commission-payouts/:id', requireAuth, requireSuperAdmin, (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const idx = db.commission_payouts.findIndex((p) => p.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Data pencairan komisi tidak ditemukan.' });
      return;
    }
    const [removed] = db.commission_payouts.splice(idx, 1);
    const now = new Date().toISOString();
    for (const c of db.commissions) {
      if (c.payout_id === id || removed.commission_ids.includes(c.id)) {
        c.status = 'eligible';
        c.payout_id = null;
        c.updated_at = now;
      }
    }
    logWithSnapshot(db, req, {
      action: 'COMMISSION_PAYOUT_SUPERADMIN_DELETED',
      entity_type: 'commission_payout',
      entity_id: removed.payout_code,
      details: `Super Admin menghapus pencairan komisi ${removed.payout_code} (${removed.agent_name}).`,
      before: removed,
    });
    saveDb(db);
    res.json({ ok: true });
  });

  // =====================================
  // EXPENSES & TRIP/ADMIN REPORTS APPROVALS
  // =====================================
  app.get('/api/admin/expenses', requireAuth, requirePermission('manage_expenses'), (_req, res) => {
    const db = getDb();
    res.json({ expenses: db.expenses });
  });

  app.post('/api/admin/expenses', requireAuth, requirePermission('manage_expenses'), (req: AuthedRequest, res) => {
    const db = getDb();
    const title = String(req.body.title || '').trim();
    const amount = Number(req.body.amount);
    if (!title || !Number.isFinite(amount) || amount <= 0) {
      res.status(400).json({ error: 'Judul pengeluaran dan nominal yang valid wajib diisi.' });
      return;
    }
    const now = new Date().toISOString();
    const isSuper = req.authUser!.role_slug === 'super_admin';
    const expense = {
      id: nextId(db.expenses),
      expense_code: generateSerialCode('EXP'),
      category: req.body.category || 'other',
      title,
      service_name: String(req.body.service_name || '').trim() || undefined,
      schedule_id: req.body.schedule_id ? Number(req.body.schedule_id) : null,
      expense_date: String(req.body.expense_date || now.slice(0, 10)),
      amount: Math.round(amount),
      receipt_url: String(req.body.receipt_url || ''),
      notes: String(req.body.notes || '').trim(),
      created_by_id: req.authUser!.id,
      created_by_name: req.authUser!.name,
      approval_status: (isSuper ? 'approved' : 'pending') as ApprovalStatus,
      approved_by_name: isSuper ? req.authUser!.name : undefined,
      created_at: now,
      updated_at: now,
    };
    db.expenses.unshift(expense);
    if (!isSuper) {
      pushNotification(db, {
        recipient_user_id: null,
        recipient_role: 'super_admin',
        title: 'Pengajuan Pengeluaran Baru',
        message: `${req.authUser!.name} mengajukan biaya ${title} (Rp${expense.amount.toLocaleString('id-ID')}).`,
        category: 'report',
        link_tab: 'approvals',
      });
    }
    logWithSnapshot(db, req, {
      action: 'EXPENSE_CREATED',
      entity_type: 'expense',
      entity_id: expense.expense_code,
      details: `Mencatat pengeluaran ${title} sebesar Rp${expense.amount.toLocaleString('id-ID')}.`,
    });
    saveDb(db);
    res.status(201).json({ expense });
  });

  app.patch('/api/admin/expenses/:id/approve', requireAuth, requireSuperAdmin, (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const status = req.body.status as ApprovalStatus;
    if (!['approved', 'rejected', 'revision_requested'].includes(status)) {
      res.status(400).json({ error: 'Status persetujuan tidak valid.' });
      return;
    }
    const db = getDb();
    const exp = db.expenses.find((e) => e.id === id);
    if (!exp) {
      res.status(404).json({ error: 'Pengeluaran tidak ditemukan.' });
      return;
    }
    exp.approval_status = status;
    exp.approved_by_name = req.authUser!.name;
    exp.approval_note = String(req.body.note || '').trim();
    exp.updated_at = new Date().toISOString();
    logWithSnapshot(db, req, {
      action: 'EXPENSE_REVIEWED',
      entity_type: 'expense',
      entity_id: exp.expense_code,
      details: `Pengeluaran ${exp.expense_code} di-${status} oleh Super Admin.`,
    });
    saveDb(db);
    res.json({ expense: exp });
  });

  app.put('/api/admin/expenses/:id', requireAuth, requireSuperAdmin, (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const exp = db.expenses.find((e) => e.id === id);
    if (!exp) {
      res.status(404).json({ error: 'Pengeluaran tidak ditemukan.' });
      return;
    }
    const title = req.body.title !== undefined ? String(req.body.title).trim() : exp.title;
    const amount = req.body.amount !== undefined ? Number(req.body.amount) : exp.amount;
    if (!title || !Number.isFinite(amount) || amount <= 0) {
      res.status(400).json({ error: 'Judul pengeluaran dan nominal valid wajib diisi.' });
      return;
    }
    const allowedCategories: ExpenseRecord['category'][] = [
      'boat_fuel',
      'homestay_partner',
      'guide_fee',
      'port_retribution',
      'marketing',
      'office',
      'other',
    ];
    if (req.body.category && !allowedCategories.includes(req.body.category)) {
      res.status(400).json({ error: 'Kategori pengeluaran tidak valid.' });
      return;
    }
    const nextApproval = req.body.approval_status as ApprovalStatus | undefined;
    if (nextApproval && !['pending', 'approved', 'rejected', 'revision_requested'].includes(nextApproval)) {
      res.status(400).json({ error: 'Status persetujuan pengeluaran tidak valid.' });
      return;
    }

    const before = { ...exp };
    exp.title = title;
    exp.amount = Math.round(amount);
    if (req.body.category) exp.category = req.body.category;
    if (req.body.service_name !== undefined) exp.service_name = String(req.body.service_name).trim() || undefined;
    if (req.body.expense_date !== undefined) exp.expense_date = String(req.body.expense_date).trim();
    if (req.body.receipt_url !== undefined) exp.receipt_url = String(req.body.receipt_url).trim();
    if (req.body.notes !== undefined) exp.notes = String(req.body.notes).trim();
    if (req.body.approval_note !== undefined) exp.approval_note = String(req.body.approval_note).trim();
    if (nextApproval) {
      exp.approval_status = nextApproval;
      if (nextApproval !== 'pending') {
        exp.approved_by_name = req.authUser!.name;
      }
    }
    exp.updated_at = new Date().toISOString();

    logWithSnapshot(db, req, {
      action: 'EXPENSE_SUPERADMIN_EDITED',
      entity_type: 'expense',
      entity_id: exp.expense_code,
      details: `Super Admin memperbarui pengeluaran ${exp.expense_code} (${exp.title}).`,
      before,
      after: exp,
    });
    saveDb(db);
    res.json({ expense: exp });
  });

  app.delete('/api/admin/expenses/:id', requireAuth, requireSuperAdmin, (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const idx = db.expenses.findIndex((e) => e.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Pengeluaran tidak ditemukan.' });
      return;
    }
    const [removed] = db.expenses.splice(idx, 1);
    logWithSnapshot(db, req, {
      action: 'EXPENSE_SUPERADMIN_DELETED',
      entity_type: 'expense',
      entity_id: removed.expense_code,
      details: `Super Admin menghapus pengeluaran ${removed.expense_code} (${removed.title}).`,
      before: removed,
    });
    saveDb(db);
    res.json({ ok: true });
  });

  app.get('/api/admin/reports', requireAuth, requirePermission('view_reports'), (_req, res) => {
    const db = getDb();
    res.json({ reports: db.trip_reports });
  });

  app.post('/api/admin/reports', requireAuth, requirePermission('view_reports'), (req: AuthedRequest, res) => {
    const db = getDb();
    const title = String(req.body.title || '').trim();
    const summaryNotes = String(req.body.summary_notes || '').trim();
    if (!title || !summaryNotes) {
      res.status(400).json({ error: 'Judul laporan dan ringkasan operasional wajib diisi.' });
      return;
    }
    const now = new Date().toISOString();
    const report = {
      id: nextId(db.trip_reports),
      report_code: generateSerialCode('RPT'),
      report_type: (req.body.report_type || 'trip') as 'trip' | 'booking' | 'financial' | 'agent',
      title,
      period_label: String(req.body.period_label || now.slice(0, 7)),
      service_name: String(req.body.service_name || '').trim() || undefined,
      departure_date: String(req.body.departure_date || '').trim() || undefined,
      guide_name: String(req.body.guide_name || '').trim() || undefined,
      total_participants: Number(req.body.total_participants || 0),
      total_bookings: Number(req.body.total_bookings || 0),
      total_revenue: Number(req.body.total_revenue || 0),
      total_expense: Number(req.body.total_expense || 0),
      execution_status: (req.body.execution_status || 'completed') as 'scheduled' | 'ongoing' | 'completed' | 'incident',
      summary_notes: summaryNotes,
      field_issues: String(req.body.field_issues || '').trim(),
      attachment_url: String(req.body.attachment_url || ''),
      created_by_id: req.authUser!.id,
      created_by_name: req.authUser!.name,
      approval_status: 'pending' as ApprovalStatus,
      is_locked: false,
      revision_history: [
        {
          version: 1,
          actor_name: req.authUser!.name,
          action: 'SUBMITTED',
          note: 'Laporan dikirim untuk persetujuan Super Admin.',
          timestamp: now,
        },
      ],
      created_at: now,
      updated_at: now,
    };
    db.trip_reports.unshift(report);
    pushNotification(db, {
      recipient_user_id: null,
      recipient_role: 'super_admin',
      title: 'Laporan Admin Baru Menunggu Review',
      message: `${req.authUser!.name} mengirim laporan "${report.title}" (${report.report_code}).`,
      category: 'report',
      link_tab: 'approvals',
    });
    logWithSnapshot(db, req, {
      action: 'REPORT_SUBMITTED',
      entity_type: 'trip_report',
      entity_id: report.report_code,
      details: `Mengirim laporan ${report.title} untuk persetujuan Super Admin.`,
    });
    saveDb(db);
    res.status(201).json({ report });
  });

  app.put('/api/admin/reports/:id', requireAuth, requirePermission('view_reports'), (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const report = db.trip_reports.find((r) => r.id === id);
    if (!report) {
      res.status(404).json({ error: 'Laporan tidak ditemukan.' });
      return;
    }
    const isSuper = req.authUser!.role_slug === 'super_admin';
    if (report.is_locked && !isSuper) {
      res.status(403).json({
        error: 'Laporan yang sudah disetujui terkunci. Perubahan hanya diizinkan oleh Super Admin.',
      });
      return;
    }
    const now = new Date().toISOString();
    const before = {
      title: report.title,
      report_type: report.report_type,
      period_label: report.period_label,
      total_revenue: report.total_revenue,
      total_expense: report.total_expense,
      approval_status: report.approval_status,
      is_locked: report.is_locked,
    };

    if (req.body.report_type && ['trip', 'booking', 'financial', 'agent'].includes(req.body.report_type)) {
      report.report_type = req.body.report_type as TripReport['report_type'];
    }
    if (req.body.title !== undefined && String(req.body.title).trim()) {
      report.title = String(req.body.title).trim();
    }
    if (req.body.period_label !== undefined) report.period_label = String(req.body.period_label).trim();
    if (req.body.service_name !== undefined) report.service_name = String(req.body.service_name).trim() || undefined;
    if (req.body.departure_date !== undefined) report.departure_date = String(req.body.departure_date).trim() || undefined;
    if (req.body.guide_name !== undefined) report.guide_name = String(req.body.guide_name).trim() || undefined;
    if (req.body.total_participants !== undefined) {
      report.total_participants = Math.max(0, Number(req.body.total_participants) || 0);
    }
    if (req.body.total_bookings !== undefined) {
      report.total_bookings = Math.max(0, Number(req.body.total_bookings) || 0);
    }
    if (req.body.total_revenue !== undefined) {
      report.total_revenue = Math.max(0, Number(req.body.total_revenue) || 0);
    }
    if (req.body.total_expense !== undefined) {
      report.total_expense = Math.max(0, Number(req.body.total_expense) || 0);
    }
    if (req.body.execution_status && ['scheduled', 'ongoing', 'completed', 'incident'].includes(req.body.execution_status)) {
      report.execution_status = req.body.execution_status as TripReport['execution_status'];
    }
    if (req.body.summary_notes !== undefined && String(req.body.summary_notes).trim()) {
      report.summary_notes = String(req.body.summary_notes).trim();
    }
    if (req.body.field_issues !== undefined) report.field_issues = String(req.body.field_issues).trim();
    if (req.body.attachment_url !== undefined) report.attachment_url = String(req.body.attachment_url).trim();

    if (isSuper) {
      if (req.body.approval_status && ['pending', 'approved', 'rejected', 'revision_requested'].includes(req.body.approval_status)) {
        report.approval_status = req.body.approval_status as ApprovalStatus;
        report.is_locked = req.body.is_locked !== undefined ? Boolean(req.body.is_locked) : report.approval_status === 'approved';
      } else if (req.body.is_locked !== undefined) {
        report.is_locked = Boolean(req.body.is_locked);
      }
      if (req.body.review_note !== undefined) report.review_note = String(req.body.review_note).trim();
    } else {
      report.approval_status = 'pending';
    }

    report.updated_at = now;
    report.revision_history.push({
      version: report.revision_history.length + 1,
      actor_name: req.authUser!.name,
      action: isSuper ? 'SUPERADMIN_EDITED' : 'REVISED_RESUBMITTED',
      note: String(req.body.revision_note || (isSuper ? 'Diperbarui oleh Super Admin.' : 'Revisi laporan dikirim ulang.')),
      timestamp: now,
    });
    logWithSnapshot(db, req, {
      action: isSuper ? 'REPORT_SUPERADMIN_EDITED' : 'REPORT_RESUBMITTED',
      entity_type: 'trip_report',
      entity_id: report.report_code,
      details: `${isSuper ? 'Super Admin memperbarui' : 'Mengirim revisi'} laporan ${report.report_code}.`,
      before,
      after: {
        title: report.title,
        total_revenue: report.total_revenue,
        total_expense: report.total_expense,
        approval_status: report.approval_status,
        is_locked: report.is_locked,
      },
    });
    saveDb(db);
    res.json({ report });
  });

  app.delete('/api/admin/reports/:id', requireAuth, requireSuperAdmin, (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const idx = db.trip_reports.findIndex((r) => r.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Laporan tidak ditemukan.' });
      return;
    }
    const [removed] = db.trip_reports.splice(idx, 1);
    logWithSnapshot(db, req, {
      action: 'REPORT_SUPERADMIN_DELETED',
      entity_type: 'trip_report',
      entity_id: removed.report_code,
      details: `Super Admin menghapus laporan ${removed.report_code} (${removed.title}).`,
      before: removed,
    });
    saveDb(db);
    res.json({ ok: true });
  });

  app.post('/api/admin/reports/:id/review', requireAuth, requireSuperAdmin, (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    const decision = req.body.decision as ApprovalStatus;
    const note = String(req.body.note || '').trim();
    if (!['approved', 'rejected', 'revision_requested'].includes(decision)) {
      res.status(400).json({ error: 'Keputusan harus approved, rejected, atau revision_requested.' });
      return;
    }
    const db = getDb();
    const report = db.trip_reports.find((r) => r.id === id);
    if (!report) {
      res.status(404).json({ error: 'Laporan tidak ditemukan.' });
      return;
    }
    const now = new Date().toISOString();
    const before = { approval_status: report.approval_status, is_locked: report.is_locked };
    report.approval_status = decision;
    report.is_locked = decision === 'approved';
    report.reviewed_by_name = req.authUser!.name;
    report.reviewed_at = now;
    report.review_note = note;
    report.updated_at = now;
    report.revision_history.push({
      version: report.revision_history.length + 1,
      actor_name: req.authUser!.name,
      action: decision.toUpperCase(),
      note: note || `Keputusan Super Admin: ${decision}`,
      timestamp: now,
    });

    pushNotification(db, {
      recipient_user_id: report.created_by_id,
      recipient_role: 'admin',
      title: `Laporan ${report.report_code} ${decision === 'approved' ? 'Disetujui' : decision === 'revision_requested' ? 'Perlu Revisi' : 'Ditolak'}`,
      message: note || `Super Admin meninjau laporan ${report.title}.`,
      category: 'report',
      link_tab: 'finance',
    });

    logWithSnapshot(db, req, {
      action: `REPORT_${decision.toUpperCase()}`,
      entity_type: 'trip_report',
      entity_id: report.report_code,
      details: `Laporan ${report.report_code} (${report.title}) di-${decision}.`,
      before,
      after: { approval_status: report.approval_status, is_locked: report.is_locked, note },
    });
    saveDb(db);
    res.json({ report });
  });

  // =====================================
  // CSV EXPORTS (Payments, Commissions, Expenses)
  // =====================================
  app.get('/api/admin/payments/export/csv', requireAuth, requirePermission('export_data'), (_req, res) => {
    const db = getDb();
    const headers = ['Kode Pembayaran', 'Kode Booking', 'Pelanggan', 'Jenis', 'Nominal', 'Tanggal Transfer', 'Pengirim', 'Metode', 'Status', 'Verifikator'];
    const lines = [
      headers.map(escapeCsvCell).join(','),
      ...db.payments.map((p) =>
        [p.payment_code, p.booking_code, p.customer_name, p.payment_kind, p.amount, p.transfer_date, p.sender_name, p.bank_method, p.status, p.verified_by_name || '-']
          .map(escapeCsvCell)
          .join(',')
      ),
    ];
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="travelerspapua-payments.csv"');
    res.send('\uFEFF' + lines.join('\r\n'));
  });

  app.get('/api/admin/commissions/export/csv', requireAuth, requirePermission('export_data'), (_req, res) => {
    const db = getDb();
    const headers = ['Kode Komisi', 'Agent', 'Kode Booking', 'Trip', 'Peserta', 'Nilai Booking', 'Tarif', 'Nominal Komisi', 'Status'];
    const lines = [
      headers.map(escapeCsvCell).join(','),
      ...db.commissions.map((c) =>
        [c.commission_code, c.agent_name, c.booking_code, c.service_name, c.guests_count, c.booking_total, `${c.rate_applied} (${c.commission_type})`, c.commission_amount, c.status]
          .map(escapeCsvCell)
          .join(',')
      ),
    ];
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="travelerspapua-commissions.csv"');
    res.send('\uFEFF' + lines.join('\r\n'));
  });
}

function formatAmountText(amount: number): string {
  return `Rp${Math.round(amount).toLocaleString('id-ID')}`;
}
