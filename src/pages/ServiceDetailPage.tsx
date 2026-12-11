import { useState } from 'react';
import { ArrowLeft, Check, ClipboardCheck, Clock, ListOrdered, MapPin, MessageCircle, MinusCircle, Navigation, ShieldAlert } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  convertIdrTextForLocale,
  formatServicePriceLabel,
  getCurrencyForLocale,
  normalizeServicePhotos,
} from '../utils/currency';
import { getLocalizedService } from '../utils/localize';
import { SafeImage } from '../components/SafeImage';
import { ShareMenu } from '../components/ShareMenu';

export function ServiceDetailPage({ slug }: { slug: string }) {
  const { data, locale, t, navigate, openBookingModal } = useApp();
  const service = data?.services.find((s) => s.slug === slug);
  const [activeImg, setActiveImg] = useState(0);

  if (!service) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold text-[#123B67]">{t('services.not_found')}</h1>
        <button
          type="button"
          onClick={() => navigate('/jelajah')}
          className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1687C9] rounded-lg cursor-pointer"
        >
          {t('services.back_catalog')}
        </button>
      </div>
    );
  }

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

  return (
    <div className="bg-white py-10 lg:py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500">
          <button
            type="button"
            onClick={() => navigate('/jelajah')}
            className="inline-flex items-center gap-1.5 font-semibold text-[#1687C9] hover:text-[#123B67] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t('nav.explore')}</span>
          </button>
          <span aria-hidden="true">/</span>
          <span>{loc.category_name}</span>
          <span aria-hidden="true">/</span>
          <span className="text-[#123B67] font-medium truncate">{name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Gallery */}
          <div className="lg:col-span-7 space-y-3">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
              <SafeImage
                src={gallery[activeImg] || service.featured_image}
                alt={name}
                priority
                className="w-full h-full object-cover"
              />
            </div>
            {gallery.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-1">
                {gallery.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveImg(i)}
                    className={`w-24 aspect-[4/3] rounded-lg overflow-hidden border-2 shrink-0 cursor-pointer ${
                      activeImg === i ? 'border-[#1687C9]' : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                  >
                    <SafeImage src={img} alt={`${name} ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info & Booking CTA */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-[#1687C9]">{loc.category_name}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  {loc.location}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#123B67] tracking-tight text-balance">
                {name}
              </h1>
            </div>

            <div className="p-4 rounded-xl bg-[#F4F8FB] border border-slate-200 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-slate-500">{t('services.transparent_rate')}</span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-slate-200 font-mono text-[11px] font-bold text-[#1687C9]">
                  <span>{currency.symbol}</span>
                  <span>{currency.code}</span>
                </span>
              </div>
              <p className="text-lg font-bold text-[#123B67] tabular-nums">{priceLabel}</p>
            </div>

            {(durationLabel || meetingPoint) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {durationLabel && (
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-0.5">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      <Clock className="w-3.5 h-3.5 text-[#1687C9]" aria-hidden="true" />
                      <span>{t('services.duration_label')}</span>
                    </span>
                    <p className="text-xs font-semibold text-[#123B67]">{durationLabel}</p>
                  </div>
                )}
                {meetingPoint && (
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-0.5">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      <Navigation className="w-3.5 h-3.5 text-[#1687C9]" aria-hidden="true" />
                      <span>{t('services.meeting_point')}</span>
                    </span>
                    <p className="text-xs font-semibold text-[#123B67]">{meetingPoint}</p>
                  </div>
                )}
              </div>
            )}

            {showShortSummary && (
              <p className="text-sm font-medium text-[#123B67]/90 leading-relaxed">
                {shortDesc}
              </p>
            )}

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line">
              {fullDesc}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => openBookingModal(service.id)}
                className="flex-1 min-w-[160px] px-5 py-3 text-sm font-semibold text-white bg-[#1687C9] hover:bg-[#123B67] rounded-lg transition-colors cursor-pointer"
              >
                {t('services.book')}
              </button>

              <a
                href={service.contact_whatsapp || data?.settings.whatsapp_link || 'https://wa.me/628214959955'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[#123B67] border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#1687C9]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>

              <ShareMenu title={name} text={loc.short_description} path={`/jelajah/${service.slug}`} />
            </div>

            {loc.facilities.length > 0 && (
              <div className="pt-4 border-t border-slate-200 space-y-3">
                <h2 className="text-sm font-bold text-[#123B67]">{t('services.facilities')}</h2>
                <ul className="space-y-2">
                  {loc.facilities.map((fac, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-[#1687C9] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{convertIdrTextForLocale(fac, locale)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {loc.itinerary && loc.itinerary.length > 0 && (
              <div className="pt-4 border-t border-slate-200 space-y-3">
                <h2 className="inline-flex items-center gap-2 text-sm font-bold text-[#123B67]">
                  <ListOrdered className="w-4 h-4 text-[#1687C9]" aria-hidden="true" />
                  <span>{t('services.itinerary')}</span>
                </h2>
                <ol className="space-y-2">
                  {loc.itinerary.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <span className="font-mono text-xs font-bold text-[#1687C9] shrink-0 mt-0.5 tabular-nums">
                        {idx + 1}.
                      </span>
                      <span>{convertIdrTextForLocale(item, locale)}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {loc.exclusions && loc.exclusions.length > 0 && (
              <div className="pt-4 border-t border-slate-200 space-y-3">
                <h2 className="text-sm font-bold text-[#123B67]">{t('services.exclusions')}</h2>
                <ul className="space-y-2">
                  {loc.exclusions.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <MinusCircle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{convertIdrTextForLocale(item, locale)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {loc.requirements && loc.requirements.length > 0 && (
              <div className="pt-4 border-t border-slate-200 space-y-3">
                <h2 className="inline-flex items-center gap-2 text-sm font-bold text-[#123B67]">
                  <ClipboardCheck className="w-4 h-4 text-[#1687C9]" aria-hidden="true" />
                  <span>{t('services.requirements')}</span>
                </h2>
                <ul className="space-y-2">
                  {loc.requirements.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <span className="font-mono text-xs font-bold text-[#1687C9] shrink-0 mt-0.5">•</span>
                      <span>{convertIdrTextForLocale(item, locale)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {loc.additional_info && (
              <div className="pt-4 border-t border-slate-200 space-y-1.5">
                <h2 className="text-sm font-bold text-[#123B67]">{t('services.additional_info')}</h2>
                <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                  {convertIdrTextForLocale(loc.additional_info, locale)}
                </p>
              </div>
            )}

            {loc.cancellation_policy && (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#123B67]">
                  <ShieldAlert className="w-4 h-4 text-[#1687C9]" aria-hidden="true" />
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
    </div>
  );
}
