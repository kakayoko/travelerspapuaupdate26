import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getLocalizedGallery } from '../utils/localize';
import { SafeImage } from '../components/SafeImage';

export function GalleryPage() {
  const { data, locale, t } = useApp();
  const galleries = data?.galleries || [];

  const [selectedLocation, setSelectedLocation] = useState<string>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const locations = useMemo(() => {
    const map = new Map<string, string>();
    galleries.forEach((item) => {
      const raw = item.location?.trim();
      if (raw && !map.has(raw)) {
        map.set(raw, getLocalizedGallery(item, locale).location || raw);
      }
    });
    return Array.from(map.entries()).map(([raw, label]) => ({ raw, label }));
  }, [galleries, locale]);

  const filtered = useMemo(() => {
    if (selectedLocation === 'all') return galleries;
    return galleries.filter((item) => item.location === selectedLocation);
  }, [galleries, selectedLocation]);

  const activeItem = activeIndex !== null ? filtered[activeIndex] ?? null : null;
  const activeLocalized = activeItem ? getLocalizedGallery(activeItem, locale) : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight' && filtered.length > 1) {
        setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % filtered.length));
      } else if (e.key === 'ArrowLeft' && filtered.length > 1) {
        setActiveIndex((prev) => (prev === null ? 0 : (prev - 1 + filtered.length) % filtered.length));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, filtered.length]);

  return (
    <div className="bg-white py-14 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2.5 max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#1687C9] uppercase">
            {t('gallery.title')}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#123B67]">
            {t('gallery.subtitle')}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {t('gallery.description')}
          </p>
        </div>

        {locations.length > 1 && (
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl w-fit max-w-full">
            <button
              type="button"
              onClick={() => {
                setSelectedLocation('all');
                setActiveIndex(null);
              }}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedLocation === 'all'
                  ? 'bg-white text-[#123B67] shadow-xs'
                  : 'text-slate-600 hover:text-[#123B67]'
              }`}
            >
              {t('gallery.all_locations')}
            </button>
            {locations.map((loc) => (
              <button
                key={loc.raw}
                type="button"
                onClick={() => {
                  setSelectedLocation(loc.raw);
                  setActiveIndex(null);
                }}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedLocation === loc.raw
                    ? 'bg-white text-[#123B67] shadow-xs'
                    : 'text-slate-600 hover:text-[#123B67]'
                }`}
              >
                {loc.label}
              </button>
            ))}
          </div>
        )}

        {filtered.length === 0 ? (
          <div className="py-16 text-center border border-slate-200 rounded-2xl bg-slate-50">
            <p className="text-sm text-slate-600">{t('gallery.empty')}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item, idx) => {
              const locItem = getLocalizedGallery(item, locale);
              return (
                <figure
                  key={item.id}
                  className="group bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-[#1687C9]/60 transition-colors flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`${t('gallery.view_photo')} ${locItem.title}`}
                    className="block w-full aspect-[4/3] bg-slate-100 overflow-hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#1687C9]"
                  >
                    <SafeImage
                      src={item.image_url}
                      alt={locItem.title}
                      fallbackTitle={locItem.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-103"
                    />
                  </button>
                  <figcaption className="p-5 space-y-2 flex-1 flex flex-col">
                    {locItem.location && (
                      <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1687C9]">
                        <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{locItem.location}</span>
                      </div>
                    )}
                    <h2 className="text-base font-bold text-[#123B67] leading-snug">{locItem.title}</h2>
                    {locItem.caption && (
                      <p className="text-sm text-slate-600 leading-relaxed">{locItem.caption}</p>
                    )}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        )}
      </div>

      {activeItem && activeLocalized && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLocalized.title}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B2545]/85 p-2.5 sm:p-4 backdrop-blur-xs overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[calc(100dvh-1.25rem)] sm:max-h-[92dvh] flex flex-col bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-2xl my-auto"
          >
            <div className="relative bg-[#0B2545] aspect-[16/10] sm:aspect-[16/9] max-h-[55dvh] sm:max-h-[65dvh] shrink-0">
              <SafeImage
                src={activeItem.image_url}
                alt={activeLocalized.title}
                fallbackTitle={activeLocalized.title}
                className="w-full h-full object-contain"
              />
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label={t('gallery.close_preview')}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#123B67]/85 hover:bg-[#1687C9] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {filtered.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        prev === null ? 0 : (prev - 1 + filtered.length) % filtered.length
                      )
                    }
                    aria-label={t('gallery.prev_photo')}
                    className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#123B67]/85 hover:bg-[#1687C9] text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % filtered.length))
                    }
                    aria-label={t('gallery.next_photo')}
                    className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#123B67]/85 hover:bg-[#1687C9] text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-4 sm:p-6 space-y-1.5 overflow-y-auto">
              {activeLocalized.location && (
                <p className="text-xs font-semibold text-[#1687C9] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{activeLocalized.location}</span>
                </p>
              )}
              <h3 className="text-base sm:text-lg font-bold text-[#123B67]">{activeLocalized.title}</h3>
              {activeLocalized.caption && (
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{activeLocalized.caption}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
