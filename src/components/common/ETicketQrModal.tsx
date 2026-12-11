import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import QRCode from 'qrcode';
import { CheckCircle2, Download, MessageCircle, Printer, QrCode, X } from 'lucide-react';
import type { ETicket } from '../../types';
import { buildWhatsAppLink } from '../../utils/validation';
import { getPaymentStatusLabel, getTicketStatusLabel } from '../../utils/i18n';
import { useApp } from '../../context/AppContext';

interface Props {
  ticket: ETicket | null;
  authToken: string | null;
  onClose: () => void;
}

export function ETicketQrModal({ ticket, authToken, onClose }: Props) {
  const { t, locale, data } = useApp();
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    if (!ticket) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [ticket, onClose]);

  useEffect(() => {
    if (!ticket) {
      setQrDataUrl('');
      return;
    }
    const verifyUrl = `${window.location.origin}/verifikasi-tiket?code=${encodeURIComponent(ticket.ticket_number)}`;
    QRCode.toDataURL(verifyUrl, {
      width: 220,
      margin: 1,
      color: { dark: '#123B67', light: '#FFFFFF' },
    })
      .then(setQrDataUrl)
      .catch(() => setQrDataUrl(''));
  }, [ticket]);

  if (!ticket || typeof document === 'undefined') return null;

  const handleDownloadPdf = async () => {
    if (!authToken) return;
    setDownloading(true);
    try {
      const res = await fetch(`/api/tickets/${encodeURIComponent(ticket.ticket_number)}/pdf`, {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (!res.ok) return;
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${ticket.ticket_number}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setDownloading(false);
    }
  };

  const targetPhone = ticket.guest_phone || data?.settings.whatsapp_number || '628214959955';
  const whatsappShareUrl = buildWhatsAppLink(
    targetPhone,
    `${t('eticket.wa_intro').replace('{name}', ticket.guest_name)}\n${t('eticket.wa_ticket_no')}: ${ticket.ticket_number}\n${t('eticket.wa_booking_code')}: ${ticket.booking_code}\n${t('eticket.wa_trip')}: ${ticket.service_name}\n${t('eticket.wa_date')}: ${ticket.departure_date}\n${t('eticket.wa_guests')}: ${ticket.guests_count} ${t('portal.participants_unit')}\n${t('eticket.wa_meeting')}: ${ticket.meeting_point}\n${t('eticket.wa_verify')}: ${window.location.origin}/verifikasi-tiket?code=${encodeURIComponent(ticket.ticket_number)}`
  );

  const statusCls: Record<ETicket['status'], string> = {
    valid: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    used: 'bg-sky-50 text-[#123B67] border-sky-200',
    cancelled: 'bg-rose-50 text-rose-800 border-rose-200',
    invalid: 'bg-rose-50 text-rose-800 border-rose-200',
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="eticket-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1526]/60 backdrop-blur-xs p-2.5 sm:p-4 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[calc(100dvh-1.25rem)] sm:max-h-[90dvh] flex flex-col bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden my-auto animate-tp-scale-in"
      >
        <div className="bg-gradient-to-r from-[#123B67] to-[#1687C9] text-white px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <p className="text-[11px] uppercase tracking-wider text-sky-100 font-semibold">
              {t('eticket.official_title')}
            </p>
            <h2 id="eticket-modal-title" className="text-base sm:text-lg font-extrabold font-mono tracking-tight truncate">
              {ticket.ticket_number}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('eticket.close')}
            className="p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-4 sm:space-y-5 flex-1 overflow-y-auto text-xs">
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 items-center sm:items-start justify-between p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="space-y-2.5 flex-1 w-full">
              <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border font-semibold ${statusCls[ticket.status]}`}>
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{getTicketStatusLabel(ticket.status, locale, data?.translations)}</span>
              </div>
              <div>
                <p className="text-slate-500">{t('eticket.service_name')}</p>
                <p className="text-sm font-bold text-[#123B67]">{ticket.service_name}</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 pt-1">
                <div>
                  <p className="text-slate-500">{t('eticket.booking_code')}</p>
                  <p className="font-mono font-semibold text-[#123B67]">{ticket.booking_code}</p>
                </div>
                <div>
                  <p className="text-slate-500">{t('eticket.payment_status')}</p>
                  <p className="font-semibold text-[#1687C9]">
                    {getPaymentStatusLabel(ticket.payment_status, locale, data?.translations)}
                  </p>
                </div>
                <div>
                  <p className="text-slate-500">{t('eticket.departure')}</p>
                  <p className="font-mono font-semibold text-[#123B67]">{ticket.departure_date}</p>
                </div>
                <div>
                  <p className="text-slate-500">{t('eticket.return')}</p>
                  <p className="font-mono font-semibold text-[#123B67]">{ticket.return_date}</p>
                </div>
              </div>
            </div>

            <div className="shrink-0 flex flex-col items-center p-3 bg-white border border-slate-200 rounded-xl">
              {qrDataUrl ? (
                <img src={qrDataUrl} alt={`QR Code ${ticket.ticket_number}`} className="w-32 h-32 object-contain" />
              ) : (
                <div className="w-32 h-32 flex items-center justify-center text-slate-400">
                  <QrCode className="w-10 h-10" />
                </div>
              )}
              <span className="font-mono text-[10px] text-slate-500 mt-1">{t('eticket.scan_qr')}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border border-slate-200 space-y-2">
              <p className="font-bold text-[#123B67]">
                {t('eticket.buyer_participants')} ({ticket.guests_count} {t('portal.participants_unit')})
              </p>
              <p className="text-slate-700 font-semibold">{ticket.guest_name}</p>
              {(ticket.guest_email || ticket.guest_phone) && (
                <p className="text-slate-500 font-mono break-all">
                  {[ticket.guest_email, ticket.guest_phone].filter(Boolean).join(' · ')}
                </p>
              )}
              <div className="pt-1 border-t border-slate-100">
                <p className="text-[11px] font-semibold text-slate-500 mb-1">{t('eticket.participant_list')}</p>
                <ul className="list-disc pl-4 space-y-0.5 text-slate-700">
                  {ticket.participant_names.map((name, idx) => (
                    <li key={idx}>{name}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 space-y-2">
              <p className="font-bold text-[#123B67]">{t('eticket.meeting_ops')}</p>
              <p className="text-slate-700 leading-relaxed">{ticket.meeting_point}</p>
              <p className="text-slate-500">
                {t('eticket.field_admin')}: <strong className="text-[#123B67]">{ticket.admin_contact}</strong>
              </p>
              <div className="pt-1 border-t border-slate-100">
                <p className="text-[11px] font-semibold text-slate-500">{t('eticket.terms')}</p>
                <p className="text-slate-600 leading-relaxed mt-0.5">{ticket.terms}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-200 print:hidden">
            <a
              href={whatsappShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t('eticket.send_wa')}</span>
            </a>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 text-[#123B67] hover:bg-slate-50 font-semibold cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t('eticket.print')}</span>
              </button>
              {authToken && (
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  disabled={downloading}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1687C9] hover:bg-[#123B67] text-white font-semibold cursor-pointer disabled:opacity-60"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{downloading ? t('eticket.downloading') : t('eticket.download_pdf')}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
