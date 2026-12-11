import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCommissionAmount,
  canIssueETicket,
  checkScheduleCapacity,
  computeBookingAmounts,
  computeBookingPaymentLedger,
  computeFinancialSummary,
  evaluateTicketScan,
  isNotificationForUser,
  matchesAnalyticsFilter,
  resolveGuestTicketLookup,
  validateAgentRegistration,
  validateGuestRegistration,
} from './travelSystem';
import type { Booking, CommissionRecord, ETicket, ExpenseRecord, PaymentTransaction, RefundRecord } from '../types';

test('Guest & Agent registration validation enforces required fields and matching passwords', () => {
  const badGuest = validateGuestRegistration({
    name: 'A',
    email: 'not-email',
    password: '123',
    confirm_password: '456',
  });
  assert.equal(badGuest.valid, false);
  assert.ok(badGuest.errors.name);
  assert.ok(badGuest.errors.password);
  assert.ok(badGuest.errors.confirm_password);

  const okGuest = validateGuestRegistration({
    name: 'Budi Santoso',
    email: 'budi@example.com',
    phone: '+628123456789',
    password: 'Password123',
    confirm_password: 'Password123',
  });
  assert.equal(okGuest.valid, true);

  const badAgent = validateAgentRegistration({
    agency_name: 'Papua Explorer',
    pic_name: 'Maria',
    email: 'maria@agent.id',
    phone: '+628123456789',
    password: 'Password123',
    confirm_password: 'Password123',
    city: 'Sorong',
  });
  assert.equal(badAgent.valid, false);
  assert.ok(badAgent.errors.bank_account_number);
});

test('Schedule capacity check prevents overbooking and decrements cleanly', () => {
  const schedule = { capacity: 10, booked_seats: 7, status: 'open' as const };
  const fail = checkScheduleCapacity(schedule, 4);
  assert.equal(fail.ok, false);
  assert.equal(fail.remainingBefore, 3);

  const pass = checkScheduleCapacity(schedule, 3);
  assert.equal(pass.ok, true);
  assert.equal(pass.remainingAfter, 0);
});

test('DP and Pelunasan payment ledger preserves full history and resolves payment status accurately', () => {
  const { totalAmount, dpRequiredAmount } = computeBookingAmounts({
    unitPriceIdr: 2000000,
    adultsCount: 2,
    minDpPercentage: 30,
  });
  assert.equal(totalAmount, 4000000);
  assert.equal(dpRequiredAmount, 1200000);

  const afterDp = computeBookingPaymentLedger({
    totalAmount,
    dpRequiredAmount,
    transactions: [
      { amount: 1200000, payment_kind: 'dp', status: 'verified' },
    ],
  });
  assert.equal(afterDp.paidAmount, 1200000);
  assert.equal(afterDp.remainingAmount, 2800000);
  assert.equal(afterDp.paymentStatus, 'dp_received');

  const afterSettlementPending = computeBookingPaymentLedger({
    totalAmount,
    dpRequiredAmount,
    transactions: [
      { amount: 1200000, payment_kind: 'dp', status: 'verified' },
      { amount: 2800000, payment_kind: 'settlement', status: 'awaiting_verification' },
    ],
  });
  assert.equal(afterSettlementPending.paymentStatus, 'awaiting_verification');
  assert.equal(afterSettlementPending.paidAmount, 1200000);

  const afterSettlementVerified = computeBookingPaymentLedger({
    totalAmount,
    dpRequiredAmount,
    transactions: [
      { amount: 1200000, payment_kind: 'dp', status: 'verified' },
      { amount: 2800000, payment_kind: 'settlement', status: 'verified' },
    ],
  });
  assert.equal(afterSettlementVerified.paymentStatus, 'paid');
  assert.equal(afterSettlementVerified.paidAmount, 4000000);
  assert.equal(afterSettlementVerified.remainingAmount, 0);
});

test('Commission calculation handles percentage and fixed-per-guest correctly', () => {
  assert.equal(
    calculateCommissionAmount({
      bookingTotal: 6000000,
      guestsCount: 3,
      commissionType: 'percentage',
      rate: 10,
    }),
    600000
  );
  assert.equal(
    calculateCommissionAmount({
      bookingTotal: 6000000,
      guestsCount: 3,
      commissionType: 'fixed_per_guest',
      rate: 150000,
    }),
    450000
  );
});

test('E-Ticket issuance and QR scan check enforce payment and single check-in rules', () => {
  assert.equal(
    canIssueETicket({ status: 'awaiting_payment', payment_status: 'unpaid', paid_amount: 0 }).allowed,
    false
  );
  assert.equal(
    canIssueETicket({ status: 'dp_paid', payment_status: 'dp_received', paid_amount: 1000000 }).allowed,
    true
  );

  const validTicket = { status: 'valid', checked_in_at: undefined } as unknown as ETicket;
  assert.equal(evaluateTicketScan(validTicket).code, 'VALID');
  assert.equal(
    evaluateTicketScan({ ...validTicket, status: 'used', checked_in_at: '2026-12-10' }).code,
    'ALREADY_USED'
  );
  assert.equal(evaluateTicketScan(undefined).code, 'NOT_FOUND');
});

test('Financial P&L separates cash in, receivables, expenses, commissions, refunds, and net profit', () => {
  const bookings: Booking[] = [
    {
      id: 1,
      booking_code: 'TP-1',
      service_id: 1,
      service_name: 'Homestay',
      source: 'agent',
      full_name: 'Tamu A',
      email: 'a@example.com',
      whatsapp: '+6281111111',
      country: 'Indonesia',
      arrival_date: '2026-12-20',
      departure_date: '2026-12-22',
      guests_count: 2,
      rooms_count: 1,
      special_request: '',
      total_amount: 5000000,
      dp_required_amount: 1500000,
      paid_amount: 3000000,
      remaining_amount: 2000000,
      payment_status: 'dp_received',
      status: 'dp_paid',
      created_at: '2026-12-01T00:00:00Z',
      updated_at: '2026-12-01T00:00:00Z',
      deleted_at: null,
    },
  ];
  const payments: PaymentTransaction[] = [
    {
      id: 1,
      payment_code: 'PAY-1',
      booking_id: 1,
      booking_code: 'TP-1',
      customer_name: 'Tamu A',
      payment_kind: 'dp',
      amount: 1500000,
      transfer_date: '2026-12-01',
      sender_name: 'Tamu A',
      bank_method: 'BCA',
      proof_url: '/uploads/p1.jpg',
      status: 'verified',
      is_locked: true,
      created_at: '2026-12-01T00:00:00Z',
      updated_at: '2026-12-01T00:00:00Z',
    },
    {
      id: 2,
      payment_code: 'PAY-2',
      booking_id: 1,
      booking_code: 'TP-1',
      customer_name: 'Tamu A',
      payment_kind: 'settlement',
      amount: 1500000,
      transfer_date: '2026-12-05',
      sender_name: 'Tamu A',
      bank_method: 'BCA',
      proof_url: '/uploads/p2.jpg',
      status: 'verified',
      is_locked: true,
      created_at: '2026-12-05T00:00:00Z',
      updated_at: '2026-12-05T00:00:00Z',
    },
  ];
  const expenses: ExpenseRecord[] = [
    {
      id: 1,
      expense_code: 'EXP-1',
      category: 'boat_fuel',
      title: 'BBM Boat',
      expense_date: '2026-12-06',
      amount: 600000,
      receipt_url: '',
      notes: '',
      created_by_id: 2,
      created_by_name: 'Admin',
      approval_status: 'approved',
      created_at: '2026-12-06T00:00:00Z',
      updated_at: '2026-12-06T00:00:00Z',
    },
  ];
  const commissions: CommissionRecord[] = [
    {
      id: 1,
      commission_code: 'COM-1',
      agent_id: 1,
      agent_name: 'Agent Papua',
      booking_id: 1,
      booking_code: 'TP-1',
      service_name: 'Homestay',
      guests_count: 2,
      booking_total: 5000000,
      commission_type: 'percentage',
      rate_applied: 10,
      commission_amount: 500000,
      status: 'eligible',
      created_at: '2026-12-05T00:00:00Z',
      updated_at: '2026-12-05T00:00:00Z',
    },
  ];
  const refunds: RefundRecord[] = [];

  const summary = computeFinancialSummary({ bookings, payments, expenses, commissions, refunds });
  assert.equal(summary.gross_booking_value, 5000000);
  assert.equal(summary.verified_cash_in, 3000000);
  assert.equal(summary.dp_cash_in, 1500000);
  assert.equal(summary.settlement_cash_in, 1500000);
  assert.equal(summary.outstanding_receivables, 2000000);
  assert.equal(summary.approved_expenses, 600000);
  assert.equal(summary.total_commissions, 500000);
  assert.equal(summary.net_operating_profit, 1900000);

  assert.equal(
    matchesAnalyticsFilter('2026-12-05T00:00:00Z', { agentId: 1, serviceId: 1 }, { month: '2026-12', agentId: 1 }),
    true
  );
  assert.equal(
    matchesAnalyticsFilter('2026-11-05T00:00:00Z', { agentId: 1, serviceId: 1 }, { month: '2026-12' }),
    false
  );
});

test('resolveGuestTicketLookup distinguishes registered tickets, unissued bookings with Super Admin status, and unknown codes', () => {
  const ticket: ETicket = {
    id: 1,
    ticket_number: 'TKT-TP-20261128-A104',
    booking_id: 1,
    booking_code: 'TP-20261124-A104',
    service_name: 'Yenbeser Lagoon Overwater Homestay',
    guest_name: 'Nadia Kusuma',
    guest_email: 'guest@travelerspapua.com',
    guest_phone: '+6281234567890',
    departure_date: '2026-12-18',
    return_date: '2026-12-22',
    guests_count: 2,
    participant_names: ['Nadia Kusuma', 'Bagas Pratama'],
    payment_status: 'paid',
    status: 'valid',
    qr_payload: 'TRAVELERSPAPUA|TKT-TP-20261128-A104|TP-20261124-A104|2026-12-18',
    meeting_point: 'Dermaga Waisai',
    admin_contact: '+62 821-4959-955',
    terms: 'Bawa KTP',
    issued_by_name: 'Koordinator Waisai',
    issued_at: '2026-11-28T09:00:00Z',
    created_at: '2026-11-28T09:00:00Z',
    updated_at: '2026-11-28T09:00:00Z',
  };

  const pendingBooking: Booking = {
    id: 2,
    booking_code: 'TP-20261202-B209',
    service_id: 2,
    service_name: 'Speedboat Sorong - Waisai',
    source: 'agent',
    full_name: 'Lukas Weber',
    email: 'lukas@example.com',
    whatsapp: '+62811111111',
    country: 'Germany',
    arrival_date: '2026-12-20',
    departure_date: '2026-12-24',
    guests_count: 2,
    rooms_count: 1,
    special_request: '',
    total_amount: 5800000,
    dp_required_amount: 1740000,
    paid_amount: 0,
    remaining_amount: 5800000,
    payment_status: 'awaiting_verification',
    status: 'awaiting_payment',
    notes: [
      { id: 1, booking_id: 2, author_name: 'Super Admin', note: 'Bukti DP sedang dicek bank', created_at: '2026-12-02T10:00:00Z' },
    ],
    created_at: '2026-12-02T09:00:00Z',
    updated_at: '2026-12-02T10:00:00Z',
    deleted_at: null,
  };

  const rejectedBooking: Booking = {
    ...pendingBooking,
    id: 3,
    booking_code: 'TP-20261203-C301',
    status: 'rejected',
    rejection_reason: 'Kuota kapal penuh pada tanggal tersebut',
  };

  // 1. Registered valid ticket by ticket number or QR payload
  const regByTicket = resolveGuestTicketLookup('tkt-tp-20261128-a104', [ticket], [pendingBooking]);
  assert.equal(regByTicket.outcome, 'ticket_registered');
  assert.equal(regByTicket.registered, true);
  assert.equal(regByTicket.valid, true);
  assert.equal(regByTicket.ticket?.ticket_number, 'TKT-TP-20261128-A104');

  const regByQr = resolveGuestTicketLookup(ticket.qr_payload, [ticket], []);
  assert.equal(regByQr.outcome, 'ticket_registered');
  assert.equal(regByQr.ticket?.booking_code, 'TP-20261124-A104');

  // 2. Registered cancelled ticket still returns registered=true and status='cancelled'
  const regCancelled = resolveGuestTicketLookup(
    'TKT-TP-20261128-A104',
    [{ ...ticket, status: 'cancelled' }],
    []
  );
  assert.equal(regCancelled.outcome, 'ticket_registered');
  assert.equal(regCancelled.registered, true);
  assert.equal(regCancelled.valid, false);
  assert.equal(regCancelled.ticket?.status, 'cancelled');

  // 3. Unissued booking returns Super Admin status & note
  const unissued = resolveGuestTicketLookup('TP-20261202-B209', [ticket], [pendingBooking, rejectedBooking]);
  assert.equal(unissued.outcome, 'not_issued_yet');
  assert.equal(unissued.registered, false);
  assert.equal(unissued.code, 'TICKET_NOT_ISSUED');
  assert.equal(unissued.booking_status_info?.booking_status, 'awaiting_payment');
  assert.equal(unissued.booking_status_info?.admin_note, 'Bukti DP sedang dicek bank');

  const rejected = resolveGuestTicketLookup('TP-20261203-C301', [ticket], [pendingBooking, rejectedBooking]);
  assert.equal(rejected.outcome, 'not_issued_yet');
  assert.equal(rejected.booking_status_info?.booking_status, 'rejected');
  assert.match(rejected.booking_status_info?.status_detail || '', /Kuota kapal penuh/);

  // 4. Unknown code
  const missing = resolveGuestTicketLookup('TP-UNKNOWN-9999', [ticket], [pendingBooking]);
  assert.equal(missing.outcome, 'not_found');
  assert.equal(missing.registered, false);
  assert.equal(missing.code, 'NOT_FOUND');
});

test('isNotificationForUser isolates guest/agent notifications strictly to matching recipient_user_id', () => {
  const guestANotif = { recipient_user_id: 10, recipient_role: 'guest' as const };
  const guestBNotif = { recipient_user_id: 11, recipient_role: 'guest' as const };
  const broadcastGuestNotif = { recipient_user_id: null, recipient_role: 'guest' as const };
  const broadcastAllNotif = { recipient_user_id: null, recipient_role: 'all' as const };
  const adminNotif = { recipient_user_id: null, recipient_role: 'admin' as const };
  const superAdminNotif = { recipient_user_id: null, recipient_role: 'super_admin' as const };
  const agentANotif = { recipient_user_id: 20, recipient_role: 'agent' as const };

  const guestA = { id: 10, role_slug: 'guest' as const };
  const guestB = { id: 11, role_slug: 'guest' as const };
  const agentA = { id: 20, role_slug: 'agent' as const };
  const admin = { id: 2, role_slug: 'admin' as const };
  const superAdmin = { id: 1, role_slug: 'super_admin' as const };

  // Guest A sees ONLY Guest A's targeted notification, never Guest B's or broadcasts
  assert.equal(isNotificationForUser(guestANotif, guestA), true);
  assert.equal(isNotificationForUser(guestBNotif, guestA), false);
  assert.equal(isNotificationForUser(broadcastGuestNotif, guestA), false);
  assert.equal(isNotificationForUser(broadcastAllNotif, guestA), false);
  assert.equal(isNotificationForUser(adminNotif, guestA), false);

  // Guest B (with no bookings) sees none of Guest A's notifications
  assert.equal(isNotificationForUser(guestANotif, guestB), false);

  // Agent A sees only Agent A's targeted notification
  assert.equal(isNotificationForUser(agentANotif, agentA), true);
  assert.equal(isNotificationForUser(guestANotif, agentA), false);
  assert.equal(isNotificationForUser(broadcastAllNotif, agentA), false);

  // Staff notifications work for admin and super_admin
  assert.equal(isNotificationForUser(adminNotif, admin), true);
  assert.equal(isNotificationForUser(superAdminNotif, admin), false);
  assert.equal(isNotificationForUser(adminNotif, superAdmin), true);
  assert.equal(isNotificationForUser(superAdminNotif, superAdmin), true);
  assert.equal(isNotificationForUser(guestANotif, superAdmin), false);
});
