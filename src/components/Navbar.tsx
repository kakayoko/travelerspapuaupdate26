import { useState } from 'react';
import { Menu, QrCode, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LanguageSwitcher } from './common/LanguageSwitcher';

export function Navbar() {
  const { data, t, currentPath, navigate, openBookingModal, authUser } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = (data?.settings.navbar_items || [
    { id: 'home', label_key: 'nav.home', path: '/', is_active: true },
    { id: 'explore', label_key: 'nav.explore', path: '/jelajah', is_active: true },
    { id: 'about', label_key: 'nav.about', path: '/tentang-kami', is_active: true },
    { id: 'gallery', label_key: 'nav.gallery', path: '/galeri', is_active: true },
    { id: 'news', label_key: 'nav.news', path: '/berita', is_active: true },
    { id: 'contact', label_key: 'nav.contact', path: '/kontak', is_active: true },
  ]).filter((item) => item.is_active);

  const isStaffOrAgent =
    authUser &&
    (authUser.role_slug === 'super_admin' || authUser.role_slug === 'admin' || authUser.role_slug === 'agent');

  const accountButtonLabel = authUser
    ? isStaffOrAgent
      ? t('nav.dashboard')
      : t('nav.my_account')
    : t('nav.account');

  const accountTargetPath = isStaffOrAgent ? '/admin' : '/portal';

  const isActivePath = (path: string) => {
    const cleanCurrent = currentPath.split('?')[0];
    if (path === '/') return cleanCurrent === '/';
    return cleanCurrent === path || cleanCurrent.startsWith(`${path}/`);
  };

  const handleNav = (path: string) => {
    setMobileOpen(false);
    navigate(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 lg:gap-5">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('/');
          }}
          className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-[#123B67] whitespace-nowrap shrink-0"
        >
          <img
            src={data?.settings.logo_url || '/assets/aistudio/Gemini_Generated_Image_w00t36w00t36w00t_3c074d89.png'}
            alt={data?.settings.site_name || 'Travelerspapua'}
            className="h-9 w-9 rounded-full object-contain shrink-0"
            referrerPolicy="no-referrer"
          />
          <span>{data?.settings.site_name || 'Travelerspapua'}</span>
        </a>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav aria-label="Navigasi Utama" className="hidden md:flex items-center gap-4 xl:gap-6">
          {navItems.map((item) => {
            const active = isActivePath(item.path);
            return (
              <a
                key={item.id}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.path);
                }}
                className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  active
                    ? 'text-[#123B67] border-[#1687C9]'
                    : 'text-slate-600 border-transparent hover:text-[#123B67] hover:border-slate-300'
                }`}
              >
                {item.custom_label || t(item.label_key)}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Compact Language Switcher & Primary CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <LanguageSwitcher />

          <button
            type="button"
            onClick={() => handleNav('/verifikasi-tiket')}
            data-testid="nav-verify-ticket-btn"
            className={`hidden lg:inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isActivePath('/verifikasi-tiket')
                ? 'bg-sky-50 text-[#1687C9] border-sky-300'
                : 'text-[#123B67] border-slate-200 hover:bg-slate-50'
            }`}
          >
            <QrCode className="w-3.5 h-3.5 text-[#1687C9]" aria-hidden="true" />
            <span>{t('verify.nav_label')}</span>
          </button>

          <button
            type="button"
            onClick={() => handleNav(accountTargetPath)}
            data-testid="nav-account-btn"
            className="hidden sm:inline-flex items-center justify-center px-3 py-2 text-xs font-semibold text-[#123B67] border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {accountButtonLabel}
          </button>

          <button
            type="button"
            onClick={() => openBookingModal(null)}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-[#1687C9] hover:bg-[#123B67] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t('nav.book_now')}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? t('nav.close_menu') : t('nav.open_menu')}
            aria-expanded={mobileOpen}
            className="md:hidden p-2 rounded-lg text-[#123B67] hover:bg-slate-100 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
          <nav aria-label="Menu Mobile" className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.path);
                }}
                className={`px-3 py-2.5 rounded-lg text-sm font-medium ${
                  isActivePath(item.path)
                    ? 'bg-sky-50 text-[#123B67] font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.custom_label || t(item.label_key)}
              </a>
            ))}
          </nav>
          <div className="pt-2 border-t border-slate-100 space-y-2">
            <button
              type="button"
              onClick={() => handleNav('/verifikasi-tiket')}
              className="w-full py-2.5 px-3 inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-[#123B67] bg-sky-50 border border-sky-200 hover:bg-sky-100 rounded-lg cursor-pointer"
            >
              <QrCode className="w-4 h-4 text-[#1687C9]" aria-hidden="true" />
              <span>{t('verify.title')}</span>
            </button>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleNav(accountTargetPath)}
                className="py-2.5 px-3 text-sm font-semibold text-[#123B67] border border-slate-200 hover:bg-slate-50 rounded-lg cursor-pointer"
              >
                {accountButtonLabel}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openBookingModal(null);
                }}
                className="py-2.5 px-3 text-sm font-semibold text-white bg-[#1687C9] hover:bg-[#123B67] rounded-lg cursor-pointer"
              >
                {t('nav.book_now')}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
