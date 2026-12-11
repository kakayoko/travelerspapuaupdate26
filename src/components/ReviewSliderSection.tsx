import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MapPin,
  MessageSquarePlus,
  Quote,
  Send,
  Star,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getLocalizedTestimonial } from '../utils/localize';
import { validateTestimonialInput } from '../utils/validation';

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'TP';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export function ReviewSliderSection() {
  const { data, locale, t, refreshData } = useApp();
  const testimonials = data?.testimonials || [];
  const settings = data?.settings;

  const [guestName, setGuestName] = useState('');
  const [originCountry, setOriginCountry] = useState('');
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [quote, setQuote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const avgRating = useMemo(() => {
    if (testimonials.length === 0) return null;
    const sum = testimonials.reduce((acc, item) => acc + (Number(item.rating) || 5), 0);
    return (sum / testimonials.length).toFixed(1);
  }, [testimonials]);

  const syncScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) {
      setCanScrollPrev(false);
      setCanScrollNext(false);
      return;
    }
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanScrollPrev(el.scrollLeft > 4);
    setCanScrollNext(maxScroll > 4 && el.scrollLeft < maxScroll - 4);
    const step = 288;
    const idx = Math.round(el.scrollLeft / step);
    setActiveSlide(Math.max(0, Math.min(Math.max(0, testimonials.length - 1), idx)));
  }, [testimonials.length]);

  useEffect(() => {
    setActiveSlide(0);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
    const raf = requestAnimationFrame(syncScrollState);
    const el = trackRef.current;
    const ro = el && typeof ResizeObserver !== 'undefined' ? new ResizeObserver(syncScrollState) : null;
    if (el && ro) ro.observe(el);
    window.addEventListener('resize', syncScrollState);
    return () => {
      cancelAnimationFrame(raf);
      ro?.disconnect();
      window.removeEventListener('resize', syncScrollState);
    };
  }, [testimonials.length, syncScrollState]);

  const scrollByDirection = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 16 : 288;
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const scrollToSlide = (index: number) => {
    const el = trackRef.current;
    if (!el || testimonials.length === 0) return;
    const clamped = Math.max(0, Math.min(testimonials.length - 1, index));
    const card = el.children[clamped] as HTMLElement | undefined;
    if (card) {
      el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: 'smooth' });
    }
    setActiveSlide(clamped);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    const validation = validateTestimonialInput({
      guest_name: guestName,
      origin_country: originCountry,
      rating,
      quote,
    });

    if (!validation.valid) {
      setErrorMsg(t('reviews.error_required'));
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/public/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          guest_name: guestName.trim(),
          origin_country: originCountry.trim(),
          rating,
          quote: quote.trim(),
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(json.error || t('reviews.error_required'));
        return;
      }

      setGuestName('');
      setOriginCountry('');
      setRating(5);
      setQuote('');
      setSuccessMsg(t('reviews.success'));
      await refreshData();
      setActiveSlide(0);
      trackRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
      setTimeout(() => setSuccessMsg(''), 5000);
    } catch {
      setErrorMsg(t('reviews.error_required'));
    } finally {
      setSubmitting(false);
    }
  };

  const activeStars = hoverRating || rating;

  return (
    <section id="ulasan" className="py-10 lg:py-12 bg-[#F8FAFC] border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-5">
          {/* Sleek Compact Header + Inline Review Composer */}
          <div className="rounded-2xl bg-gradient-to-br from-[#0E2D50] via-[#123B67] to-[#154A7E] text-white p-4 sm:p-5 border border-[#1B4F85] space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3.5 border-b border-white/12">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 min-w-0">
                <h2 className="text-base sm:text-lg font-bold tracking-tight text-white">
                  {t('reviews.title')}
                </h2>

                {avgRating && (
                  <div className="inline-flex items-center gap-1.5 text-xs text-sky-100">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 shrink-0" aria-hidden="true" />
                    <span className="font-bold text-white tabular-nums">{avgRating} / 5</span>
                    <span className="text-white/40" aria-hidden="true">·</span>
                    <span className="tabular-nums text-sky-100/85">
                      {testimonials.length} {t('reviews.count_label')}
                    </span>
                  </div>
                )}

                <a
                  href={
                    settings?.google_maps_reviews_url ||
                    'https://www.google.com/maps/place/TravelersPapua/@-0.8728337,131.2484874,17z/data=!4m8!3m7!1s0x2d5eab285a0c80df:0xae726d488267e263!8m2!3d-0.8728337!4d131.2510623!9m1!1b1!16s%2Fg%2F11_0vsvsxf?entry=ttu'
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-200 hover:text-white transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5 text-sky-300 shrink-0" aria-hidden="true" />
                  <span>{t('reviews.google_cta')}</span>
                  <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                </a>
              </div>

              {/* Compact Star Rating Picker */}
              <div className="inline-flex items-center gap-2 self-start lg:self-auto px-3 py-1.5 rounded-lg bg-white/10 border border-white/15 shrink-0">
                <MessageSquarePlus className="w-3.5 h-3.5 text-sky-300 shrink-0" aria-hidden="true" />
                <span className="text-[11px] font-semibold text-sky-100">
                  {t('reviews.rating_label')}:
                </span>
                <div
                  className="inline-flex items-center gap-0.5"
                  role="radiogroup"
                  aria-label={t('reviews.rating_label')}
                  onMouseLeave={() => setHoverRating(0)}
                >
                  {[1, 2, 3, 4, 5].map((starValue) => {
                    const filled = starValue <= activeStars;
                    return (
                      <button
                        key={starValue}
                        type="button"
                        role="radio"
                        aria-checked={rating === starValue}
                        aria-label={`${starValue} / 5`}
                        onMouseEnter={() => setHoverRating(starValue)}
                        onClick={() => setRating(starValue)}
                        className="p-0.5 rounded transition-transform hover:scale-110 cursor-pointer"
                      >
                        <Star
                          className={`w-4 h-4 transition-colors ${
                            filled
                              ? 'fill-amber-400 text-amber-400'
                              : 'fill-transparent text-white/35'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
                <span className="text-xs font-bold text-white tabular-nums min-w-[2rem] text-right">
                  {rating}/5
                </span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-2.5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2.5 items-end">
                <div className="lg:col-span-3">
                  <label htmlFor="review-guest-name" className="block text-[11px] font-medium text-sky-100/90 mb-1">
                    {t('reviews.guest_name')} *
                  </label>
                  <input
                    id="review-guest-name"
                    name="guest_name"
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder={t('reviews.guest_name_placeholder')}
                    className="w-full h-[38px] px-3 rounded-lg bg-white/95 border border-white/20 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-300"
                  />
                </div>

                <div className="lg:col-span-2">
                  <label htmlFor="review-origin-country" className="block text-[11px] font-medium text-sky-100/90 mb-1">
                    {t('reviews.origin_country')} *
                  </label>
                  <input
                    id="review-origin-country"
                    name="origin_country"
                    type="text"
                    required
                    value={originCountry}
                    onChange={(e) => setOriginCountry(e.target.value)}
                    placeholder={t('reviews.origin_country_placeholder')}
                    className="w-full h-[38px] px-3 rounded-lg bg-white/95 border border-white/20 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-300"
                  />
                </div>

                <div className="sm:col-span-2 lg:col-span-5">
                  <label htmlFor="review-quote" className="block text-[11px] font-medium text-sky-100/90 mb-1">
                    {t('reviews.quote_label')} *
                  </label>
                  <input
                    id="review-quote"
                    name="quote"
                    type="text"
                    required
                    maxLength={600}
                    value={quote}
                    onChange={(e) => setQuote(e.target.value)}
                    placeholder={t('reviews.quote_placeholder')}
                    className="w-full h-[38px] px-3 rounded-lg bg-white/95 border border-white/20 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-300"
                  />
                </div>

                <div className="sm:col-span-2 lg:col-span-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full h-[38px] inline-flex items-center justify-center gap-1.5 px-4 rounded-lg bg-[#1687C9] hover:bg-sky-500 disabled:opacity-60 text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{submitting ? t('reviews.submitting') : t('reviews.submit')}</span>
                  </button>
                </div>
              </div>

              {errorMsg && (
                <p className="text-xs font-medium text-rose-100 bg-rose-500/30 border border-rose-300/40 rounded-lg px-3 py-2">
                  {errorMsg}
                </p>
              )}

              {successMsg && (
                <p className="text-xs font-medium text-emerald-100 bg-emerald-500/25 border border-emerald-300/40 rounded-lg px-3 py-2">
                  {successMsg}
                </p>
              )}
            </form>
          </div>

          {/* Modern Compact Card Slider */}
          {testimonials.length === 0 ? (
            <div className="p-6 rounded-xl border border-dashed border-slate-300 bg-white/70 text-center text-sm text-slate-500">
              {t('reviews.empty')}
            </div>
          ) : (
            <div className="space-y-3.5">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-[#123B67] tracking-tight">
                    {t('reviews.recent_title')}
                  </h3>
                  <span className="text-xs font-mono text-slate-400 tabular-nums">
                    ({testimonials.length})
                  </span>
                </div>

                {(canScrollPrev || canScrollNext) && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => scrollByDirection(-1)}
                      disabled={!canScrollPrev}
                      aria-label={t('reviews.prev')}
                      className="w-8 h-8 rounded-full border border-slate-200 bg-white hover:bg-[#123B67] hover:text-white hover:border-[#123B67] disabled:opacity-35 disabled:pointer-events-none text-[#123B67] flex items-center justify-center shadow-xs transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollByDirection(1)}
                      disabled={!canScrollNext}
                      aria-label={t('reviews.next')}
                      className="w-8 h-8 rounded-full border border-slate-200 bg-white hover:bg-[#123B67] hover:text-white hover:border-[#123B67] disabled:opacity-35 disabled:pointer-events-none text-[#123B67] flex items-center justify-center shadow-xs transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              <div
                ref={trackRef}
                onScroll={syncScrollState}
                className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {testimonials.map((item) => {
                  const loc = getLocalizedTestimonial(item, locale);
                  const starCount = Math.max(1, Math.min(5, Math.round(item.rating || 5)));
                  return (
                    <article
                      key={item.id}
                      className="w-[262px] sm:w-[274px] shrink-0 snap-start rounded-xl bg-white border border-slate-200/90 border-t-2 border-t-[#1687C9]/70 p-4 shadow-xs hover:shadow-md hover:border-[#1687C9] transition-all flex flex-col justify-between min-h-[188px]"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-0.5" aria-label={`${starCount} / 5`}>
                            {Array.from({ length: 5 }).map((_, idx) => (
                              <Star
                                key={idx}
                                className={`w-3.5 h-3.5 ${
                                  idx < starCount
                                    ? 'fill-amber-400 text-amber-400'
                                    : 'fill-transparent text-slate-200'
                                }`}
                              />
                            ))}
                            <span className="ml-1.5 text-[11px] font-bold text-[#123B67] tabular-nums">
                              {starCount}.0
                            </span>
                          </div>
                          <Quote className="w-3.5 h-3.5 text-sky-200 shrink-0" aria-hidden="true" />
                        </div>

                        <p className="text-[13px] text-slate-700 leading-relaxed line-clamp-4">
                          “{loc.quote}”
                        </p>
                      </div>

                      <footer className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div
                            className="w-8 h-8 rounded-full bg-gradient-to-br from-[#123B67] to-[#1687C9] text-white text-[11px] font-bold flex items-center justify-center shrink-0"
                            aria-hidden="true"
                          >
                            {getInitials(item.guest_name)}
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-[#123B67] truncate">
                              {item.guest_name}
                            </p>
                            <p className="text-[11px] text-slate-500 truncate">
                              {loc.origin_country}
                            </p>
                          </div>
                        </div>
                        {item.visit_date && (
                          <time className="text-[10px] font-mono text-slate-400 tabular-nums shrink-0">
                            {item.visit_date}
                          </time>
                        )}
                      </footer>
                    </article>
                  );
                })}
              </div>

              {(canScrollPrev || canScrollNext) && testimonials.length > 1 && (
                <div className="flex items-center justify-center gap-1.5 pt-1">
                  {testimonials.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToSlide(idx)}
                      aria-label={`Slide ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        idx === activeSlide
                          ? 'w-6 bg-[#123B67]'
                          : 'w-1.5 bg-slate-300 hover:bg-slate-400'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
