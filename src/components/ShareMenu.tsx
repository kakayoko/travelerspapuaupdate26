import { useState } from 'react';
import { Check, Copy, Share2, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface ShareMenuProps {
  title: string;
  text?: string;
  path: string;
  compact?: boolean;
  tone?: 'light' | 'dark';
  align?: 'left' | 'right';
}

export function ShareMenu({
  title,
  text,
  path,
  compact = false,
  tone = 'light',
  align = 'right',
}: ShareMenuProps) {
  const { t } = useApp();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const getFullUrl = () => {
    if (typeof window === 'undefined') return path;
    return `${window.location.origin}${path}`;
  };

  const handleShareClick = async () => {
    const url = getFullUrl();
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title, text: text || title, url });
        return;
      } catch {
        // Fallback to popover if user cancels or environment blocks Web Share
      }
    }
    setOpen((prev) => !prev);
  };

  const handleCopy = async () => {
    const url = getFullUrl();
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const url = getFullUrl();
  const waShare = `https://wa.me/?text=${encodeURIComponent(`${title} — ${url}`)}`;
  const fbShare = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
  const tgShare = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;

  const buttonToneClasses =
    tone === 'dark'
      ? 'text-white border-white/30 bg-white/10 hover:bg-white/20 backdrop-blur-xs'
      : 'text-[#123B67] border-slate-200 bg-white hover:bg-slate-50';

  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={handleShareClick}
        aria-label={`${t('services.share')} ${title}`}
        className={
          compact
            ? `inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-medium border rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${buttonToneClasses}`
            : `inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium border rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${buttonToneClasses}`
        }
      >
        <Share2 className="w-4 h-4" aria-hidden="true" />
        <span>{t('services.share')}</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={t('share.title')}
          className={`absolute ${align === 'left' ? 'left-0' : 'right-0'} bottom-full mb-2 z-40 w-[min(16rem,calc(100vw-2rem))] bg-white border border-slate-200 rounded-xl shadow-lg p-3 text-left`}
        >
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
            <span className="text-xs font-semibold text-[#123B67]">{t('share.title')}</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t('share.close')}
              className="p-1 text-slate-400 hover:text-[#123B67] rounded cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-1.5 text-xs">
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-2.5 py-2 rounded-lg bg-slate-50 hover:bg-slate-100 text-[#123B67] font-medium cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? t('share.copied') : t('share.copy')}</span>
            </button>
            <a
              href={waShare}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center px-2.5 py-2 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-medium"
            >
              WhatsApp
            </a>
            <a
              href={fbShare}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center px-2.5 py-2 rounded-lg bg-sky-50 hover:bg-sky-100 text-[#123B67] font-medium"
            >
              Facebook
            </a>
            <a
              href={tgShare}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center px-2.5 py-2 rounded-lg bg-sky-50 hover:bg-sky-100 text-[#1687C9] font-medium"
            >
              Telegram
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
