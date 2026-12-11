import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AlertTriangle, Trash2, X } from 'lucide-react';

interface ResponsiveModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  maxWidthClass?: string;
  headerVariant?: 'light' | 'navy';
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export function ResponsiveModal({
  open,
  onClose,
  title,
  subtitle,
  maxWidthClass = 'max-w-lg',
  headerVariant = 'light',
  children,
  footer,
}: ResponsiveModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open || typeof document === 'undefined') return null;

  const isNavy = headerVariant === 'navy';

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1526]/60 backdrop-blur-xs p-2.5 sm:p-5 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full ${maxWidthClass} max-h-[calc(100dvh-1.25rem)] sm:max-h-[90dvh] flex flex-col bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden my-auto animate-tp-scale-in`}
      >
        <div
          className={`flex items-start justify-between gap-3 px-4 sm:px-6 py-3.5 sm:py-4 border-b shrink-0 ${
            isNavy
              ? 'bg-gradient-to-r from-[#123B67] to-[#1687C9] text-white border-white/10'
              : 'bg-[#F8FAFC] text-[#123B67] border-slate-200'
          }`}
        >
          <div className="min-w-0">
            {subtitle && (
              <p
                className={`font-mono text-[11px] font-bold truncate ${
                  isNavy ? 'text-sky-100' : 'text-[#1687C9]'
                }`}
              >
                {subtitle}
              </p>
            )}
            <h3 className={`text-sm sm:text-base font-bold leading-snug break-words ${isNavy ? 'text-white' : 'text-[#123B67]'}`}>
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal"
            className={`p-1.5 rounded-lg cursor-pointer shrink-0 transition-colors ${
              isNavy ? 'text-white/80 hover:text-white hover:bg-white/10' : 'text-slate-400 hover:text-[#123B67] hover:bg-slate-200/60'
            }`}
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6 text-xs">{children}</div>

        {footer && (
          <div className="px-4 sm:px-6 py-3 sm:py-3.5 border-t border-slate-200 bg-[#F8FAFC] shrink-0">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}

interface ConfirmDeleteModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void> | void;
  title: string;
  description: string;
  itemLabel?: string;
  busy?: boolean;
}

export function ConfirmDeleteModal({
  open,
  onClose,
  onConfirm,
  title,
  description,
  itemLabel,
  busy = false,
}: ConfirmDeleteModalProps) {
  return (
    <ResponsiveModal open={open} onClose={onClose} title={title} maxWidthClass="max-w-md">
      <div className="space-y-4">
        <div className="flex items-start gap-3 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-900">
          <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1 min-w-0">
            {itemLabel && <p className="font-mono font-bold text-rose-700 break-all">{itemLabel}</p>}
            <p className="leading-relaxed text-rose-800">{description}</p>
          </div>
        </div>
        <div className="flex flex-wrap justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            disabled={busy}
            className="px-3.5 py-2 rounded-lg border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={busy}
            data-testid="confirm-delete-btn"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-semibold cursor-pointer disabled:opacity-60"
          >
            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{busy ? 'Menghapus...' : 'Ya, Hapus Permanen'}</span>
          </button>
        </div>
      </div>
    </ResponsiveModal>
  );
}
