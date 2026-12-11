import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type {
  Article,
  ArticleCategory,
  Ebook,
  GalleryItem,
  LocaleCode,
  Service,
  ServiceCategory,
  TeamMember,
  Testimonial,
  TranslationOverrides,
  TravelGuideStep,
  User,
  WebsiteSettings,
} from '../types';
import { extractLocaleFromPath, isValidLocale, translate } from '../utils/i18n';

interface BootstrapData {
  settings: WebsiteSettings;
  translations: TranslationOverrides;
  categories: ServiceCategory[];
  services: Service[];
  ebooks: Ebook[];
  travel_guides: TravelGuideStep[];
  article_categories: ArticleCategory[];
  articles: Article[];
  team_members: TeamMember[];
  galleries: GalleryItem[];
  testimonials: Testimonial[];
}

interface AppContextValue {
  loading: boolean;
  data: BootstrapData | null;
  locale: LocaleCode;
  setLocale: (code: LocaleCode) => void;
  t: (key: string) => string;
  currentPath: string;
  navigate: (path: string) => void;
  bookingModalOpen: boolean;
  bookingInitialServiceId: number | null;
  openBookingModal: (serviceId?: number | null) => void;
  closeBookingModal: () => void;
  authUser: User | null;
  authToken: string | null;
  setAuthSession: (user: User | null, token: string | null) => void;
  logout: () => Promise<void>;
  refreshData: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

function getInitialLocale(): LocaleCode {
  const { locale: urlLocale } = extractLocaleFromPath(window.location.pathname);
  if (urlLocale) return urlLocale;
  const saved = window.localStorage.getItem('tp_locale');
  if (saved && isValidLocale(saved)) return saved;
  const cookieMatch = document.cookie.match(/(?:^|;\s*)tp_locale=([a-z]{2})/);
  if (cookieMatch && isValidLocale(cookieMatch[1])) return cookieMatch[1];
  return 'id';
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<BootstrapData | null>(null);
  const [locale, setLocaleState] = useState<LocaleCode>(getInitialLocale);
  const [currentPath, setCurrentPath] = useState<string>(() => {
    const { strippedPath } = extractLocaleFromPath(window.location.pathname);
    return strippedPath + window.location.search;
  });
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingInitialServiceId, setBookingInitialServiceId] = useState<number | null>(null);
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [authToken, setAuthToken] = useState<string | null>(() => window.localStorage.getItem('tp_auth_token'));

  const refreshData = useCallback(async () => {
    try {
      const res = await fetch('/api/public/bootstrap');
      if (res.ok) {
        const json = (await res.json()) as BootstrapData;
        setData(json);
      }
    } catch (err) {
      console.error('Failed to load public bootstrap:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshData();
    fetch('/api/public/track-visit', { method: 'POST' }).catch(() => {});
  }, [refreshData]);

  useEffect(() => {
    const token = window.localStorage.getItem('tp_auth_token');
    if (!token) return;
    fetch('/api/auth/me', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (json?.user) {
          setAuthUser(json.user);
        } else {
          window.localStorage.removeItem('tp_auth_token');
          setAuthToken(null);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const { locale: urlLoc, strippedPath } = extractLocaleFromPath(window.location.pathname);
      if (urlLoc) setLocaleState(urlLoc);
      setCurrentPath(strippedPath + window.location.search);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((code: LocaleCode) => {
    setLocaleState(code);
    window.localStorage.setItem('tp_locale', code);
    document.cookie = `tp_locale=${code}; Path=/; Max-Age=31536000; SameSite=Lax`;
  }, []);

  useEffect(() => {
    if (!data || locale === 'id') return;
    const hasMissing =
      data.categories.some((c) => !c.translations?.[locale]?.name) ||
      data.services.some(
        (s) =>
          !s.translations?.[locale]?.name ||
          (Array.isArray(s.itinerary) &&
            s.itinerary.length > 0 &&
            (!s.translations?.[locale]?.itinerary ||
              s.translations[locale]!.itinerary!.length !== s.itinerary.length))
      ) ||
      data.ebooks.some((e) => !e.translations?.[locale]?.title) ||
      data.travel_guides.some((g) => !g.translations?.[locale]?.title) ||
      data.article_categories.some((c) => !c.translations?.[locale]?.name) ||
      data.articles.some((a) => !a.translations?.[locale]?.title) ||
      data.team_members.some((m) => !m.translations?.[locale]?.role_title) ||
      data.galleries.some((g) => !g.translations?.[locale]?.title) ||
      data.testimonials.some((t) => !t.translations?.[locale]?.quote) ||
      !data.settings?.translations?.[locale]?.footer_description;

    if (!hasMissing) return;

    let cancelled = false;
    fetch('/api/public/auto-translate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ locale }),
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (!cancelled && json?.updated) {
          refreshData();
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [data, locale, refreshData]);

  const navigate = useCallback((to: string) => {
    const [pathOnly, hash] = to.split('#');
    const clean = pathOnly || '/';
    window.history.pushState({}, '', clean);
    setCurrentPath(clean);
    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const t = useCallback(
    (key: string) => translate(locale, key, data?.translations),
    [locale, data?.translations]
  );

  const openBookingModal = useCallback(
    (serviceId: number | null = null) => {
      if (authUser?.role_slug === 'guest' && serviceId === null) {
        navigate('/portal?tab=new_booking');
        return;
      }
      setBookingInitialServiceId(serviceId);
      setBookingModalOpen(true);
    },
    [authUser, navigate]
  );

  const closeBookingModal = useCallback(() => {
    setBookingModalOpen(false);
  }, []);

  const setAuthSession = useCallback((user: User | null, token: string | null) => {
    setAuthUser(user);
    setAuthToken(token);
    if (token) {
      window.localStorage.setItem('tp_auth_token', token);
    } else {
      window.localStorage.removeItem('tp_auth_token');
    }
  }, []);

  const logout = useCallback(async () => {
    await fetch('/api/auth/logout', { method: 'POST' }).catch(() => {});
    setAuthSession(null, null);
  }, [setAuthSession]);

  return (
    <AppContext.Provider
      value={{
        loading,
        data,
        locale,
        setLocale,
        t,
        currentPath,
        navigate,
        bookingModalOpen,
        bookingInitialServiceId,
        openBookingModal,
        closeBookingModal,
        authUser,
        authToken,
        setAuthSession,
        logout,
        refreshData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
