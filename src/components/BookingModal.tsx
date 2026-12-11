import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ListOrdered,
  LogIn,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Ticket,
  UserPlus,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  convertIdrTextForLocale,
  formatServicePriceLabel,
  normalizeServicePhotos,
} from '../utils/currency';
import { getLocalizedService } from '../utils/localize';
import { buildWhatsAppLink } from '../utils/validation';
import { SafeImage } from './SafeImage';

export function BookingModal() {
  const {
    data,
    locale,
    authUser,
    bookingModalOpen,
    bookingInitialServiceId,
    closeBookingModal,
    navigate,
    t,
  } = useApp();

  const [activeImg, setActiveImg] = useState(0);

  useEffect(() => {
    setActiveImg(0);
  }, [bookingModalOpen, bookingInitialServiceId]);

  useEffect(() => {
    if (!bookingModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeBookingModal();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [bookingModalOpen, closeBookingModal]);

  if (!bookingModalOpen) return null;

  const services = data?.services || [];
  const categories = data?.categories || [];
  const selectedService = bookingInitialServiceId
    ? services.find((s) => s.id === Number(bookingInitialServiceId))
    : undefined;
  const localizedService = selectedService
    ? getLocalizedService(selectedService, locale, categories)
    : null;

  const photos = selectedService
    ? normalizeServicePhotos(selectedService.gallery_images, selectedService.featured_image)
    : [];
  const currentImg = photos[activeImg] || photos[0] || '';

  const convertedPriceLabel =
    selectedService && localizedService
      ? formatServicePriceLabel(localizedService.price_label, selectedService.price_idr, locale)
      : '';

  const descriptionText = localizedService
    ? convertIdrTextForLocale(
        localizedService.full_description || localizedService.short_description,
        locale
      )
    : '';

  const itineraryItems = localizedService?.itinerary
    ? localizedService.itinerary.map((item) => convertIdrTextForLocale(item, locale))
    : [];

  const handleGoToPortal = (mode: 'register' | 'login' | 'new_booking') => {
    const params = new URLSearchParams(
      mode === 'new_booking' ? { tab: 'new_booking' } : { mode }
    );
    if (selectedService) {
      params.set('service_id', String(selectedService.id));
    }
    closeBookingModal();
    navigate(`/portal?${params.toString()}`);
  };

  const whatsappMessage = localizedService
    ? t('booking_gate.wa_prefill_service').replace('{service}', localizedService.name)
    : t('booking_gate.wa_prefill');

  const whatsappAdminUrl = buildWhatsAppLink(
    data?.settings.whatsapp_number || '628214959955',
    whatsappMessage
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={closeBookingModal}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#123B67]/55 backdrop-blur-xs p-2.5 sm:p-4 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[calc(100dvh-1.25rem)] sm:max-h-[90dvh] flex flex-col bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden my-auto animate-tp-scale-in"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 sm:gap-4 px-4 sm:px-6 py-4 sm:py-5 border-b border-slate-200 bg-[#F8FAFC] shrink-0">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#1687C9]/10 text-[#1687C9] flex items-center justify-center shrink-0 mt-0.5">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2 id="booking-modal-title" className="text-base sm:text-lg font-bold text-[#123B67] leading-snug">
                {localizedService ? localizedService.name : t('booking_gate.title')}
              </h2>
              <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                {localizedService ? (
                  <span className="inline-flex flex-wrap items-center gap-1.5">
                    <span className="font-semibold text-[#1687C9]">{localizedService.category_name}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-400" aria-hidden="true" />
                      {localizedService.location}
                    </span>
                  </span>
                ) : (
                  t('booking_gate.subtitle')
                )}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeBookingModal}
            aria-label={t('booking.close')}
            className="p-2 text-slate-500 hover:text-[#123B67] rounded-lg hover:bg-slate-200/60 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 space-y-4 sm:space-y-5 flex-1 overflow-y-auto">
          {selectedService && localizedService && (
            <div className="space-y-4">
              {/* Photo Gallery (strictly capped at 5 photos) */}
              {photos.length > 0 && (
                <div data-testid="booking-modal-gallery" className="space-y-2.5">
                  <div className="relative aspect-[16/9] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                    <SafeImage
                      src={currentImg}
                      alt={localizedService.name}
                      fallbackTitle={localizedService.name}
                      priority
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-md bg-[#0B2239]/80 text-white font-mono text-[11px] font-semibold tabular-nums backdrop-blur-xs">
                      {activeImg + 1} / {photos.length}
                    </span>
                  </div>

                  {photos.length > 1 && (
                    <div className="grid grid-cols-5 gap-2">
                      {photos.map((img, idx) => (
                        <button
                          key={`${img}-${idx}`}
                          type="button"
                          onClick={() => setActiveImg(idx)}
                          data-testid={`booking-modal-thumb-${idx}`}
                          aria-label={`${localizedService.name} ${idx + 1}`}
                          className={`aspect-[4/3] rounded-lg overflow-hidden border-2 transition-opacity cursor-pointer ${
                            activeImg === idx
                              ? 'border-[#1687C9] opacity-100'
                              : 'border-slate-200 opacity-70 hover:opacity-100'
                          }`}
                        >
                          <SafeImage
                            src={img}
                            alt={`${localizedService.name} ${idx + 1}`}
                            fallbackTitle={localizedService.name}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Price Banner */}
              <div className="px-4 py-3 rounded-xl bg-sky-50 border border-sky-200 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                <span className="text-[11px] font-semibold uppercase tracking-wide text-[#1687C9]">
                  {t('services.transparent_rate')}
                </span>
                <span
                  data-testid="booking-modal-price"
                  className="text-sm sm:text-base font-extrabold text-[#123B67] tabular-nums"
                >
                  {convertedPriceLabel}
                </span>
              </div>

              {/* Description */}
              {descriptionText && (
                <div className="space-y-1.5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#123B67]">
                    {t('services.description_label')}
                  </h3>
                  <p
                    data-testid="booking-modal-description"
                    className="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line"
                  >
                    {descriptionText}
                  </p>
                </div>
              )}

              {/* Itinerary */}
              <div
                data-testid="booking-modal-itinerary"
                className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 space-y-2.5"
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#123B67]">
                  <ListOrdered className="w-4 h-4 text-[#1687C9]" aria-hidden="true" />
                  <span>{t('services.itinerary')}</span>
                </div>
                {itineraryItems.length > 0 ? (
                  <ol className="space-y-2">
                    {itineraryItems.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                        <span className="w-5 h-5 rounded-md bg-[#1687C9]/15 text-[#123B67] font-mono text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                          {idx + 1}
                        </span>
                        <span className="leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p className="text-xs text-slate-600">{t('services.no_itinerary')}</p>
                )}
              </div>
            </div>
          )}

          {!localizedService && (
            <>
              <p className="text-sm text-slate-700 leading-relaxed">
                {t('booking_gate.intro')}
              </p>

              <ul className="space-y-2.5 bg-slate-50 border border-slate-200/80 rounded-xl p-4">
                <li className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[#1687C9] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{t('booking_gate.benefit_1')}</span>
                </li>
                <li className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[#1687C9] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{t('booking_gate.benefit_2')}</span>
                </li>
                <li className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                  <Ticket className="w-4 h-4 text-[#1687C9] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{t('booking_gate.benefit_3')}</span>
                </li>
              </ul>
            </>
          )}

          {/* Primary Account Actions */}
          {authUser?.role_slug === 'guest' ? (
            <button
              type="button"
              onClick={() => handleGoToPortal('new_booking')}
              data-testid="booking-gate-continue-portal-btn"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#1687C9] hover:bg-[#123B67] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>{t('booking_gate.continue_portal_btn')}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => handleGoToPortal('register')}
                data-testid="booking-gate-register-btn"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#1687C9] hover:bg-[#123B67] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <UserPlus className="w-4 h-4" aria-hidden="true" />
                <span>{t('booking_gate.register_btn')}</span>
              </button>
              <button
                type="button"
                onClick={() => handleGoToPortal('login')}
                data-testid="booking-gate-login-btn"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-[#123B67] text-sm font-semibold transition-colors cursor-pointer"
              >
                <LogIn className="w-4 h-4" aria-hidden="true" />
                <span>{t('booking_gate.login_btn')}</span>
              </button>
            </div>
          )}

          {/* WhatsApp Admin Support Section */}
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 space-y-3">
            <div className="space-y-1">
              <p className="text-xs sm:text-sm font-bold text-emerald-950">
                {t('booking_gate.question_title')}
              </p>
              <p className="text-xs text-emerald-900/90 leading-relaxed">
                {t('booking_gate.question_desc')}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <a
                href={whatsappAdminUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="booking-gate-whatsapp-btn"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{t('booking_gate.whatsapp_btn')}</span>
              </a>
              <button
                type="button"
                onClick={closeBookingModal}
                className="px-3 py-2 text-xs font-medium text-slate-600 hover:text-[#123B67] rounded-lg cursor-pointer"
              >
                {t('booking.close')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
