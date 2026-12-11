import { useCallback, useEffect, useState } from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import type { NotificationItem } from '../../types';
import { useApp } from '../../context/AppContext';
import { ResponsiveModal } from './ResponsiveModal';

interface Props {
  authToken: string | null;
  darkTrigger?: boolean;
  onSelectLinkTab?: (tab: string) => void;
}

export function NotificationBell({ authToken, darkTrigger = false, onSelectLinkTab }: Props) {
  const { t, locale } = useApp();
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<NotificationItem[]>([]);
  const [unread, setUnread] = useState(0);

  const fetchNotifs = useCallback(async () => {
    if (!authToken) return;
    try {
      const res = await fetch('/api/portal/notifications', {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (res.ok) {
        const json = await res.json();
        setItems(json.notifications || []);
        setUnread(json.unread_count || 0);
      }
    } catch {
      // ignore transient poll error
    }
  }, [authToken]);

  useEffect(() => {
    fetchNotifs();
  }, [fetchNotifs]);

  const markRead = async (n: NotificationItem) => {
    if (!authToken) return;
    if (!n.is_read) {
      await fetch(`/api/portal/notifications/${n.id}/read`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${authToken}` },
      }).catch(() => {});
      setItems((prev) => prev.map((x) => (x.id === n.id ? { ...x, is_read: true } : x)));
      setUnread((u) => Math.max(0, u - 1));
    }
    if (n.link_tab && onSelectLinkTab) {
      onSelectLinkTab(n.link_tab);
      setOpen(false);
    }
  };

  const markAllRead = async () => {
    if (!authToken) return;
    await fetch('/api/portal/notifications/read-all', {
      method: 'POST',
      headers: { Authorization: `Bearer ${authToken}` },
    }).catch(() => {});
    setItems((prev) => prev.map((x) => ({ ...x, is_read: true })));
    setUnread(0);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(true);
          fetchNotifs();
        }}
        aria-label={t('notif.aria_label')}
        data-testid="notification-bell-btn"
        className={`relative min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-xl border transition-colors cursor-pointer shrink-0 ${
          darkTrigger
            ? 'border-white/15 bg-white/10 text-white hover:bg-white/20'
            : 'border-slate-200 bg-white text-[#123B67] hover:bg-slate-50'
        }`}
      >
        <Bell className="w-4 h-4" aria-hidden="true" />
        {unread > 0 && (
          <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-600 text-white text-[10px] font-mono font-bold tabular-nums flex items-center justify-center">
            {unread > 9 ? '9+' : unread}
          </span>
        )}
      </button>

      <ResponsiveModal
        open={open}
        onClose={() => setOpen(false)}
        title={`${t('notif.header')} (${unread} ${t('notif.unread_suffix')})`}
        maxWidthClass="max-w-lg"
        footer={
          <div className="flex flex-wrap items-center justify-between gap-2">
            {unread > 0 ? (
              <button
                type="button"
                onClick={markAllRead}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg bg-sky-50 text-xs font-semibold text-[#123B67] hover:bg-sky-100 cursor-pointer"
              >
                <CheckCheck className="w-4 h-4 text-[#1687C9]" aria-hidden="true" />
                <span>{t('notif.mark_all')}</span>
              </button>
            ) : (
              <span className="text-[11px] text-slate-500">{t('notif.header')}</span>
            )}
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="px-4 py-2 min-h-[40px] rounded-lg border border-slate-200 bg-white text-xs font-semibold text-[#123B67] hover:bg-slate-50 cursor-pointer"
            >
              {t('notif.close')}
            </button>
          </div>
        }
      >
        <div className="-mx-4 sm:-mx-6 -my-4 sm:-my-6 divide-y divide-slate-100" data-testid="notification-modal-list">
          {items.length === 0 ? (
            <div className="py-10 px-6 text-center space-y-2">
              <Bell className="w-7 h-7 text-slate-300 mx-auto" aria-hidden="true" />
              <p className="text-xs text-slate-500">{t('notif.empty')}</p>
            </div>
          ) : (
            items.map((n) => (
              <button
                key={n.id}
                type="button"
                onClick={() => markRead(n)}
                className={`w-full text-left px-4 sm:px-6 py-3.5 min-h-[56px] text-xs transition-colors hover:bg-slate-50 cursor-pointer ${
                  !n.is_read ? 'bg-sky-50/60' : 'bg-white'
                }`}
              >
                <div className="flex items-start justify-between gap-2.5">
                  <p className={`text-xs sm:text-[13px] leading-snug ${!n.is_read ? 'font-bold text-[#123B67]' : 'font-semibold text-slate-700'}`}>
                    {n.title}
                  </p>
                  {!n.is_read && (
                    <span className="px-2 py-0.5 rounded-md bg-[#1687C9] text-white text-[10px] font-semibold whitespace-nowrap shrink-0">
                      {t('notif.unread_badge')}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed break-words">{n.message}</p>
                <p className="text-[11px] font-mono tabular-nums text-slate-400 mt-1.5">
                  {new Date(n.created_at).toLocaleString(locale)}
                </p>
              </button>
            ))
          )}
        </div>
      </ResponsiveModal>
    </>
  );
}
