import { Printer, Receipt, X } from 'lucide-react';
import type { Booking, PaymentBankAccount, PaymentTransaction } from '../../types';
import { formatCurrencyForLocale } from '../../utils/currency';
import { getPaymentStatusLabel } from '../../utils/i18n';
import { getLocalizedService } from '../../utils/localize';
import { useApp } from '../../context/AppContext';

interface Props {
  booking: Booking | null;
  payments: PaymentTransaction[];
  banks?: PaymentBankAccount[];
  onClose: () => void;
}

export function InvoiceReceiptModal({ booking, payments, banks = [], onClose }: Props) {
  const { t, locale, data } = useApp();
  if (!booking) return null;
  const bookingPayments = payments.filter((p) => p.booking_id === booking.id);
  const matchedService = data?.services.find((s) => s.id === booking.service_id);
  const serviceName = matchedService
    ? getLocalizedService(matchedService, locale, data?.categories || []).name
    : booking.service_name;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="invoice-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1526]/60 backdrop-blur-xs p-2.5 sm:p-4 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[calc(100dvh-1.25rem)] sm:max-h-[90dvh] flex flex-col bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden my-auto animate-tp-scale-in"
      >
        <div className="px-4 sm:px-6 py-3.5 sm:py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-[#123B67] text-white flex items-center justify-center shrink-0">
              <Receipt className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2 id="invoice-modal-title" className="text-sm sm:text-base font-extrabold text-[#123B67] truncate">
                {t('invoice.title')}
              </h2>
              <p className="text-xs font-mono text-[#1687C9] truncate">{booking.booking_code}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('invoice.close')}
            className="p-2 rounded-lg text-slate-400 hover:text-[#123B67] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-5 text-xs flex-1 overflow-y-auto">
          <div className="flex flex-wrap justify-between gap-4 border-b border-slate-100 pb-4">
            <div className="space-y-1">
              <p className="text-slate-500">{t('invoice.billed_to')}</p>
              <p className="text-sm font-bold text-[#123B67]">{booking.full_name}</p>
              <p className="text-slate-600">
                {booking.email} · {booking.whatsapp}
              </p>
              <p className="text-slate-500">
                {t('invoice.origin')}: {booking.country}
              </p>
            </div>
            <div className="space-y-1 text-left sm:text-right">
              <p className="text-slate-500">{t('invoice.payment_status')}</p>
              <p className="text-sm font-bold text-[#1687C9]">
                {getPaymentStatusLabel(booking.payment_status, locale, data?.translations)}
              </p>
              <p className="font-mono text-slate-500">
                {t('invoice.order_date')}: {booking.created_at.slice(0, 10)}
              </p>
              <p className="font-mono text-slate-500">
                {t('invoice.schedule')}: {booking.arrival_date} {t('portal.date_to')} {booking.departure_date}
              </p>
            </div>
          </div>

          <div className="border border-slate-200 rounded-xl overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="py-2.5 px-4 font-semibold">{t('invoice.service_desc')}</th>
                  <th className="py-2.5 px-4 font-semibold text-right">{t('invoice.participants')}</th>
                  <th className="py-2.5 px-4 font-semibold text-right">{t('invoice.total_bill')}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="py-3 px-4">
                    <p className="font-semibold text-[#123B67]">{serviceName}</p>
                    <p className="text-[11px] text-slate-500">
                      {t('invoice.departure_prefix')} {booking.arrival_date} {t('portal.date_to')} {booking.departure_date}
                    </p>
                  </td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums">
                    {booking.guests_count} {t('portal.participants_unit')}
                  </td>
                  <td className="py-3 px-4 text-right font-mono font-bold text-[#123B67] tabular-nums">
                    {formatCurrencyForLocale(booking.total_amount, locale)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-slate-500">{t('invoice.min_dp')}</p>
              <p className="text-sm font-bold font-mono text-[#123B67] mt-0.5 tabular-nums">
                {formatCurrencyForLocale(booking.dp_required_amount, locale)}
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
              <p className="text-emerald-700">{t('invoice.verified_paid')}</p>
              <p className="text-sm font-bold font-mono text-emerald-800 mt-0.5 tabular-nums">
                {formatCurrencyForLocale(booking.paid_amount, locale)}
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-sky-50 border border-sky-200">
              <p className="text-[#123B67]">{t('invoice.remaining')}</p>
              <p className="text-sm font-bold font-mono text-[#1687C9] mt-0.5 tabular-nums">
                {formatCurrencyForLocale(booking.remaining_amount, locale)}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <p className="font-bold text-[#123B67]">
              {t('invoice.history_title')} ({bookingPayments.length})
            </p>
            {bookingPayments.length === 0 ? (
              <p className="text-slate-500">{t('invoice.no_payments')}</p>
            ) : (
              <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl">
                {bookingPayments.map((p) => (
                  <div key={p.id} className="p-3 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-mono font-semibold text-[#123B67]">
                        {p.payment_code} · {p.payment_kind.toUpperCase()}
                      </p>
                      <p className="text-slate-500">
                        {p.transfer_date} · {t('invoice.sender')}: {p.sender_name} ({p.bank_method})
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono font-bold text-[#123B67] tabular-nums">
                        {formatCurrencyForLocale(p.amount, locale)}
                      </p>
                      <p
                        className={`text-[11px] font-semibold ${
                          p.status === 'verified'
                            ? 'text-emerald-700'
                            : p.status === 'rejected'
                              ? 'text-rose-600'
                              : 'text-amber-700'
                        }`}
                      >
                        {p.status === 'verified'
                          ? `${t('invoice.verified_by')} (${p.verified_by_name || 'Admin'})`
                          : p.status === 'rejected'
                            ? t('invoice.rejected')
                            : t('invoice.awaiting_verification')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {banks.length > 0 && booking.remaining_amount > 0 && (
            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-1.5">
              <p className="font-bold text-[#123B67]">{t('invoice.official_banks')}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {banks.map((b) => (
                  <div key={b.id} className="p-2.5 bg-white rounded-lg border border-slate-200">
                    <p className="font-semibold text-[#123B67]">{b.bank_name}</p>
                    <p className="font-mono text-[#1687C9] font-bold">{b.account_number}</p>
                    <p className="text-[11px] text-slate-500">
                      {t('invoice.account_holder_prefix')} {b.account_holder}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-200 print:hidden">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#123B67] hover:bg-[#1687C9] text-white font-semibold cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t('invoice.print')}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
