import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  Briefcase,
  CalendarCheck,
  CreditCard,
  LogOut,
  Plus,
  QrCode,
  Receipt,
  Ticket,
  Upload,
  UserCheck,
  Wallet,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type {
  AgentProfile,
  Booking,
  CommissionPayout,
  CommissionRecord,
  ETicket,
  PaymentBankAccount,
  PaymentKind,
  PaymentTransaction,
  TripSchedule,
} from '../../types';
import { BOOKING_STATUS_STYLE, formatIdr } from '../../utils/validation';
import {
  getCommissionStatusLabel,
  getPaymentStatusLabel,
  getStatusLabel,
  getTicketStatusLabel,
} from '../../utils/i18n';
import { getLocalizedService } from '../../utils/localize';
import { calculateCommissionAmount, PAYMENT_STATUS_STYLE } from '../../utils/travelSystem';
import { NotificationBell } from '../common/NotificationBell';
import { InvoiceReceiptModal } from '../common/InvoiceReceiptModal';
import { ETicketQrModal } from '../common/ETicketQrModal';
import { LanguageSwitcher } from '../common/LanguageSwitcher';
import { ResponsiveModal } from '../common/ResponsiveModal';
import { FileUploadButton } from './FileUploadButton';

type AgentTab = 'overview' | 'bookings' | 'new_booking' | 'commissions' | 'tickets' | 'profile';

export function AgentAdminWorkspace() {
  const { authUser, authToken, logout, navigate, data, locale, t } = useApp();

  const [activeTab, setActiveTab] = useState<AgentTab>('overview');
  const [schedules, setSchedules] = useState<TripSchedule[]>([]);
  const [banks, setBanks] = useState<PaymentBankAccount[]>([]);
  const [minDpPct, setMinDpPct] = useState(30);

  const [agentProfile, setAgentProfile] = useState<AgentProfile | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [payments, setPayments] = useState<PaymentTransaction[]>([]);
  const [tickets, setTickets] = useState<ETicket[]>([]);
  const [commissions, setCommissions] = useState<CommissionRecord[]>([]);
  const [payouts, setPayouts] = useState<CommissionPayout[]>([]);

  const [invoiceBooking, setInvoiceBooking] = useState<Booking | null>(null);
  const [ticketModal, setTicketModal] = useState<ETicket | null>(null);
  const [payModalBooking, setPayModalBooking] = useState<Booking | null>(null);
  const [payForm, setPayForm] = useState({
    payment_kind: 'dp' as PaymentKind,
    amount: '',
    transfer_date: new Date().toISOString().slice(0, 10),
    sender_name: '',
    bank_method: 'Transfer Bank BCA',
    proof_url: '',
  });
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [newBookingForm, setNewBookingForm] = useState({
    service_id: '',
    schedule_id: '',
    full_name: '',
    email: '',
    whatsapp: '',
    country: 'Indonesia',
    arrival_date: '',
    departure_date: '',
    guests_count: '2',
    adults_count: '2',
    children_count: '0',
    rooms_count: '1',
    payment_choice: 'dp' as 'dp' | 'full',
    participant_names_text: '',
    ktp_doc_url: '',
    special_request: '',
  });

  const [profileForm, setProfileForm] = useState({
    pic_name: '',
    phone: '',
    address: '',
    city: '',
    province: '',
    bank_name: '',
    bank_account_number: '',
    bank_account_holder: '',
  });

  const loadAgentData = useCallback(async () => {
    if (!authToken || !authUser || authUser.role_slug !== 'agent') return;
    const [pubSched, dashRes] = await Promise.all([
      fetch('/api/public/schedules'),
      fetch('/api/agent/dashboard', { headers: { Authorization: `Bearer ${authToken}` } }),
    ]);

    if (pubSched.ok) {
      const sj = await pubSched.json();
      setSchedules(sj.schedules || []);
    }
    if (!dashRes.ok) return;
    const json = await dashRes.json();
    const ap = json.profile as AgentProfile | null;
    setAgentProfile(ap);
    setBookings(json.bookings || []);
    setPayments(json.payments || []);
    setTickets(json.tickets || []);
    setCommissions(json.commissions || []);
    setPayouts(json.payouts || []);
    setBanks(json.payment_banks || []);
    setMinDpPct(json.min_dp_percentage ?? 30);

    if (ap) {
      setProfileForm({
        pic_name: ap.pic_name,
        phone: ap.phone,
        address: ap.address,
        city: ap.city,
        province: ap.province,
        bank_name: ap.bank_name,
        bank_account_number: ap.bank_account_number,
        bank_account_holder: ap.bank_account_holder,
      });
    }
  }, [authToken, authUser]);

  useEffect(() => {
    loadAgentData();
  }, [loadAgentData]);

  if (!authUser || !authToken || authUser.role_slug !== 'agent') return null;

  const services = data?.services || [];
  const localizeServiceName = (serviceId: number, fallback: string) => {
    const svc = services.find((s) => s.id === serviceId);
    return svc ? getLocalizedService(svc, locale, data?.categories || []).name : fallback;
  };
  const selectedSvc = services.find((s) => s.id === Number(newBookingForm.service_id));
  const totalCommissionEarned = commissions.reduce((s, c) => s + c.commission_amount, 0);
  const commissionEligible = commissions.filter((c) => c.status === 'eligible').reduce((s, c) => s + c.commission_amount, 0);
  const commissionPaid = commissions.filter((c) => c.status === 'paid').reduce((s, c) => s + c.commission_amount, 0);

  const handleSubmitPaymentProof = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!payModalBooking) return;
    setFeedback(null);
    const res = await fetch(`/api/agent/bookings/${payModalBooking.id}/payments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        ...payForm,
        amount: Number(payForm.amount),
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setFeedback({ type: 'error', text: json.error || t('portal.proof_fail') });
      return;
    }
    setFeedback({
      type: 'success',
      text: t('portal.proof_success').replace('{code}', json.payment?.payment_code || ''),
    });
    setPayModalBooking(null);
    setPayForm({
      payment_kind: 'dp',
      amount: '',
      transfer_date: new Date().toISOString().slice(0, 10),
      sender_name: '',
      bank_method: banks[0]?.bank_name || 'Transfer Bank BCA',
      proof_url: '',
    });
    await loadAgentData();
  };

  const handleCreateAgentBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    const participantLines = newBookingForm.participant_names_text
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const participants =
      participantLines.length > 0
        ? participantLines.map((name, i) => ({
            id: i + 1,
            full_name: name,
            identity_type: 'KTP' as const,
            identity_number: '',
            age_group: 'adult' as const,
          }))
        : [
            {
              id: 1,
              full_name: newBookingForm.full_name,
              identity_type: 'KTP' as const,
              identity_number: '',
              age_group: 'adult' as const,
            },
          ];

    const res = await fetch('/api/agent/bookings', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        service_id: Number(newBookingForm.service_id),
        schedule_id: newBookingForm.schedule_id ? Number(newBookingForm.schedule_id) : null,
        full_name: newBookingForm.full_name,
        email: newBookingForm.email,
        whatsapp: newBookingForm.whatsapp,
        country: newBookingForm.country,
        arrival_date: newBookingForm.arrival_date,
        departure_date: newBookingForm.departure_date,
        guests_count: Number(newBookingForm.guests_count),
        adults_count: Number(newBookingForm.adults_count),
        children_count: Number(newBookingForm.children_count),
        rooms_count: Number(newBookingForm.rooms_count),
        payment_choice: newBookingForm.payment_choice,
        ktp_doc_url: newBookingForm.ktp_doc_url,
        special_request: newBookingForm.special_request,
        participants,
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setFeedback({ type: 'error', text: json.error || t('agent_portal.booking_fail') });
      return;
    }
    setFeedback({
      type: 'success',
      text: t('agent_portal.booking_created').replace('{code}', json.booking?.booking_code || ''),
    });
    setActiveTab('bookings');
    await loadAgentData();
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    const res = await fetch('/api/agent/profile', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify(profileForm),
    });
    if (res.ok) {
      setFeedback({ type: 'success', text: t('agent_portal.profile_saved') });
      await loadAgentData();
    }
  };

  return (
    <div data-role-theme="agent" className="min-h-screen bg-[#F4F8FB]">
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex items-center gap-2 font-extrabold text-[#123B67] cursor-pointer shrink-0"
          >
            <img
              src={data?.settings.logo_url || '/assets/aistudio/Gemini_Generated_Image_w00t36w00t36w00t_3c074d89.png'}
              alt="Travelerspapua"
              className="w-8 h-8 rounded-full object-contain border border-slate-200"
            />
            <span className="hidden sm:inline">Travelerspapua</span>
          </button>
          <span className="text-slate-300 hidden sm:inline">/</span>
          <span className="text-xs font-bold text-[#0F766E] truncate">
            {t('agent_portal.header_role')} · {agentProfile?.agency_name || authUser.name}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <LanguageSwitcher />
          <NotificationBell
            authToken={authToken}
            onSelectLinkTab={(tab) => {
              if (tab === 'tickets' || tab === 'bookings' || tab === 'commissions') {
                setActiveTab(tab);
              }
            }}
          />
          <button
            type="button"
            onClick={() => navigate('/')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-[#123B67] hover:bg-slate-50 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t('agent_portal.website_btn')}</span>
          </button>
          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-rose-50 hover:text-rose-700 text-xs font-semibold text-[#123B67] cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>{t('agent_portal.logout_btn')}</span>
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        <nav
          aria-label={t('agent_portal.nav_aria')}
          className="flex items-center gap-2 bg-white p-2 rounded-2xl border border-slate-200 text-xs overflow-x-auto"
        >
          {[
            { key: 'overview', label: t('agent_portal.tab_overview') },
            { key: 'bookings', label: `${t('agent_portal.tab_bookings')} (${bookings.length})` },
            { key: 'new_booking', label: t('agent_portal.tab_new_booking') },
            { key: 'commissions', label: `${t('agent_portal.tab_commissions')} (${commissions.length})` },
            { key: 'tickets', label: `${t('agent_portal.tab_tickets')} (${tickets.length})` },
            { key: 'profile', label: t('agent_portal.tab_profile') },
          ].map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setActiveTab(item.key as AgentTab)}
              className={`px-3.5 py-2.5 rounded-xl font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                activeTab === item.key
                  ? 'bg-[#0E3A5D] text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-[#123B67]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {feedback && (
          <p
            role="status"
            className={`p-3.5 rounded-xl border text-xs font-medium ${
              feedback.type === 'error'
                ? 'bg-rose-50 border-rose-200 text-rose-700'
                : 'bg-emerald-50 border-emerald-200 text-emerald-800'
            }`}
          >
            {feedback.text}
          </p>
        )}

        {/* OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-6 animate-tp-fade-up">
            <div className="rounded-2xl bg-gradient-to-r from-[#0E3A5D] via-[#12527D] to-[#1687C9] text-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-sky-100 font-semibold">
                  <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {t('agent_portal.badge_code')} · {agentProfile?.agent_code || 'AGENT'}
                  </span>
                </div>
                <h1 className="text-xl sm:text-2xl font-extrabold">
                  {t('agent_portal.welcome_back').replace('{name}', agentProfile?.agency_name || authUser.name)}
                </h1>
                <p className="text-xs sm:text-sm text-sky-100">
                  {t('agent_portal.commission_scheme')}{' '}
                  <strong>
                    {agentProfile?.commission_type === 'percentage'
                      ? t('agent_portal.pct_scheme').replace('{rate}', String(agentProfile.commission_rate))
                      : t('agent_portal.fixed_scheme').replace('{amount}', formatIdr(agentProfile?.commission_rate || 0))}
                  </strong>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('new_booking')}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-[#0E3A5D] hover:bg-sky-50 text-xs font-bold cursor-pointer shrink-0 min-h-[42px]"
              >
                <Plus className="w-4 h-4" />
                <span>{t('agent_portal.register_booking_btn')}</span>
              </button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <div className="p-4 sm:p-5 bg-white border border-slate-200 rounded-2xl">
                <p className="text-xs text-slate-500">{t('agent_portal.kpi_total_bookings')}</p>
                <p className="text-2xl font-extrabold font-mono text-[#123B67] mt-1 tabular-nums">{bookings.length}</p>
              </div>
              <div className="p-4 sm:p-5 bg-white border border-slate-200 rounded-2xl">
                <p className="text-xs text-slate-500">{t('agent_portal.kpi_tickets')}</p>
                <p className="text-2xl font-extrabold font-mono text-[#1687C9] mt-1 tabular-nums">{tickets.length}</p>
              </div>
              <div className="p-4 sm:p-5 bg-white border border-slate-200 rounded-2xl">
                <p className="text-xs text-slate-500">{t('agent_portal.kpi_eligible')}</p>
                <p className="text-xl sm:text-2xl font-extrabold font-mono text-emerald-700 mt-1 tabular-nums">
                  {formatIdr(commissionEligible)}
                </p>
              </div>
              <div className="p-4 sm:p-5 bg-white border border-slate-200 rounded-2xl">
                <p className="text-xs text-slate-500">{t('agent_portal.kpi_paid')}</p>
                <p className="text-xl sm:text-2xl font-extrabold font-mono text-[#123B67] mt-1 tabular-nums">
                  {formatIdr(commissionPaid)}
                </p>
              </div>
            </div>

            {banks.length > 0 && (
              <div className="p-5 bg-white border border-slate-200 rounded-2xl space-y-3 text-xs">
                <h2 className="font-bold text-[#123B67] flex items-center gap-1.5">
                  <CreditCard className="w-4 h-4 text-[#1687C9]" />
                  <span>{t('agent_portal.banks_title').replace('{pct}', String(minDpPct))}</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {banks.map((b) => (
                    <div key={b.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                      <p className="font-bold text-[#123B67]">{b.bank_name}</p>
                      <p className="font-mono text-sm font-extrabold text-[#1687C9] mt-0.5">{b.account_number}</p>
                      <p className="text-slate-500">
                        {t('invoice.account_holder_prefix')} {b.account_holder}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* BOOKINGS */}
        {activeTab === 'bookings' && (
          <div className="space-y-3 animate-tp-fade-up">
            {/* Mobile cards */}
            <div className="md:hidden space-y-3">
              {bookings.length === 0 ? (
                <div className="p-6 bg-white border border-slate-200 rounded-2xl text-center text-xs text-slate-500">
                  {t('agent_portal.no_bookings')}
                </div>
              ) : (
                bookings.map((b) => {
                  const stStyle = BOOKING_STATUS_STYLE[b.status];
                  const payStyle = PAYMENT_STATUS_STYLE[b.payment_status];
                  const bTicket = tickets.find((tk) => tk.booking_id === b.id);
                  return (
                    <div key={b.id} className="p-4 bg-white border border-slate-200 rounded-2xl space-y-3 text-xs">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-mono font-bold text-[#123B67]">{b.booking_code}</p>
                          <p className="font-semibold text-slate-800">
                            {b.full_name} ({b.guests_count} {t('portal.participants_unit')})
                          </p>
                        </div>
                        <span className={`px-2 py-0.5 rounded border text-[10px] font-semibold ${stStyle.bg} ${stStyle.text}`}>
                          {getStatusLabel(b.status, locale, data?.translations)}
                        </span>
                      </div>
                      <div>
                        <p className="font-semibold text-[#123B67]">{localizeServiceName(b.service_id, b.service_name)}</p>
                        <p className="font-mono text-[11px] text-slate-500">
                          {b.arrival_date} {t('portal.date_to')} {b.departure_date}
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                        <div>
                          <p className="font-mono font-bold text-[#123B67]">{formatIdr(b.total_amount)}</p>
                          <span className={`inline-block mt-1 px-2 py-0.5 rounded border text-[10px] font-semibold ${payStyle}`}>
                            {getPaymentStatusLabel(b.payment_status, locale, data?.translations)}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1.5 justify-end">
                          {b.remaining_amount > 0 && b.status !== 'cancelled' && b.status !== 'rejected' && (
                            <button
                              type="button"
                              onClick={() => {
                                setPayModalBooking(b);
                                setPayForm({
                                  payment_kind: b.paid_amount > 0 ? 'settlement' : 'dp',
                                  amount: String(b.paid_amount > 0 ? b.remaining_amount : b.dp_required_amount),
                                  transfer_date: new Date().toISOString().slice(0, 10),
                                  sender_name: agentProfile?.agency_name || authUser.name,
                                  bank_method: banks[0]?.bank_name || 'Transfer Bank BCA',
                                  proof_url: '',
                                });
                              }}
                              className="px-3 py-2 rounded-lg bg-[#1687C9] text-white font-semibold cursor-pointer"
                            >
                              {b.paid_amount > 0 ? t('portal.pay_settlement') : t('portal.pay_dp')}
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => setInvoiceBooking(b)}
                            className="px-3 py-2 rounded-lg border border-slate-200 text-[#123B67] font-semibold cursor-pointer"
                          >
                            {t('portal.invoice_btn')}
                          </button>
                          {bTicket && (
                            <button
                              type="button"
                              onClick={() => setTicketModal(bTicket)}
                              className="px-3 py-2 rounded-lg bg-emerald-600 text-white font-semibold cursor-pointer"
                            >
                              {t('portal.ticket_btn')}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Desktop table */}
            <div className="hidden md:block bg-white border border-slate-200 rounded-2xl overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
                    <th className="py-3 px-4 font-semibold">{t('portal.col_code')}</th>
                    <th className="py-3 px-4 font-semibold">{t('portal.col_trip')}</th>
                    <th className="py-3 px-4 font-semibold text-right">{t('portal.col_billing')}</th>
                    <th className="py-3 px-4 font-semibold">{t('portal.col_status')}</th>
                    <th className="py-3 px-4 font-semibold text-right">{t('portal.col_actions')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {bookings.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-slate-500">
                        {t('agent_portal.no_bookings')}
                      </td>
                    </tr>
                  ) : (
                    bookings.map((b) => {
                      const stStyle = BOOKING_STATUS_STYLE[b.status];
                      const payStyle = PAYMENT_STATUS_STYLE[b.payment_status];
                      const bTicket = tickets.find((tk) => tk.booking_id === b.id);
                      return (
                        <tr key={b.id} className="hover:bg-slate-50/70">
                          <td className="py-3 px-4 whitespace-nowrap">
                            <p className="font-mono font-bold text-[#123B67]">{b.booking_code}</p>
                            <p className="text-[11px] text-slate-500">
                              {b.full_name} ({b.guests_count} {t('portal.participants_unit')})
                            </p>
                          </td>
                          <td className="py-3 px-4">
                            <p className="font-semibold text-[#123B67]">{localizeServiceName(b.service_id, b.service_name)}</p>
                            <p className="font-mono text-[11px] text-slate-500">
                              {b.arrival_date} {t('portal.date_to')} {b.departure_date}
                            </p>
                          </td>
                          <td className="py-3 px-4 text-right font-mono tabular-nums whitespace-nowrap">
                            <p className="font-bold text-[#123B67]">{formatIdr(b.total_amount)}</p>
                            <p className="text-[11px] text-emerald-700">
                              {t('portal.paid_prefix')}: {formatIdr(b.paid_amount)}
                            </p>
                            {b.remaining_amount > 0 && (
                              <p className="text-[11px] text-amber-700">
                                {t('portal.rem_prefix')}: {formatIdr(b.remaining_amount)}
                              </p>
                            )}
                          </td>
                          <td className="py-3 px-4 space-y-1 whitespace-nowrap">
                            <span className={`inline-block px-2 py-0.5 rounded border text-[11px] font-semibold ${stStyle.bg} ${stStyle.text}`}>
                              {getStatusLabel(b.status, locale, data?.translations)}
                            </span>
                            <br />
                            <span className={`inline-block px-2 py-0.5 rounded border text-[10px] font-semibold ${payStyle}`}>
                              {getPaymentStatusLabel(b.payment_status, locale, data?.translations)}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-1.5">
                              {b.remaining_amount > 0 && b.status !== 'cancelled' && b.status !== 'rejected' && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setPayModalBooking(b);
                                    setPayForm({
                                      payment_kind: b.paid_amount > 0 ? 'settlement' : 'dp',
                                      amount: String(b.paid_amount > 0 ? b.remaining_amount : b.dp_required_amount),
                                      transfer_date: new Date().toISOString().slice(0, 10),
                                      sender_name: agentProfile?.agency_name || authUser.name,
                                      bank_method: banks[0]?.bank_name || 'Transfer Bank BCA',
                                      proof_url: '',
                                    });
                                  }}
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#1687C9] hover:bg-[#123B67] text-white font-semibold cursor-pointer"
                                >
                                  <Upload className="w-3 h-3" />
                                  <span>{b.paid_amount > 0 ? t('portal.pay_settlement') : t('portal.pay_dp')}</span>
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => setInvoiceBooking(b)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 text-[#123B67] hover:bg-slate-50 font-semibold cursor-pointer"
                              >
                                <Receipt className="w-3 h-3" />
                                <span>{t('portal.invoice_btn')}</span>
                              </button>
                              {bTicket && (
                                <button
                                  type="button"
                                  onClick={() => setTicketModal(bTicket)}
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white font-semibold cursor-pointer"
                                >
                                  <QrCode className="w-3 h-3" />
                                  <span>{t('portal.ticket_btn')}</span>
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* CREATE NEW BOOKING */}
        {activeTab === 'new_booking' && (
          <form
            onSubmit={handleCreateAgentBooking}
            className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4 text-xs animate-tp-fade-up"
          >
            <h2 className="text-base font-bold text-[#123B67] flex items-center gap-2">
              <CalendarCheck className="w-4 h-4 text-[#1687C9]" />
              <span>{t('agent_portal.new_booking_title')}</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('portal.product_label')}</label>
                <select
                  required
                  value={newBookingForm.service_id}
                  onChange={(e) => setNewBookingForm({ ...newBookingForm, service_id: e.target.value, schedule_id: '' })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                >
                  <option value="">{t('portal.select_product')}</option>
                  {services.map((s) => {
                    const loc = getLocalizedService(s, locale, data?.categories || []);
                    return (
                      <option key={s.id} value={String(s.id)}>
                        {loc.name} ({s.price_idr ? formatIdr(s.price_idr) : loc.price_label})
                      </option>
                    );
                  })}
                </select>
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('portal.schedule_label')}</label>
                <select
                  value={newBookingForm.schedule_id}
                  onChange={(e) => {
                    const sc = schedules.find((x) => String(x.id) === e.target.value);
                    setNewBookingForm({
                      ...newBookingForm,
                      schedule_id: e.target.value,
                      arrival_date: sc ? sc.departure_date : newBookingForm.arrival_date,
                      departure_date: sc ? sc.return_date : newBookingForm.departure_date,
                    });
                  }}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                >
                  <option value="">{t('portal.flexible_schedule')}</option>
                  {schedules
                    .filter((sc) => !newBookingForm.service_id || sc.service_id === Number(newBookingForm.service_id))
                    .map((sc) => (
                      <option key={sc.id} value={String(sc.id)} disabled={sc.capacity - sc.booked_seats <= 0}>
                        {sc.departure_date} ({t('portal.seats_left').replace('{n}', String(Math.max(0, sc.capacity - sc.booked_seats)))} ·{' '}
                        {formatIdr(sc.adult_price_idr)})
                      </option>
                    ))}
                </select>
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('portal.payment_choice')}</label>
                <select
                  value={newBookingForm.payment_choice}
                  onChange={(e) => setNewBookingForm({ ...newBookingForm, payment_choice: e.target.value as 'dp' | 'full' })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                >
                  <option value="dp">{t('portal.opt_dp').replace('{pct}', String(minDpPct))}</option>
                  <option value="full">{t('portal.opt_full')}</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('portal.guest_name_label')}</label>
                <input
                  type="text"
                  required
                  value={newBookingForm.full_name}
                  onChange={(e) => setNewBookingForm({ ...newBookingForm, full_name: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('portal.guest_email_label')}</label>
                <input
                  type="email"
                  required
                  value={newBookingForm.email}
                  onChange={(e) => setNewBookingForm({ ...newBookingForm, email: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('agent_portal.guest_wa_label')}</label>
                <input
                  type="text"
                  required
                  value={newBookingForm.whatsapp}
                  onChange={(e) => setNewBookingForm({ ...newBookingForm, whatsapp: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('portal.dep_date_label')}</label>
                <input
                  type="date"
                  required
                  value={newBookingForm.arrival_date}
                  onChange={(e) => setNewBookingForm({ ...newBookingForm, arrival_date: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('portal.ret_date_label')}</label>
                <input
                  type="date"
                  required
                  value={newBookingForm.departure_date}
                  onChange={(e) => setNewBookingForm({ ...newBookingForm, departure_date: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('portal.total_guests_label')}</label>
                <input
                  type="number"
                  required
                  min={1}
                  value={newBookingForm.guests_count}
                  onChange={(e) =>
                    setNewBookingForm({
                      ...newBookingForm,
                      guests_count: e.target.value,
                      adults_count: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('portal.participants_label')}</label>
                <textarea
                  rows={3}
                  placeholder={t('portal.participants_placeholder')}
                  value={newBookingForm.participant_names_text}
                  onChange={(e) => setNewBookingForm({ ...newBookingForm, participant_names_text: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('portal.special_req_label')}</label>
                <textarea
                  rows={3}
                  value={newBookingForm.special_request}
                  onChange={(e) => setNewBookingForm({ ...newBookingForm, special_request: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
            </div>

            {agentProfile && selectedSvc?.price_idr && (
              <div className="p-3.5 rounded-xl bg-sky-50 border border-sky-200 flex flex-wrap items-center justify-between gap-3">
                <span className="text-[#123B67]">
                  {t('agent_portal.est_booking_value')}{' '}
                  <strong>{formatIdr(selectedSvc.price_idr * Number(newBookingForm.guests_count || 1))}</strong>
                </span>
                <span className="text-emerald-700 font-bold font-mono">
                  {t('agent_portal.est_commission')}{' '}
                  {formatIdr(
                    calculateCommissionAmount({
                      bookingTotal: selectedSvc.price_idr * Number(newBookingForm.guests_count || 1),
                      guestsCount: Number(newBookingForm.guests_count || 1),
                      commissionType: agentProfile.commission_type,
                      rate: agentProfile.commission_rate,
                    })
                  )}
                </span>
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pt-1">
              <FileUploadButton
                authToken={authToken}
                uploadEndpoint="/api/portal/upload"
                accept="image/*,.pdf"
                uploadedUrl={newBookingForm.ktp_doc_url}
                previewAlt="Preview KTP / Paspor"
                label={newBookingForm.ktp_doc_url ? t('portal.ktp_uploaded') : t('portal.upload_ktp')}
                onUploaded={(url) => {
                  setNewBookingForm({ ...newBookingForm, ktp_doc_url: url });
                  setFeedback({ type: 'success', text: t('portal.upload_done_notif') });
                }}
                onRemove={() => setNewBookingForm({ ...newBookingForm, ktp_doc_url: '' })}
              />
              <button
                type="submit"
                className="px-6 py-2.5 min-h-[44px] rounded-xl bg-[#0E3A5D] hover:bg-[#1687C9] text-white font-semibold cursor-pointer shrink-0"
              >
                {t('agent_portal.submit_booking')}
              </button>
            </div>
          </form>
        )}

        {/* COMMISSIONS */}
        {activeTab === 'commissions' && (
          <div className="space-y-5 animate-tp-fade-up">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-5 bg-white border border-slate-200 rounded-2xl">
                <p className="text-xs text-slate-500">{t('agent_portal.comm_total')}</p>
                <p className="text-2xl font-extrabold font-mono text-[#123B67] mt-1">{formatIdr(totalCommissionEarned)}</p>
              </div>
              <div className="p-5 bg-white border border-slate-200 rounded-2xl">
                <p className="text-xs text-slate-500">{t('agent_portal.comm_eligible')}</p>
                <p className="text-2xl font-extrabold font-mono text-[#1687C9] mt-1">{formatIdr(commissionEligible)}</p>
              </div>
              <div className="p-5 bg-white border border-slate-200 rounded-2xl">
                <p className="text-xs text-slate-500">{t('agent_portal.comm_paid')}</p>
                <p className="text-2xl font-extrabold font-mono text-emerald-700 mt-1">{formatIdr(commissionPaid)}</p>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
                    <th className="py-3 px-4 font-semibold">{t('agent_portal.col_comm_code')}</th>
                    <th className="py-3 px-4 font-semibold">{t('agent_portal.col_comm_booking')}</th>
                    <th className="py-3 px-4 font-semibold text-right">{t('agent_portal.col_comm_value')}</th>
                    <th className="py-3 px-4 font-semibold text-right">{t('agent_portal.col_comm_amount')}</th>
                    <th className="py-3 px-4 font-semibold">{t('agent_portal.col_comm_status')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {commissions.map((c) => (
                    <tr key={c.id}>
                      <td className="py-3 px-4 font-mono font-bold text-[#123B67]">{c.commission_code}</td>
                      <td className="py-3 px-4">
                        <p className="font-semibold text-[#123B67]">{c.booking_code}</p>
                        <p className="text-[11px] text-slate-500">
                          {c.service_name} ({c.guests_count} {t('portal.participants_unit')})
                        </p>
                      </td>
                      <td className="py-3 px-4 text-right font-mono">{formatIdr(c.booking_total)}</td>
                      <td className="py-3 px-4 text-right font-mono font-bold text-[#1687C9]">{formatIdr(c.commission_amount)}</td>
                      <td className="py-3 px-4 font-semibold text-slate-700">
                        {getCommissionStatusLabel(c.status, locale, data?.translations)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {payouts.length > 0 && (
              <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2 text-xs">
                <h3 className="font-bold text-[#123B67] flex items-center gap-1.5">
                  <Wallet className="w-4 h-4 text-[#1687C9]" />
                  <span>{t('agent_portal.payout_history')}</span>
                </h3>
                {payouts.map((p) => (
                  <div key={p.id} className="py-2 border-t border-slate-100 flex flex-wrap justify-between gap-2">
                    <span className="font-mono font-semibold text-[#123B67]">
                      {p.payout_code} · {p.bank_name} ({p.bank_account_number})
                    </span>
                    <span className="font-mono font-bold text-emerald-700">
                      {formatIdr(p.total_amount)} · {p.transfer_date}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TICKETS */}
        {activeTab === 'tickets' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-tp-fade-up">
            {tickets.length === 0 ? (
              <div className="col-span-full p-8 bg-white border border-slate-200 rounded-2xl text-center text-xs text-slate-500">
                {t('agent_portal.no_tickets')}
              </div>
            ) : (
              tickets.map((tk) => (
                <div key={tk.id} className="p-5 bg-white border border-slate-200 rounded-2xl space-y-3 text-xs">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-mono font-bold text-[#1687C9]">{tk.ticket_number}</p>
                      <h3 className="text-sm font-bold text-[#123B67] mt-0.5">{tk.service_name}</h3>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-700 font-semibold uppercase text-[10px]">
                      {getTicketStatusLabel(tk.status, locale, data?.translations)}
                    </span>
                  </div>
                  <p className="text-slate-600">
                    {t('portal.guest_prefix')}: <strong>{tk.guest_name}</strong> ({tk.guests_count}{' '}
                    {t('portal.participants_unit')}) · {t('portal.dep_prefix')}{' '}
                    <span className="font-mono">{tk.departure_date}</span>
                  </p>
                  <p className="text-slate-500">
                    {t('portal.meeting_point')}: {tk.meeting_point}
                  </p>
                  <button
                    type="button"
                    onClick={() => setTicketModal(tk)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0E3A5D] hover:bg-[#1687C9] text-white font-semibold cursor-pointer"
                  >
                    <Ticket className="w-3.5 h-3.5" />
                    <span>{t('portal.view_qr_pdf')}</span>
                  </button>
                </div>
              ))
            )}
          </div>
        )}

        {/* PROFILE & BANK */}
        {activeTab === 'profile' && (
          <form onSubmit={handleSaveProfile} className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4 text-xs animate-tp-fade-up">
            <h2 className="text-base font-bold text-[#123B67] flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-[#1687C9]" />
              <span>{t('agent_portal.profile_title')}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('agent_portal.pic_name')}</label>
                <input
                  type="text"
                  value={profileForm.pic_name}
                  onChange={(e) => setProfileForm({ ...profileForm, pic_name: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('agent_portal.phone_wa')}</label>
                <input
                  type="text"
                  value={profileForm.phone}
                  onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('agent_portal.bank_name')}</label>
                <input
                  type="text"
                  value={profileForm.bank_name}
                  onChange={(e) => setProfileForm({ ...profileForm, bank_name: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('agent_portal.bank_account')}</label>
                <input
                  type="text"
                  value={profileForm.bank_account_number}
                  onChange={(e) => setProfileForm({ ...profileForm, bank_account_number: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('agent_portal.bank_holder')}</label>
                <input
                  type="text"
                  value={profileForm.bank_account_holder}
                  onChange={(e) => setProfileForm({ ...profileForm, bank_account_holder: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('agent_portal.office_address')}</label>
                <input
                  type="text"
                  value={profileForm.address}
                  onChange={(e) => setProfileForm({ ...profileForm, address: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
            </div>
            <button type="submit" className="px-5 py-2.5 rounded-xl bg-[#0E3A5D] hover:bg-[#1687C9] text-white font-semibold cursor-pointer">
              {t('portal.profile_save')}
            </button>

            {agentProfile?.bank_history && agentProfile.bank_history.length > 0 && (
              <div className="pt-4 border-t border-slate-200 space-y-1.5">
                <p className="font-bold text-[#123B67]">{t('agent_portal.bank_history')}</p>
                {agentProfile.bank_history.map((h, i) => (
                  <p key={i} className="text-[11px] text-slate-600">
                    {new Date(h.changed_at).toLocaleString(locale)} — {h.summary}
                  </p>
                ))}
              </div>
            )}
          </form>
        )}
      </div>

      {/* PAYMENT PROOF MODAL */}
      <ResponsiveModal
        open={Boolean(payModalBooking)}
        onClose={() => setPayModalBooking(null)}
        title={t('portal.pay_modal_title')}
        subtitle={payModalBooking?.booking_code}
        maxWidthClass="max-w-lg"
      >
        {payModalBooking && (
          <form onSubmit={handleSubmitPaymentProof} className="space-y-4">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap justify-between gap-2">
              <span>{t('portal.pay_remaining')}</span>
              <strong className="font-mono text-[#123B67]">{formatIdr(payModalBooking.remaining_amount)}</strong>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('portal.pay_kind')}</label>
                <select
                  value={payForm.payment_kind}
                  onChange={(e) => setPayForm({ ...payForm, payment_kind: e.target.value as PaymentKind })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                >
                  <option value="dp">{t('portal.kind_dp')}</option>
                  <option value="settlement">{t('portal.kind_settlement')}</option>
                  <option value="full">{t('portal.kind_full')}</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('portal.pay_amount')}</label>
                <input
                  type="number"
                  required
                  min={1000}
                  value={payForm.amount}
                  onChange={(e) => setPayForm({ ...payForm, amount: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('portal.pay_sender')}</label>
                <input
                  type="text"
                  required
                  value={payForm.sender_name}
                  onChange={(e) => setPayForm({ ...payForm, sender_name: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('portal.pay_date')}</label>
                <input
                  type="date"
                  required
                  value={payForm.transfer_date}
                  onChange={(e) => setPayForm({ ...payForm, transfer_date: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-[#123B67] mb-1">{t('portal.pay_bank')}</label>
              <select
                value={payForm.bank_method}
                onChange={(e) => setPayForm({ ...payForm, bank_method: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
              >
                {banks.map((b) => (
                  <option key={b.id} value={`${b.bank_name} - ${b.account_number}`}>
                    {b.bank_name} ({b.account_number} · {t('invoice.account_holder_prefix')} {b.account_holder})
                  </option>
                ))}
                <option value="Transfer Bank Lainnya">{t('portal.pay_other_bank')}</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block font-semibold text-[#123B67]">{t('portal.pay_proof_label')}</label>
              <FileUploadButton
                authToken={authToken}
                uploadEndpoint="/api/portal/upload"
                accept="image/*,.pdf"
                uploadedUrl={payForm.proof_url}
                previewAlt="Preview Bukti Transfer"
                label={payForm.proof_url ? t('portal.proof_uploaded') : t('portal.choose_proof')}
                onUploaded={(url) => setPayForm({ ...payForm, proof_url: url })}
                onRemove={() => setPayForm({ ...payForm, proof_url: '' })}
              />
            </div>

            <button
              type="submit"
              disabled={!payForm.proof_url}
              className="w-full min-h-[44px] py-2.5 rounded-xl bg-[#1687C9] hover:bg-[#123B67] text-white font-semibold cursor-pointer disabled:opacity-50"
            >
              {t('portal.submit_proof')}
            </button>
          </form>
        )}
      </ResponsiveModal>

      <InvoiceReceiptModal
        booking={invoiceBooking}
        payments={payments}
        banks={banks}
        onClose={() => setInvoiceBooking(null)}
      />

      <ETicketQrModal
        ticket={ticketModal}
        authToken={authToken}
        onClose={() => setTicketModal(null)}
      />
    </div>
  );
}
