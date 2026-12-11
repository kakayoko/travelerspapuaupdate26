import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Globe } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SUPPORTED_LANGUAGES } from '../../utils/i18n';

interface LanguageSwitcherProps {
  darkTrigger?: boolean;
}

export function LanguageSwitcher({ darkTrigger = false }: LanguageSwitcherProps) {
  const { locale, setLocale, t } = useApp();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const currentLang = SUPPORTED_LANGUAGES.find((l) => l.code === locale) || SUPPORTED_LANGUAGES[0];

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={t('nav.select_language')}
        data-testid="language-switcher-btn"
        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
          darkTrigger
            ? 'bg-white/10 text-white border-white/20 hover:bg-white/20'
            : 'bg-white text-[#123B67] border-slate-200 hover:bg-slate-50'
        }`}
      >
        <Globe className={`w-3.5 h-3.5 ${darkTrigger ? 'text-sky-300' : 'text-[#1687C9]'}`} aria-hidden="true" />
        <span className="font-mono">{currentLang.short}</span>
        <ChevronDown className={`w-3 h-3 ${darkTrigger ? 'text-white/70' : 'text-slate-400'}`} aria-hidden="true" />
      </button>

      {open && (
        <div
          role="menu"
          aria-label={t('nav.language_list')}
          className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-lg py-1.5 z-50"
        >
          {SUPPORTED_LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              type="button"
              role="menuitem"
              onClick={() => {
                setLocale(lang.code);
                setOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3.5 py-2 text-xs text-left transition-colors cursor-pointer ${
                locale === lang.code
                  ? 'bg-sky-50 text-[#123B67] font-semibold'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span>{lang.nativeName}</span>
              <span className="font-mono text-[11px] text-slate-400">{lang.short}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
