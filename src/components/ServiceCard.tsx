import { ArrowUpRight, MapPin, Maximize2 } from 'lucide-react';
import type { Service } from '../types';
import { useApp } from '../context/AppContext';
import { formatServicePriceLabel, normalizeServicePhotos } from '../utils/currency';
import { getLocalizedService } from '../utils/localize';
import { SafeImage } from './SafeImage';
import { ShareMenu } from './ShareMenu';

interface ServiceCardProps {
  service: Service;
  compact?: boolean;
  onOpenDetail?: (service: Service) => void;
}

export function ServiceCard({ service, compact = false, onOpenDetail }: ServiceCardProps) {
  const { data, locale, t, navigate, openBookingModal } = useApp();

  const localized = getLocalizedService(service, locale, data?.categories || []);
  const name = localized.name;
  const shortDesc = localized.short_description;
  const priceLabel = formatServicePriceLabel(localized.price_label, service.price_idr, locale);
  const coverImage = normalizeServicePhotos(service.gallery_images, service.featured_image)[0] || service.featured_image;

  const handleDetail = () => {
    if (onOpenDetail) {
      onOpenDetail(service);
    } else {
      navigate(`/jelajah/${service.slug}`);
    }
  };

  if (compact) {
    return (
      <article className="group flex flex-col justify-between bg-white border border-slate-200/90 rounded-2xl p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1687C9]/60 hover:shadow-md">
        <button
          type="button"
          onClick={handleDetail}
          className="w-full flex items-center gap-3.5 text-left cursor-pointer"
        >
          <div className="w-20 h-20 sm:w-22 sm:h-22 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200/60">
            <SafeImage
              src={coverImage}
              alt={name}
              fallbackTitle={name}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>

          <div className="flex-1 min-w-0 space-y-1">
            <div className="flex items-center gap-1.5 text-[11px] text-slate-500 min-w-0">
              <span className="font-semibold text-[#1687C9] shrink-0">
                {localized.category_name}
              </span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{localized.location}</span>
            </div>

            <h3 className="text-sm font-bold text-[#123B67] leading-snug line-clamp-2 group-hover:text-[#1687C9] transition-colors">
              {name}
            </h3>

            <p className="text-xs font-bold text-[#123B67]/90 tabular-nums pt-0.5 truncate">
              {priceLabel}
            </p>
          </div>
        </button>

        <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleDetail}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-semibold text-[#123B67] bg-slate-100 hover:bg-slate-200/80 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Maximize2 className="w-3 h-3 text-[#1687C9]" aria-hidden="true" />
            <span>{t('services.view_detail')}</span>
          </button>

          <button
            type="button"
            onClick={() => openBookingModal(service.id)}
            className="inline-flex items-center justify-center px-3.5 py-1.5 text-[11px] font-semibold text-white bg-[#1687C9] hover:bg-[#123B67] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t('services.book')}
          </button>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col bg-white border border-slate-200 rounded-xl transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#1687C9]/60">
      <a
        href={`/jelajah/${service.slug}`}
        onClick={(e) => {
          e.preventDefault();
          handleDetail();
        }}
        className="block aspect-[4/3] overflow-hidden rounded-t-xl bg-slate-100"
      >
        <SafeImage
          src={coverImage}
          alt={name}
          fallbackTitle={name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </a>

      <div className="flex-1 flex flex-col p-5 space-y-3">
        {/* Zero-pill metadata */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
          <span className="font-medium text-[#1687C9]">{localized.category_name}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="w-3 h-3 text-slate-400" aria-hidden="true" />
            {localized.location}
          </span>
        </div>

        <h3 className="text-base font-bold text-[#123B67] leading-snug">
          <a
            href={`/jelajah/${service.slug}`}
            onClick={(e) => {
              e.preventDefault();
              handleDetail();
            }}
            className="hover:text-[#1687C9] transition-colors"
          >
            {name}
          </a>
        </h3>

        <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed flex-1">
          {shortDesc}
        </p>

        <div className="pt-2 border-t border-slate-100">
          <p className="text-xs font-semibold text-[#123B67] tabular-nums">{priceLabel}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            onClick={handleDetail}
            className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold text-[#123B67] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{t('services.view_detail')}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => openBookingModal(service.id)}
            className="inline-flex items-center justify-center px-3.5 py-2 text-xs font-semibold text-white bg-[#1687C9] hover:bg-[#123B67] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t('services.book')}
          </button>

          <ShareMenu title={name} text={shortDesc} path={`/jelajah/${service.slug}`} compact />
        </div>
      </div>
    </article>
  );
}
