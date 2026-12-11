import { useState } from 'react';
import { Mail, MessageCircle, Youtube, Instagram, Facebook, X, Lock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getLocalizedCategory, getLocalizedSettings } from '../utils/localize';

export function Footer() {
  const { data, locale, t, navigate } = useApp();
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);
  const settings = getLocalizedSettings(data?.settings, locale);
  const categories = data?.categories || [];

  return (
    <footer className="bg-[#123B67] text-white border-t border-[#1687C9]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand & Short Description */}
          <div className="space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="inline-flex items-center gap-3 text-xl font-extrabold tracking-tight text-white"
            >
              <img
                src={settings?.logo_url || '/assets/aistudio/Gemini_Generated_Image_w00t36w00t36w00t_3c074d89.png'}
                alt={settings?.site_name || 'Travelerspapua'}
                className="w-10 h-10 rounded-full bg-white p-0.5 object-contain shrink-0"
                referrerPolicy="no-referrer"
              />
              <span>{settings?.site_name || 'Travelerspapua'}</span>
            </a>
            <p className="text-sm text-sky-100/85 leading-relaxed">
              {settings?.footer_description ||
                'Perantara antara tamu dan pemilik usaha homestay, resort, dive center, dan trip lokal di Raja Ampat & Papua.'}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={settings?.youtube_url || 'https://www.youtube.com/@travelerspapua'}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube Travelerspapua"
                className="p-2 rounded-lg bg-white/10 hover:bg-[#1687C9] transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
              {settings?.instagram_url && (
                <a
                  href={settings.instagram_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram Travelerspapua"
                  className="p-2 rounded-lg bg-white/10 hover:bg-[#1687C9] transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              )}
              {settings?.facebook_url && (
                <a
                  href={settings.facebook_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook Travelerspapua"
                  className="p-2 rounded-lg bg-white/10 hover:bg-[#1687C9] transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">{t('footer.navigation')}</h3>
            <ul className="space-y-2.5 text-sm text-sky-100/80">
              <li>
                <a href="/" onClick={(e) => { e.preventDefault(); navigate('/'); }} className="hover:text-white transition-colors">
                  {t('nav.home')}
                </a>
              </li>
              <li>
                <a href="/jelajah" onClick={(e) => { e.preventDefault(); navigate('/jelajah'); }} className="hover:text-white transition-colors">
                  {t('nav.explore')}
                </a>
              </li>
              <li>
                <a href="/tentang-kami" onClick={(e) => { e.preventDefault(); navigate('/tentang-kami'); }} className="hover:text-white transition-colors">
                  {t('nav.about')}
                </a>
              </li>
              <li>
                <a href="/galeri" onClick={(e) => { e.preventDefault(); navigate('/galeri'); }} className="hover:text-white transition-colors">
                  {t('nav.gallery')}
                </a>
              </li>
              <li>
                <a href="/berita" onClick={(e) => { e.preventDefault(); navigate('/berita'); }} className="hover:text-white transition-colors">
                  {t('nav.news')}
                </a>
              </li>
              <li>
                <a href="/kontak" onClick={(e) => { e.preventDefault(); navigate('/kontak'); }} className="hover:text-white transition-colors">
                  {t('nav.contact')}
                </a>
              </li>
              <li>
                <a href="/verifikasi-tiket" onClick={(e) => { e.preventDefault(); navigate('/verifikasi-tiket'); }} className="hover:text-white transition-colors">
                  {t('verify.title')}
                </a>
              </li>
            </ul>
          </div>

          {/* Service Categories */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">{t('footer.services')}</h3>
            <ul className="space-y-2.5 text-sm text-sky-100/80">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <a
                    href={`/jelajah?category=${cat.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/jelajah?category=${cat.slug}`);
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {getLocalizedCategory(cat, locale).name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Contact */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-white mb-4">{t('footer.contact')}</h3>
            <a
              href={settings?.whatsapp_link || 'https://wa.me/628214959955'}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 text-sm text-sky-100/90 hover:text-white transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-sky-300 shrink-0" aria-hidden="true" />
              <span className="font-mono tabular-nums">{settings?.whatsapp_number || '+62 821-4959-955'}</span>
            </a>
            <a
              href={`mailto:${settings?.email || 'travelerspapua@gmail.com'}`}
              className="flex items-center gap-2.5 text-sm text-sky-100/90 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4 text-sky-300 shrink-0" aria-hidden="true" />
              <span>{settings?.email || 'travelerspapua@gmail.com'}</span>
            </a>
            <p className="text-xs text-sky-100/70 pt-1 leading-relaxed">
              {settings?.address || 'Sorong & Waisai, Raja Ampat, Papua Barat Daya'}
            </p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-sky-100/75">
          <p>{settings?.footer_copyright || '© 2026 Travelerspapua.'}</p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {t('footer.privacy')}
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {t('footer.terms')}
            </button>
            <a
              href="/admin"
              onClick={(e) => {
                e.preventDefault();
                navigate('/admin');
              }}
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              <Lock className="w-3 h-3" aria-hidden="true" />
              <span>{t('nav.admin')}</span>
            </a>
          </div>
        </div>
      </div>

      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLegalModal(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#123B67]/60 p-2.5 sm:p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg max-h-[calc(100dvh-1.25rem)] sm:max-h-[85dvh] flex flex-col bg-white text-[#123B67] rounded-2xl border border-slate-200 shadow-2xl overflow-hidden my-auto"
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-4 sm:px-6 py-3.5 sm:py-4 shrink-0">
              <h4 className="text-sm sm:text-base font-bold">
                {legalModal === 'privacy' ? t('footer.privacy') : t('footer.terms')}
              </h4>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label={t('footer.close')}
                className="p-1.5 text-slate-500 hover:text-[#123B67] rounded-lg cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
              <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                {legalModal === 'privacy' ? settings?.privacy_policy : settings?.terms_conditions}
              </p>
            </div>
            <div className="flex justify-end px-4 sm:px-6 py-3 border-t border-slate-100 bg-slate-50 shrink-0">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#123B67] rounded-lg cursor-pointer"
              >
                {t('footer.close')}
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
