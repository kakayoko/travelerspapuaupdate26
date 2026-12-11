import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Clock3,
  ExternalLink,
  MessageCircle,
  QrCode,
  Search,
  Ticket,
  UserCheck,
  XCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getPaymentStatusLabel, getStatusLabel, getTicketStatusLabel } from '../utils/i18n';
import { formatCurrencyForLocale } from '../utils/currency';
import { BOOKING_STATUS_STYLE, buildWhatsAppLink } from '../utils/validation';
import { PAYMENT_STATUS_STYLE, type GuestTicketLookupResult } from '../utils/travelSystem';
import { ETicketQrModal } from '../components/common/ETicketQrModal';
import type { Booking, ETicket } from '../types';

export function TicketVerifyPage() {
  const { navigate, authToken, authUser, t, locale, data } = useApp();
  const initialCode = new URLSearchParams(window.location.search).get('code') || '';
  const [codeInput, setCodeInput] = useState(initialCode);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GuestTicketLookupResult | null>(null);
  const [popupTicket, setPopupTicket] = useState<ETicket | null>(null);
  const [guestCodes, setGuestCodes] = useState<{ label: string; code: string; hasTicket: boolean }[]>([]);

  const isGuestUser = authUser?.role_slug === 'guest';
  const isStaffOrAgent =
    authUser &&
    (authUser.role_slug === 'super_admin' || authUser.role_slug === 'admin' || authUser.role_slug === 'agent');

  useEffect(() => {
    if (!authToken || !isGuestUser) {
      setGuestCodes([]);
      return;
    }
    fetch('/api/guest/dashboard', {
      headers: { Authorization: `Bearer ${authToken}` },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (!json) return;
        const tks: ETicket[] = json.tickets || [];
        const bks: Booking[] = json.bookings || [];
        const items: { label: string; code: string; hasTicket: boolean }[] = [];
        for (const tk of tks) {
          items.push({ label: `${tk.ticket_number} (${tk.service_name})`, code: tk.ticket_number, hasTicket: true });
        }
        for (const b of bks) {
          if (!tks.some((tk) => tk.booking_id === b.id)) {
            items.push({ label: `${b.booking_code} (${b.service_name})`, code: b.booking_code, hasTicket: false });
          }
        }
        setGuestCodes(items.slice(0, 6));
      })
      .catch(() => setGuestCodes([]));
  }, [authToken, isGuestUser]);

  const runVerify = useCallback(
    async (rawCode: string) => {
      const clean = rawCode.trim();
      if (!clean) return;
      setLoading(true);
      setPopupTicket(null);
      try {
        const res = await fetch(`/api/public/verify-ticket/${encodeURIComponent(clean)}`);
        const json: GuestTicketLookupResult = await res.json();
        setResult(json);
        if (json.outcome === 'ticket_registered' && json.ticket) {
          setPopupTicket(json.ticket);
        }
      } catch {
        setResult({
          outcome: 'not_found',
          registered: false,
          valid: false,
          code: 'NOT_FOUND',
          message: t('verify.server_error'),
        });
      } finally {
        setLoading(false);
      }
    },
    [t]
  );

  useEffect(() => {
    if (initialCode) {
      runVerify(initialCode);
    }
  }, [initialCode, runVerify]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runVerify(codeInput);
  };

  const whatsappAdminUrl = buildWhatsAppLink(
    data?.settings.whatsapp_number || '628214959955',
    `Halo Admin Travelerspapua, saya ingin menanyakan status E-Ticket untuk kode: ${
      codeInput.trim() || result?.booking_status_info?.booking_code || '-'
    }`
  );

  const info = result?.booking_status_info;
  const bookingStyle = info ? BOOKING_STATUS_STYLE[info.booking_status] : null;
  const paymentStyle = info ? PAYMENT_STATUS_STYLE[info.payment_status] : null;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1687C9] hover:text-[#123B67] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t('verify.back_home')}</span>
        </button>

        <button
          type="button"
          onClick={() => navigate('/portal')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#123B67] hover:text-[#1687C9] cursor-pointer"
        >
          <UserCheck className="w-4 h-4" aria-hidden="true" />
          <span>{t('verify.open_portal')}</span>
        </button>
      </div>

      {isStaffOrAgent && (
        <div
          role="note"
          className="p-3.5 rounded-xl bg-sky-50 border border-sky-200 text-xs text-[#123B67] flex flex-wrap items-center justify-between gap-2"
        >
          <span>{t('verify.staff_notice')}</span>
          <button
            type="button"
            onClick={() => navigate('/admin')}
            className="font-bold text-[#1687C9] hover:underline cursor-pointer shrink-0"
          >
            {t('nav.dashboard')} →
          </button>
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-8 shadow-xs space-y-5">
        <div className="flex items-start gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-[#EFF7FC] text-[#1687C9] flex items-center justify-center shrink-0">
            <QrCode className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-sky-50 border border-sky-200 text-[11px] font-bold text-[#123B67]">
              <Ticket className="w-3 h-3 text-[#1687C9]" aria-hidden="true" />
              <span>{t('verify.guest_only_badge')}</span>
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#123B67] tracking-tight mt-2">
              {t('verify.title')}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
              {t('verify.guest_only_subtitle')}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="text"
              value={codeInput}
              onChange={(e) => setCodeInput(e.target.value)}
              placeholder={t('verify.placeholder')}
              aria-label={t('verify.input_aria')}
              className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-300 rounded-xl font-mono focus:outline-none focus:ring-2 focus:ring-[#1687C9]"
            />
          </div>
          <button
            type="submit"
            disabled={loading || !codeInput.trim()}
            data-testid="verify-ticket-submit"
            className="px-5 py-2.5 rounded-xl bg-[#1687C9] hover:bg-[#123B67] text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60 shrink-0"
          >
            {loading ? t('verify.checking') : t('verify.submit')}
          </button>
        </form>

        {guestCodes.length > 0 && (
          <div className="pt-1 space-y-2">
            <p className="text-[11px] font-semibold text-slate-500">{t('verify.my_codes_label')}</p>
            <div className="flex flex-wrap gap-2">
              {guestCodes.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => {
                    setCodeInput(item.code);
                    runVerify(item.code);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-sky-50 hover:border-sky-300 text-[11px] font-mono font-semibold text-[#123B67] cursor-pointer transition-colors"
                >
                  <span
                    className={`w-2 h-2 rounded-full ${item.hasTicket ? 'bg-emerald-500' : 'bg-amber-500'}`}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* RESULT: 1. REGISTERED E-TICKET */}
        {result && result.outcome === 'ticket_registered' && result.ticket && (
          <div
            data-testid="verify-result-registered"
            className={`p-5 rounded-xl border space-y-4 animate-tp-fade-up ${
              result.valid ? 'bg-emerald-50/70 border-emerald-200' : 'bg-amber-50/80 border-amber-200'
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                {result.valid ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <AlertCircle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <div>
                  <span className="inline-block px-2 py-0.5 rounded bg-white border border-slate-200 text-[10px] font-bold uppercase text-[#123B67] mb-1">
                    {t('verify.ticket_registered_badge')} ·{' '}
                    {getTicketStatusLabel(result.ticket.status, locale, data?.translations)}
                  </span>
                  <p className={`text-sm font-bold ${result.valid ? 'text-emerald-900' : 'text-amber-900'}`}>
                    {result.valid ? t('verify.valid_title') : t('verify.invalid_title')}
                  </p>
                  <p className="text-xs text-slate-700 mt-0.5">{result.message}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setPopupTicket(result.ticket!)}
                data-testid="reopen-eticket-popup"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#123B67] hover:bg-[#1687C9] text-white text-xs font-semibold cursor-pointer shrink-0"
              >
                <QrCode className="w-4 h-4" aria-hidden="true" />
                <span>{t('verify.open_popup')}</span>
              </button>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-slate-500 block">{t('verify.ticket_number')}</span>
                <span className="font-mono font-bold text-[#123B67]">{result.ticket.ticket_number}</span>
              </div>
              <div>
                <span className="text-slate-500 block">{t('verify.booking_code')}</span>
                <span className="font-mono font-semibold text-[#1687C9]">{result.ticket.booking_code}</span>
              </div>
              <div>
                <span className="text-slate-500 block">{t('verify.guest_name')}</span>
                <span className="font-semibold text-[#123B67]">{result.ticket.guest_name}</span>
              </div>
              <div>
                <span className="text-slate-500 block">{t('verify.guests_count')}</span>
                <span className="font-mono font-semibold text-[#123B67]">
                  {result.ticket.guests_count} {t('portal.participants_unit')}
                </span>
              </div>
              <div className="sm:col-span-2">
                <span className="text-slate-500 block">{t('verify.trip_service')}</span>
                <span className="font-semibold text-[#123B67]">{result.ticket.service_name}</span>
              </div>
              <div>
                <span className="text-slate-500 block">{t('verify.departure')}</span>
                <span className="font-mono text-[#123B67]">
                  {result.ticket.departure_date} {t('portal.date_to')} {result.ticket.return_date}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block">{t('verify.payment_status')}</span>
                <span className="font-semibold text-emerald-700">
                  {getPaymentStatusLabel(result.ticket.payment_status, locale, data?.translations)}
                </span>
              </div>
              <div className="sm:col-span-2">
                <span className="text-slate-500 block">{t('verify.meeting_point')}</span>
                <span className="text-slate-700">{result.ticket.meeting_point}</span>
              </div>
            </div>
          </div>
        )}

        {/* RESULT: 2. BOOKING FOUND, E-TICKET NOT ISSUED YET (SHOW SUPER ADMIN STATUS) */}
        {result && result.outcome === 'not_issued_yet' && info && bookingStyle && paymentStyle && (
          <div
            data-testid="verify-result-unissued"
            className="p-5 rounded-xl border border-amber-200 bg-amber-50/75 space-y-4 animate-tp-fade-up"
          >
            <div className="flex items-start gap-3">
              <Clock3 className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1 min-w-0">
                <span className="inline-block px-2 py-0.5 rounded bg-white border border-amber-200 text-[10px] font-bold uppercase text-amber-800">
                  {t('verify.not_issued_badge')}
                </span>
                <h2 className="text-sm sm:text-base font-bold text-[#123B67]">{info.status_headline}</h2>
                <p className="text-xs text-slate-700 leading-relaxed">{info.status_detail}</p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3 text-xs">
              <div className="flex flex-wrap items-center gap-2 pb-2 border-b border-slate-100">
                <span className="text-slate-500 font-semibold">{t('verify.superadmin_status_label')}:</span>
                <span className={`px-2.5 py-0.5 rounded-md border font-semibold ${bookingStyle.bg} ${bookingStyle.text}`}>
                  {t('verify.booking_status_label')}: {getStatusLabel(info.booking_status, locale, data?.translations)}
                </span>
                <span className={`px-2.5 py-0.5 rounded-md border font-semibold ${paymentStyle.bg} ${paymentStyle.text}`}>
                  {t('verify.payment_status')}: {getPaymentStatusLabel(info.payment_status, locale, data?.translations)}
                </span>
              </div>

              {(info.rejection_reason || info.admin_note) && (
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                  <span className="text-[11px] font-bold text-[#123B67] block">
                    {t('verify.admin_note_label')}
                  </span>
                  <p className="text-slate-700 leading-relaxed">{info.rejection_reason || info.admin_note}</p>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <span className="text-slate-500 block">{t('verify.booking_code')}</span>
                  <span className="font-mono font-bold text-[#1687C9]">{info.booking_code}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">{t('verify.guest_name')}</span>
                  <span className="font-semibold text-[#123B67]">{info.guest_name}</span>
                </div>
                <div className="sm:col-span-2">
                  <span className="text-slate-500 block">{t('verify.trip_service')}</span>
                  <span className="font-semibold text-[#123B67]">{info.service_name}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">{t('verify.departure')}</span>
                  <span className="font-mono text-[#123B67]">
                    {info.departure_date} {t('portal.date_to')} {info.return_date} ({info.guests_count}{' '}
                    {t('portal.participants_unit')})
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block">{t('verify.paid_label')} / {t('verify.remaining_label')}</span>
                  <span className="font-mono font-semibold text-[#123B67]">
                    {formatCurrencyForLocale(info.paid_amount, locale)} /{' '}
                    {formatCurrencyForLocale(info.remaining_amount, locale)}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => navigate('/portal')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1687C9] hover:bg-[#123B67] text-white text-xs font-semibold cursor-pointer"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t('verify.open_portal')}</span>
              </button>
              <a
                href={whatsappAdminUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t('verify.contact_admin_wa')}</span>
              </a>
            </div>
          </div>
        )}

        {/* RESULT: 3. NOT FOUND */}
        {result && result.outcome === 'not_found' && (
          <div
            data-testid="verify-result-not-found"
            className="p-5 rounded-xl border border-rose-200 bg-rose-50/70 space-y-3 animate-tp-fade-up"
          >
            <div className="flex items-start gap-3">
              <XCircle className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <span className="inline-block px-2 py-0.5 rounded bg-white border border-rose-200 text-[10px] font-bold uppercase text-rose-700">
                  {t('verify.not_issued_badge')}
                </span>
                <p className="text-sm font-bold text-rose-900">{t('verify.not_found_title')}</p>
                <p className="text-xs text-slate-700 leading-relaxed">{result.message}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => navigate('/portal')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#123B67] hover:bg-[#1687C9] text-white text-xs font-semibold cursor-pointer"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t('verify.open_portal')}</span>
              </button>
              <a
                href={whatsappAdminUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t('verify.contact_admin_wa')}</span>
              </a>
            </div>
          </div>
        )}
      </div>

      <ETicketQrModal
        ticket={popupTicket}
        authToken={authToken}
        onClose={() => setPopupTicket(null)}
      />
    </div>
  );
}
