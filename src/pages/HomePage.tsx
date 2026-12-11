import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ExternalLink,
  MessageCircle,
  Play,
  Youtube,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { convertIdrTextForLocale } from '../utils/currency';
import { getLocalizedGuide, getLocalizedSettings } from '../utils/localize';
import { SafeImage } from '../components/SafeImage';
import { EbookSlider } from '../components/EbookSlider';
import { ServiceCard } from '../components/ServiceCard';
import { ServiceDetailModal } from '../components/ServiceDetailModal';
import { ShareMenu } from '../components/ShareMenu';
import { FaqSection } from '../components/FaqSection';
import { ReviewSliderSection } from '../components/ReviewSliderSection';
import { LinkifiedText, SIPARI_URL } from '../components/common/LinkifiedText';
import type { Service } from '../types';

export function HomePage() {
  const { data, locale, t, navigate } = useApp();
  const [openGuideId, setOpenGuideId] = useState<number | null>(1);
  const [selectedDetailService, setSelectedDetailService] = useState<Service | null>(null);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash.startsWith('#panduan-')) {
      const idNum = Number(hash.replace('#panduan-', ''));
      if (Number.isFinite(idNum) && idNum > 0) {
        setOpenGuideId(idNum);
      }
      setTimeout(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } else if (hash === '#panduan') {
      setTimeout(() => {
        document.getElementById('panduan')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, []);

  const settings = getLocalizedSettings(data?.settings, locale);
  const services = data?.services || [];
  const guides = data?.travel_guides || [];

  const filteredServices = services.slice(0, 6);

  const videos = settings?.youtube_videos || [];
  const activeVideo = videos[0];

  return (
    <div>
      {/* A. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#123B67] text-white">
        <div className="absolute inset-0">
          <SafeImage
            src={settings?.hero_image || '/src/assets/images/hero_raja_ampat_1796791820892.jpg'}
            alt="Kepulauan Karst Raja Ampat Papua Barat Daya"
            priority
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#123B67]/92 via-[#123B67]/78 to-[#123B67]/45" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
          <div className="max-w-2xl space-y-6">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-sky-200">
              {t('hero.kicker')}
            </p>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] text-balance text-white">
              {t('hero.title')}
            </h1>

            <p className="text-base sm:text-lg text-sky-100/90 leading-relaxed max-w-xl">
              {t('hero.description')}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => navigate('/jelajah')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#1687C9] hover:bg-sky-500 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{t('hero.cta_explore')}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={settings?.whatsapp_link || 'https://wa.me/628214959955'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white/12 hover:bg-white/20 border border-white/30 text-white text-sm font-semibold backdrop-blur-xs transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{t('hero.cta_whatsapp')}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* B. RAJA AMPAT UNESCO GEOPARK */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.22em] text-[#1687C9] uppercase">
              RAJA AMPAT · INDONESIA
            </p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-[#123B67]">
              The Last
              <br />
              Paradise on Earth
            </h2>
            <p className="pt-2 text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
              {t('paradise.unesco_desc')}
            </p>
          </div>
        </div>
      </section>

      {/* C. YOUTUBE CHANNEL */}
      <section className="py-16 bg-[#F8FAFC] border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold tracking-wider text-[#1687C9] uppercase">
                YouTube @travelerspapua
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#123B67]">
                {t('youtube.title')}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
                {t('youtube.subtitle')}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={settings?.youtube_url || 'https://www.youtube.com/@travelerspapua'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#123B67] bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors"
              >
                <Play className="w-3.5 h-3.5 text-[#1687C9]" aria-hidden="true" />
                <span>{t('youtube.watch')}</span>
              </a>
              <a
                href={`${settings?.youtube_url || 'https://www.youtube.com/@travelerspapua'}?sub_confirmation=1`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#123B67] hover:bg-[#1687C9] rounded-lg transition-colors"
              >
                <Youtube className="w-4 h-4" aria-hidden="true" />
                <span>{t('youtube.subscribe')}</span>
              </a>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-slate-200 bg-[#123B67] aspect-video relative">
            {settings?.youtube_embed_id ? (
              <iframe
                title="Travelerspapua YouTube Video"
                src={`https://www.youtube-nocookie.com/embed/${settings.youtube_embed_id}`}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <div className="relative w-full h-full">
                <SafeImage
                  src="/src/assets/images/diving_coral_reef_1796791819771.jpg"
                  alt={activeVideo?.title || t('youtube.fallback_title')}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#123B67]/90 via-[#123B67]/30 to-transparent flex flex-col justify-end p-6 sm:p-8 text-white">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-mono text-sky-200 mb-1">
                        @travelerspapua · {activeVideo?.duration || '08:24'}
                      </p>
                      <h3 className="text-lg sm:text-xl font-bold text-white">
                        {activeVideo?.title || t('youtube.fallback_title')}
                      </h3>
                    </div>
                    <a
                      href={settings?.youtube_url || 'https://www.youtube.com/@travelerspapua'}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Tonton di YouTube Travelerspapua"
                      className="w-12 h-12 rounded-full bg-[#1687C9] hover:bg-sky-500 flex items-center justify-center shrink-0 transition-transform hover:scale-105"
                    >
                      <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* D. SLIDER PANDUAN RAJA AMPAT / EBOOK */}
      <EbookSlider />

      {/* E. SERVICE KAMI */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#123B67]">
                {t('services.title')}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
                {t('services.subtitle')}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/jelajah')}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1687C9] hover:text-[#123B67] cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <span>{t('services.explore_all')}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
            {filteredServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                compact
                onOpenDetail={setSelectedDetailService}
              />
            ))}
          </div>
        </div>

        <ServiceDetailModal
          service={selectedDetailService}
          onClose={() => setSelectedDetailService(null)}
        />
      </section>

      {/* F. PANDUAN PERJALANAN (MINIMALIS · BACKGROUND MISOOL) */}
      <section id="panduan" className="relative bg-[#0A2540] py-16 sm:py-20 lg:py-24">
        <div className="absolute inset-0 overflow-hidden">
          <SafeImage
            src="/src/assets/images/misool_raja_ampat_lagoon_1796827875267.jpg"
            alt="Laguna dan gugusan karst Misool, Raja Ampat, Papua Barat Daya"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#081F37]/88 via-[#0B2B4B]/74 to-[#081F37]/50" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5 text-white">
              <p className="text-xs font-semibold tracking-[0.2em] text-sky-200 uppercase">
                {t('guide.title')}
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-tight text-balance">
                {t('guide.subtitle')}
              </h2>
              <p className="text-sm sm:text-base text-sky-100/90 leading-relaxed max-w-md">
                {t('guide.description')}
              </p>
              <div className="pt-1">
                <ShareMenu
                  title={`${t('guide.title')} — ${t('guide.subtitle')}`}
                  text={t('guide.description')}
                  path="/#panduan"
                  compact
                  tone="dark"
                  align="left"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-white/95 backdrop-blur-md border border-white/25 divide-y divide-slate-200/80">
                {guides.map((step) => {
                  const isOpen = openGuideId === step.id;
                  const rawGuide = getLocalizedGuide(step, locale);
                  const locGuide = {
                    ...rawGuide,
                    summary: convertIdrTextForLocale(rawGuide.summary, locale),
                    content: convertIdrTextForLocale(rawGuide.content, locale),
                    details: rawGuide.details?.map((d) => ({
                      ...d,
                      value: convertIdrTextForLocale(d.value, locale),
                    })),
                  };
                  const hasSipari =
                    locGuide.summary.toLowerCase().includes('sipari-rajaampat.id') ||
                    locGuide.content.toLowerCase().includes('sipari-rajaampat.id');
                  return (
                    <div key={step.id} id={`panduan-${step.id}`}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenGuideId(isOpen ? null : step.id)}
                        className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left hover:bg-slate-50/70 transition-colors cursor-pointer"
                      >
                        <div className="flex items-start sm:items-center gap-3.5 sm:gap-4 min-w-0">
                          <span className="font-mono text-xs sm:text-sm font-bold text-[#1687C9] tabular-nums shrink-0 pt-0.5 sm:pt-0">
                            0{step.step_number}
                          </span>
                          <div className="min-w-0">
                            <h3 className="text-sm sm:text-base font-bold text-[#123B67]">
                              {locGuide.title}
                            </h3>
                            <p className="text-xs sm:text-sm text-slate-500 mt-0.5 line-clamp-2">
                              {locGuide.summary}
                            </p>
                          </div>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 sm:w-5 sm:h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#1687C9]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {hasSipari && !isOpen && (
                        <div className="px-5 sm:px-6 pb-3.5 -mt-1 sm:pl-[3.65rem]">
                          <a
                            href={SIPARI_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-50 hover:bg-sky-100 border border-sky-200 text-xs font-bold text-[#123B67] transition-colors"
                          >
                            <span>sipari-rajaampat.id</span>
                            <ExternalLink className="w-3.5 h-3.5 text-[#1687C9]" aria-hidden="true" />
                          </a>
                        </div>
                      )}

                      {isOpen && (
                        <div className="px-5 sm:px-6 pb-5 pt-1 space-y-4">
                          <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line pl-0 sm:pl-9">
                            <LinkifiedText text={locGuide.content} />
                          </p>
                          {locGuide.details && locGuide.details.length > 0 && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 pt-3 border-t border-slate-100 sm:ml-9">
                              {locGuide.details.map((d, idx) => (
                                <div
                                  key={idx}
                                  className="flex items-baseline justify-between gap-3 py-1.5 border-b border-slate-100/80 text-xs"
                                >
                                  <span className="text-slate-500">{d.label}</span>
                                  {d.value.toLowerCase().includes('sipari-rajaampat.id') ? (
                                    <a
                                      href={SIPARI_URL}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-sky-50 hover:bg-sky-100 border border-sky-200 font-semibold font-mono text-[#123B67] tabular-nums shrink-0 transition-colors"
                                    >
                                      <span>{d.value}</span>
                                      <ExternalLink className="w-3 h-3 text-[#1687C9]" aria-hidden="true" />
                                    </a>
                                  ) : (
                                    <span className="font-semibold font-mono text-[#123B67] tabular-nums text-right shrink-0">
                                      {d.value}
                                    </span>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}
                          <div className="pt-1 flex flex-wrap items-center justify-between gap-2 sm:pl-9">
                            {hasSipari ? (
                              <a
                                href={SIPARI_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1687C9] hover:bg-[#123B67] text-white text-xs font-bold transition-colors"
                              >
                                <span>sipari-rajaampat.id</span>
                                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                              </a>
                            ) : (
                              <span />
                            )}
                            <ShareMenu
                              title={`${locGuide.title} — ${t('guide.title')}`}
                              text={locGuide.summary}
                              path={`/#panduan-${step.id}`}
                              compact
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* G. FAQ – TRAVELERSPAPUA */}
      <FaqSection />

      {/* H. ULASAN WISATAWAN & SLIDE TESTIMONI */}
      <ReviewSliderSection />
    </div>
  );
}
