import { useEffect, useState } from 'react';
import {
  Check,
  ClipboardCheck,
  Clock,
  ListOrdered,
  MapPin,
  MessageCircle,
  MinusCircle,
  Navigation,
  ShieldAlert,
  X,
} from 'lucide-react';
import type { Service } from '../types';
import { useApp } from '../context/AppContext';
import {
  convertIdrTextForLocale,
  formatServicePriceLabel,
  getCurrencyForLocale,
  normalizeServicePhotos,
} from '../utils/currency';
import { getLocalizedService } from '../utils/localize';
import { SafeImage } from './SafeImage';
import { ShareMenu } from './ShareMenu';

interface ServiceDetailModalProps {
  service: Service | null;
  onClose: () => void;
}

export function ServiceDetailModal({ service, onClose }: ServiceDetailModalProps) {
  const { data, locale, t, openBookingModal } = useApp();
  const [activeImg, setActiveImg] = useState(0);

  useEffect(() => {
    setActiveImg(0);
  }, [service?.id]);

  useEffect(() => {
    if (!service) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [service, onClose]);

  if (!service) return null;

  const loc = getLocalizedService(service, locale, data?.categories || []);
  const name = loc.name;
  const shortDesc = convertIdrTextForLocale(loc.short_description, locale);
  const fullDesc = convertIdrTextForLocale(loc.full_description, locale);
  const showShortSummary = Boolean(shortDesc && shortDesc.trim() && shortDesc.trim() !== fullDesc.trim());
  const durationLabel = convertIdrTextForLocale(loc.duration_label, locale);
  const meetingPoint = convertIdrTextForLocale(loc.meeting_point, locale);
  const currency = getCurrencyForLocale(locale);
  const priceLabel = formatServicePriceLabel(loc.price_label, service.price_idr, locale);
  const gallery = normalizeServicePhotos(service.gallery_images, service.featured_image);
  const currentImg = gallery[activeImg] || gallery[0] || service.featured_image;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-detail-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B2239]/65 backdrop-blur-sm p-2.5 sm:p-6 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden my-auto max-h-[calc(100dvh-1.25rem)] sm:max-h-[92dvh] flex flex-col"
      >
        {/* Top Modal Header */}
        <div className="flex items-center justify-between gap-3 sm:gap-4 px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-200 bg-[#F8FAFC] shrink-0">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 min-w-0">
            <span className="font-semibold text-[#1687C9] shrink-0">{loc.category_name}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 text-slate-600 min-w-0">
              <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
              <span className="truncate">{loc.location}</span>
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t('booking.close')}
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-[#123B67] hover:bg-slate-200/70 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto flex-1 p-4 sm:p-7">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Gallery Column */}
            <div className="lg:col-span-6 space-y-3">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <SafeImage
                  src={currentImg}
                  alt={name}
                  fallbackTitle={name}
                  priority
                  className="w-full h-full object-cover"
                />
                {gallery.length > 1 && (
                  <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-[#0B2239]/75 text-white font-mono text-[11px] font-semibold tabular-nums backdrop-blur-xs">
                    {activeImg + 1} / {gallery.length}
                  </span>
                )}
              </div>

              {gallery.length > 1 && (
                <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                  {gallery.map((img, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setActiveImg(i)}
                      aria-label={`${name} ${i + 1}`}
                      className={`w-20 aspect-[4/3] rounded-lg overflow-hidden border-2 shrink-0 transition-opacity cursor-pointer ${
                        activeImg === i
                          ? 'border-[#1687C9] opacity-100'
                          : 'border-transparent opacity-65 hover:opacity-100'
                      }`}
                    >
                      <SafeImage
                        src={img}
                        alt={`${name} ${i + 1}`}
                        fallbackTitle={name}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Detailed Copy & Specs Column */}
            <div className="lg:col-span-6 space-y-5">
              <div className="space-y-2">
                <h3
                  id="service-detail-modal-title"
                  className="text-xl sm:text-2xl font-extrabold text-[#123B67] tracking-tight leading-snug text-balance"
                >
                  {name}
                </h3>
                {showShortSummary && (
                  <p className="text-sm font-medium text-[#123B67]/90 leading-relaxed">
                    {shortDesc}
                  </p>
                )}
                {fullDesc && (
                  <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                    {fullDesc}
                  </p>
                )}
              </div>

              <div className="p-4 rounded-xl bg-[#F4F8FB] border border-slate-200/90 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs font-medium text-slate-500 whitespace-nowrap">
                    {t('services.transparent_rate')}
                  </span>
                  <span
                    data-testid="service-detail-currency-badge"
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-slate-200 font-mono text-[11px] font-bold text-[#1687C9]"
                  >
                    <span>{currency.symbol}</span>
                    <span>{currency.code}</span>
                  </span>
                </div>
                <span
                  data-testid="service-detail-price"
                  className="text-base sm:text-lg font-extrabold text-[#123B67] tabular-nums sm:text-right"
                >
                  {priceLabel}
                </span>
              </div>

              {(durationLabel || meetingPoint) && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {durationLabel && (
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-0.5">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        <Clock className="w-3.5 h-3.5 text-[#1687C9]" aria-hidden="true" />
                        <span>{t('services.duration_label')}</span>
                      </span>
                      <p className="text-xs sm:text-sm font-semibold text-[#123B67]">{durationLabel}</p>
                    </div>
                  )}
                  {meetingPoint && (
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-0.5">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        <Navigation className="w-3.5 h-3.5 text-[#1687C9]" aria-hidden="true" />
                        <span>{t('services.meeting_point')}</span>
                      </span>
                      <p className="text-xs sm:text-sm font-semibold text-[#123B67]">{meetingPoint}</p>
                    </div>
                  )}
                </div>
              )}

              {loc.facilities.length > 0 && (
                <div className="pt-3 border-t border-slate-200/80 space-y-2.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#123B67]">
                    {t('services.facilities')}
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
                    {loc.facilities.map((fac, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                        <Check className="w-4 h-4 text-[#1687C9] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{convertIdrTextForLocale(fac, locale)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {loc.itinerary && loc.itinerary.length > 0 && (
                <div className="pt-3 border-t border-slate-200/80 space-y-2.5">
                  <h4 className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#123B67]">
                    <ListOrdered className="w-3.5 h-3.5 text-[#1687C9]" aria-hidden="true" />
                    <span>{t('services.itinerary')}</span>
                  </h4>
                  <ol className="space-y-1.5">
                    {loc.itinerary.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                        <span className="font-mono text-[11px] font-bold text-[#1687C9] shrink-0 mt-0.5 tabular-nums">
                          {idx + 1}.
                        </span>
                        <span>{convertIdrTextForLocale(item, locale)}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {loc.exclusions && loc.exclusions.length > 0 && (
                <div className="pt-3 border-t border-slate-200/80 space-y-2.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#123B67]">
                    {t('services.exclusions')}
                  </h4>
                  <ul className="space-y-1.5">
                    {loc.exclusions.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600">
                        <MinusCircle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{convertIdrTextForLocale(item, locale)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {loc.requirements && loc.requirements.length > 0 && (
                <div className="pt-3 border-t border-slate-200/80 space-y-2.5">
                  <h4 className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#123B67]">
                    <ClipboardCheck className="w-3.5 h-3.5 text-[#1687C9]" aria-hidden="true" />
                    <span>{t('services.requirements')}</span>
                  </h4>
                  <ul className="space-y-1.5">
                    {loc.requirements.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                        <span className="font-mono text-[11px] font-bold text-[#1687C9] shrink-0 mt-0.5">•</span>
                        <span>{convertIdrTextForLocale(item, locale)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {loc.additional_info && (
                <div className="pt-3 border-t border-slate-200/80 space-y-1">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#123B67]">
                    {t('services.additional_info')}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                    {convertIdrTextForLocale(loc.additional_info, locale)}
                  </p>
                </div>
              )}

              {loc.cancellation_policy && (
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#123B67]">
                    <ShieldAlert className="w-3.5 h-3.5 text-[#1687C9]" aria-hidden="true" />
                    <span>{t('services.cancellation')}</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line">
                    {convertIdrTextForLocale(loc.cancellation_policy, locale)}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sticky Modal Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 px-4 sm:px-6 py-3.5 sm:py-4 border-t border-slate-200 bg-[#F8FAFC] shrink-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <ShareMenu
              title={name}
              text={loc.short_description}
              path={`/jelajah/${service.slug}`}
              compact
              align="left"
            />
            <a
              href={service.contact_whatsapp || data?.settings.whatsapp_link || 'https://wa.me/628214959955'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#123B67] bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#1687C9]" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs sm:text-sm font-medium text-slate-600 hover:text-[#123B67] rounded-lg cursor-pointer whitespace-nowrap shrink-0"
            >
              {t('booking.close')}
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                openBookingModal(service.id);
              }}
              className="px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#1687C9] hover:bg-[#123B67] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {t('services.book')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
