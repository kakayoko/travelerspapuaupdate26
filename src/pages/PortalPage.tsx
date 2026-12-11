import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  ChevronDown,
  CreditCard,
  ExternalLink,
  Home,
  Info,
  KeyRound,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Menu,
  Plus,
  QrCode,
  Receipt,
  ShieldCheck,
  Ticket,
  Upload,
  UserCheck,
  UserPlus,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type {
  Booking,
  ETicket,
  GuestProfile,
  PaymentBankAccount,
  PaymentKind,
  PaymentTransaction,
  TripSchedule,
} from '../types';
import { BOOKING_STATUS_STYLE } from '../utils/validation';
import {
  convertIdrTextForLocale,
  formatCurrencyForLocale,
  formatServicePriceLabel,
} from '../utils/currency';
import { getPaymentStatusLabel, getStatusLabel, getTicketStatusLabel } from '../utils/i18n';
import { getLocalizedService } from '../utils/localize';
import { PAYMENT_STATUS_STYLE } from '../utils/travelSystem';
import { NotificationBell } from '../components/common/NotificationBell';
import { InvoiceReceiptModal } from '../components/common/InvoiceReceiptModal';
import { ETicketQrModal } from '../components/common/ETicketQrModal';
import { LanguageSwitcher } from '../components/common/LanguageSwitcher';
import { ResponsiveModal } from '../components/common/ResponsiveModal';
import { LinkifiedText, SIPARI_URL } from '../components/common/LinkifiedText';
import { FileUploadButton } from '../components/admin/FileUploadButton';

type AuthMode = 'login' | 'register_guest';
type GuestTab = 'overview' | 'bookings' | 'new_booking' | 'tickets' | 'profile';

export function PortalPage() {
  const { authUser, authToken, setAuthSession, logout, navigate, currentPath, data, locale, t } = useApp();

  // Guest-only Auth states
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [wrongRoleError, setWrongRoleError] = useState(false);
  const [authSuccess, setAuthSuccess] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  const [guestReg, setGuestReg] = useState({
    name: '',
    email: '',
    phone: '',
    country: 'Indonesia',
    password: '',
    confirm_password: '',
  });

  // Guest Dashboard states
  const [activeTab, setActiveTab] = useState<GuestTab>('overview');
  const [menuOpen, setMenuOpen] = useState(false);
  const [schedules, setSchedules] = useState<TripSchedule[]>([]);
  const [banks, setBanks] = useState<PaymentBankAccount[]>([]);
  const [minDpPct, setMinDpPct] = useState(30);

  const [guestProfile, setGuestProfile] = useState<GuestProfile | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [payments, setPayments] = useState<PaymentTransaction[]>([]);
  const [tickets, setTickets] = useState<ETicket[]>([]);

  // Modals & forms
  const [invoiceBooking, setInvoiceBooking] = useState<Booking | null>(null);
  const [ticketModal, setTicketModal] = useState<ETicket | null>(null);
  const [payModalBooking, setPayModalBooking] = useState<Booking | null>(null);
  const [payForm, setPayForm] = useState({
    payment_kind: 'dp' as PaymentKind,
    amount: '',
    transfer_date: new Date().toISOString().slice(0, 10),
    sender_name: '',
    bank_method: 'Transfer Bank BCA',
    proof_url: '',
  });
  const [portalFeedback, setPortalFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [newBookingForm, setNewBookingForm] = useState({
    service_id: '',
    schedule_id: '',
    full_name: '',
    email: '',
    whatsapp: '',
    country: 'Indonesia',
    arrival_date: '',
    departure_date: '',
    guests_count: '2',
    adults_count: '2',
    children_count: '0',
    rooms_count: '1',
    payment_choice: 'dp' as 'dp' | 'full',
    participant_names_text: '',
    ktp_doc_url: '',
    special_request: '',
  });

  const [profileForm, setProfileForm] = useState({
    full_name: '',
    phone: '',
    whatsapp: '',
    country: 'Indonesia',
    identity_number: '',
    address: '',
  });

  const loadPortalData = useCallback(async () => {
    const pubSched = await fetch('/api/public/schedules');
    if (pubSched.ok) {
      const sj = await pubSched.json();
      setSchedules(sj.schedules || []);
    }
    if (!authToken || !authUser || authUser.role_slug !== 'guest') return;

    const res = await fetch('/api/guest/dashboard', { headers: { Authorization: `Bearer ${authToken}` } });
    if (!res.ok) return;
    const json = await res.json();
    setBookings(json.bookings || []);
    setPayments(json.payments || []);
    setTickets(json.tickets || []);
    setBanks(json.payment_banks || []);
    setMinDpPct(json.min_dp_percentage ?? 30);

    const gp = json.profile as GuestProfile | null;
    setGuestProfile(gp);
    if (gp) {
      setProfileForm({
        full_name: gp.full_name,
        phone: gp.phone,
        whatsapp: gp.whatsapp,
        country: gp.country,
        identity_number: gp.identity_number,
        address: gp.address,
      });
    }
    setNewBookingForm((nf) => ({
      ...nf,
      full_name: nf.full_name || authUser.name,
      email: nf.email || authUser.email,
      whatsapp: nf.whatsapp || gp?.whatsapp || '',
    }));
  }, [authToken, authUser]);

  useEffect(() => {
    const queryStr = currentPath.includes('?') ? currentPath.split('?')[1] : '';
    const params = new URLSearchParams(queryStr);
    const modeParam = params.get('mode');
    const tabParam = params.get('tab');
    const serviceIdParam = params.get('service_id');

    if (modeParam === 'register') {
      setAuthMode('register_guest');
    } else if (modeParam === 'login') {
      setAuthMode('login');
    }

    if (serviceIdParam) {
      setNewBookingForm((nf) => ({ ...nf, service_id: serviceIdParam }));
    }

    if (authUser?.role_slug === 'guest' && (tabParam === 'new_booking' || serviceIdParam)) {
      setActiveTab('new_booking');
    }
  }, [currentPath, authUser?.role_slug]);

  useEffect(() => {
    loadPortalData();
  }, [loadPortalData]);

  const localizeServiceName = (serviceId: number, fallback: string) => {
    const svc = data?.services.find((s) => s.id === serviceId);
    return svc ? getLocalizedService(svc, locale, data?.categories || []).name : fallback;
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setWrongRoleError(false);
    setAuthSuccess('');
    setAuthBusy(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const json = await res.json();
      if (!res.ok) {
        setAuthError(json.error || t('portal.login_fail'));
        return;
      }
      if (json.user?.role_slug !== 'guest') {
        setWrongRoleError(true);
        setAuthError(t('portal.error_wrong_role'));
        return;
      }
      setAuthSession(json.user, json.token);
    } catch {
      setAuthError(t('portal.server_error'));
    } finally {
      setAuthBusy(false);
    }
  };

  const handleRegisterGuest = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setWrongRoleError(false);
    setAuthSuccess('');
    setAuthBusy(true);
    try {
      const res = await fetch('/api/auth/register-guest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(guestReg),
      });
      const json = await res.json();
      if (!res.ok) {
        setAuthError(json.error || t('portal.register_fail'));
        return;
      }
      setAuthSuccess(locale === 'id' ? json.message || t('portal.register_success') : t('portal.register_success'));
      setLoginEmail(guestReg.email);
      setAuthMode('login');
    } catch {
      setAuthError(t('portal.server_error'));
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSubmitPaymentProof = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!payModalBooking || !authToken) return;
    setPortalFeedback(null);
    const res = await fetch(`/api/guest/bookings/${payModalBooking.id}/payments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        ...payForm,
        amount: Number(payForm.amount),
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setPortalFeedback({ type: 'error', text: json.error || t('portal.proof_fail') });
      return;
    }
    setPortalFeedback({
      type: 'success',
      text: t('portal.proof_success').replace('{code}', json.payment?.payment_code || ''),
    });
    setPayModalBooking(null);
    setPayForm({
      payment_kind: 'dp',
      amount: '',
      transfer_date: new Date().toISOString().slice(0, 10),
      sender_name: '',
      bank_method: banks[0]?.bank_name || 'Transfer Bank BCA',
      proof_url: '',
    });
    await loadPortalData();
  };

  const handleCreatePortalBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authToken) return;
    setPortalFeedback(null);
    const participantLines = newBookingForm.participant_names_text
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const participants =
      participantLines.length > 0
        ? participantLines.map((name, i) => ({
            id: i + 1,
            full_name: name,
            identity_type: 'KTP' as const,
            identity_number: '',
            age_group: 'adult' as const,
          }))
        : [
            {
              id: 1,
              full_name: newBookingForm.full_name,
              identity_type: 'KTP' as const,
              identity_number: '',
              age_group: 'adult' as const,
            },
          ];

    const res = await fetch('/api/guest/bookings', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        service_id: Number(newBookingForm.service_id),
        schedule_id: newBookingForm.schedule_id ? Number(newBookingForm.schedule_id) : null,
        full_name: newBookingForm.full_name,
        email: newBookingForm.email,
        whatsapp: newBookingForm.whatsapp,
        country: newBookingForm.country,
        arrival_date: newBookingForm.arrival_date,
        departure_date: newBookingForm.departure_date,
        guests_count: Number(newBookingForm.guests_count),
        adults_count: Number(newBookingForm.adults_count),
        children_count: Number(newBookingForm.children_count),
        rooms_count: Number(newBookingForm.rooms_count),
        payment_choice: newBookingForm.payment_choice,
        ktp_doc_url: newBookingForm.ktp_doc_url,
        special_request: newBookingForm.special_request,
        participants,
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setPortalFeedback({ type: 'error', text: json.error || t('portal.booking_fail') });
      return;
    }
    setPortalFeedback({
      type: 'success',
      text: t('portal.booking_created').replace('{code}', json.booking?.booking_code || ''),
    });
    setActiveTab('bookings');
    await loadPortalData();
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authToken) return;
    setPortalFeedback(null);
    const res = await fetch('/api/guest/profile', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify(profileForm),
    });
    if (res.ok) {
      setPortalFeedback({ type: 'success', text: t('portal.profile_saved') });
      await loadPortalData();
    }
  };

  // Non-guest users visiting /portal -> redirect smoothly to /admin
  if (authUser && authUser.role_slug !== 'guest') {
    const roleLabel =
      authUser.role_slug === 'super_admin'
        ? t('admin_login.role_super')
        : authUser.role_slug === 'admin'
          ? t('admin_shell.role_op')
          : t('admin_login.role_agent');

    return (
      <div className="min-h-screen bg-[#F4F8FB] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 text-center space-y-4">
          <div className="flex justify-end">
            <LanguageSwitcher />
          </div>
          <BadgeCheck className="w-10 h-10 text-[#1687C9] mx-auto" />
          <h1 className="text-xl font-extrabold text-[#123B67]">{t('portal.redirect_title')}</h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {t('portal.redirect_desc')
              .replace('{name}', authUser.name)
              .replace('{role}', roleLabel)}
          </p>
          <div className="flex flex-col gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => navigate('/admin')}
              className="w-full py-3 rounded-xl bg-[#123B67] hover:bg-[#1687C9] text-white text-xs sm:text-sm font-semibold cursor-pointer"
            >
              {t('portal.open_admin')}
            </button>
            <button
              type="button"
              onClick={logout}
              className="w-full py-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-semibold cursor-pointer"
            >
              {t('portal.logout_guest')}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // GUEST-ONLY AUTHENTICATION PORTAL (LOGIN & REGISTER)
  if (!authUser || !authToken) {
    return (
      <div className="min-h-screen bg-[#F4F8FB] flex flex-col justify-center py-6 sm:py-10 px-4">
        <div className="max-w-xl w-full mx-auto space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-1.5 py-2 text-xs sm:text-sm font-semibold text-[#1687C9] hover:text-[#123B67] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t('portal.back_home')}</span>
            </button>
            <div className="flex items-center gap-3">
              <LanguageSwitcher />
              <button
                type="button"
                onClick={() => navigate('/admin')}
                className="py-2 text-xs font-semibold text-slate-600 hover:text-[#123B67] cursor-pointer"
              >
                {t('portal.admin_link')}
              </button>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-8 shadow-xs space-y-6 animate-tp-scale-in">
            <div className="flex items-start gap-3.5">
              <img
                src={data?.settings.logo_url || '/assets/aistudio/Gemini_Generated_Image_w00t36w00t36w00t_3c074d89.png'}
                alt="Travelerspapua"
                className="w-11 h-11 rounded-full object-contain border border-slate-200 shrink-0"
              />
              <div className="space-y-1">
                <h1 className="text-xl sm:text-2xl font-extrabold text-[#123B67] tracking-tight">
                  {t('portal.auth_title')}
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{t('portal.auth_subtitle')}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100 text-xs sm:text-sm">
              <button
                type="button"
                onClick={() => {
                  setAuthMode('login');
                  setAuthError('');
                  setWrongRoleError(false);
                }}
                className={`py-2.5 px-3 rounded-lg font-semibold cursor-pointer transition-colors ${
                  authMode === 'login' ? 'bg-white text-[#123B67] shadow-xs' : 'text-slate-600 hover:text-[#123B67]'
                }`}
              >
                {t('portal.tab_login')}
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode('register_guest');
                  setAuthError('');
                  setWrongRoleError(false);
                }}
                className={`py-2.5 px-3 rounded-lg font-semibold cursor-pointer transition-colors ${
                  authMode === 'register_guest' ? 'bg-white text-[#123B67] shadow-xs' : 'text-slate-600 hover:text-[#123B67]'
                }`}
              >
                {t('portal.tab_register')}
              </button>
            </div>

            {authError && (
              <div role="alert" className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium space-y-2">
                <p>{authError}</p>
                {wrongRoleError && (
                  <button
                    type="button"
                    onClick={() => navigate('/admin')}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#123B67] text-white font-semibold cursor-pointer"
                  >
                    {t('portal.open_admin_now')}
                  </button>
                )}
              </div>
            )}
            {authSuccess && (
              <div role="status" className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-medium">
                {authSuccess}
              </div>
            )}

            {authMode === 'login' ? (
              <form onSubmit={handleLogin} className="space-y-4 text-xs sm:text-sm">
                <div>
                  <label htmlFor="portal-email" className="block font-semibold text-[#123B67] mb-1.5">
                    {t('portal.email_label')}
                  </label>
                  <input
                    id="portal-email"
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="w-full px-3.5 py-3 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1687C9]"
                  />
                </div>
                <div>
                  <label htmlFor="portal-password" className="block font-semibold text-[#123B67] mb-1.5">
                    {t('portal.password_label')}
                  </label>
                  <input
                    id="portal-password"
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3.5 py-3 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1687C9]"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] text-slate-500">{t('forgot.login_hint')}</span>
                  <button
                    type="button"
                    onClick={() => navigate('/lupa-password?from=portal')}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-sky-50 hover:bg-sky-100 border border-sky-200/80 text-[11px] font-semibold text-[#1687C9] hover:text-[#123B67] cursor-pointer transition-colors"
                  >
                    <KeyRound className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span>{t('forgot.login_btn')}</span>
                  </button>
                </div>
                <button
                  type="submit"
                  disabled={authBusy}
                  className="w-full min-h-[46px] py-3 rounded-xl bg-[#1687C9] hover:bg-[#123B67] text-white text-sm font-semibold cursor-pointer transition-colors disabled:opacity-60"
                >
                  {authBusy ? t('portal.checking_account') : t('portal.login_submit')}
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegisterGuest} className="space-y-3.5 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-[#123B67] mb-1">{t('portal.reg_name')}</label>
                    <input
                      type="text"
                      required
                      value={guestReg.name}
                      onChange={(e) => setGuestReg({ ...guestReg, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#123B67] mb-1">{t('portal.reg_email')}</label>
                    <input
                      type="email"
                      required
                      value={guestReg.email}
                      onChange={(e) => setGuestReg({ ...guestReg, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#123B67] mb-1">{t('portal.reg_phone')}</label>
                    <input
                      type="text"
                      required
                      value={guestReg.phone}
                      onChange={(e) => setGuestReg({ ...guestReg, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#123B67] mb-1">{t('portal.reg_country')}</label>
                    <input
                      type="text"
                      value={guestReg.country}
                      onChange={(e) => setGuestReg({ ...guestReg, country: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#123B67] mb-1">{t('portal.reg_password')}</label>
                    <input
                      type="password"
                      required
                      minLength={8}
                      value={guestReg.password}
                      onChange={(e) => setGuestReg({ ...guestReg, password: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#123B67] mb-1">{t('portal.reg_confirm')}</label>
                    <input
                      type="password"
                      required
                      minLength={8}
                      value={guestReg.confirm_password}
                      onChange={(e) => setGuestReg({ ...guestReg, confirm_password: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={authBusy}
                  className="w-full min-h-[46px] py-3 rounded-xl bg-[#123B67] hover:bg-[#1687C9] text-white text-sm font-semibold cursor-pointer inline-flex items-center justify-center gap-1.5 transition-colors disabled:opacity-60"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>{authBusy ? t('portal.registering') : t('portal.reg_submit')}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  }

  // LOGGED-IN RESPONSIVE GUEST PORTAL WORKSPACE
  const services = data?.services || [];
  const remainingTotal = bookings.reduce((s, b) => s + (b.remaining_amount || 0), 0);

  const guestMenuItems: Array<{
    key: GuestTab;
    label: string;
    count?: number;
    icon: React.ReactNode;
  }> = [
    { key: 'overview', label: t('portal.tab_overview'), icon: <LayoutDashboard className="w-4 h-4" /> },
    { key: 'bookings', label: t('portal.tab_bookings'), count: bookings.length, icon: <ListChecks className="w-4 h-4" /> },
    { key: 'new_booking', label: t('portal.create_booking_btn'), icon: <Plus className="w-4 h-4" /> },
    { key: 'tickets', label: t('portal.tab_tickets'), count: tickets.length, icon: <Ticket className="w-4 h-4" /> },
    { key: 'profile', label: t('portal.tab_profile'), icon: <UserCheck className="w-4 h-4" /> },
  ];

  const activeMenuItem = guestMenuItems.find((item) => item.key === activeTab) || guestMenuItems[0];

  return (
    <div className="min-h-screen bg-[#F6F8FB]">
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200 px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex items-center gap-2 font-extrabold text-[#123B67] cursor-pointer shrink-0 min-h-[40px]"
          >
            <img
              src={data?.settings.logo_url || '/assets/aistudio/Gemini_Generated_Image_w00t36w00t36w00t_3c074d89.png'}
              alt="Travelerspapua"
              className="w-8 h-8 rounded-full object-contain border border-slate-200"
            />
            <span className="hidden sm:inline whitespace-nowrap">Travelerspapua</span>
          </button>
          <span className="text-slate-300 hidden sm:inline">/</span>
          <span className="text-xs font-semibold text-slate-600 truncate max-w-[140px] sm:max-w-xs">
            {authUser.name}
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <LanguageSwitcher />
          <NotificationBell
            authToken={authToken}
            onSelectLinkTab={(tab) => {
              if (tab === 'tickets' || tab === 'bookings') setActiveTab(tab);
            }}
          />
          <button
            type="button"
            onClick={logout}
            aria-label={t('portal.logout_btn')}
            className="inline-flex items-center justify-center gap-1.5 px-3 min-h-[40px] rounded-xl bg-slate-100 hover:bg-rose-50 hover:text-rose-700 text-xs font-semibold text-[#123B67] cursor-pointer whitespace-nowrap"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">{t('portal.logout_btn')}</span>
          </button>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-3 sm:px-6 py-4 sm:py-6 space-y-4 sm:space-y-5">
        {/* SINGLE MODERN DASHBOARD MENU BUTTON */}
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            data-testid="guest-menu-btn"
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            className="w-full sm:w-auto sm:min-w-[280px] inline-flex items-center justify-between gap-3 px-4 py-3 min-h-[48px] rounded-2xl bg-[#123B67] hover:bg-[#1687C9] text-white text-sm font-semibold shadow-xs cursor-pointer transition-colors"
          >
            <span className="inline-flex items-center gap-2.5 min-w-0">
              <Menu className="w-4 h-4 text-sky-200 shrink-0" aria-hidden="true" />
              <span className="truncate">
                {t('portal.menu_btn')} · {activeMenuItem.label}
              </span>
            </span>
            <ChevronDown className="w-4 h-4 shrink-0 text-sky-200" aria-hidden="true" />
          </button>
        </div>

        {/* RESPONSIVE SINGLE-BUTTON MENU POP-UP */}
        <ResponsiveModal
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
          title={t('portal.menu_title')}
          subtitle={authUser.name}
          maxWidthClass="max-w-md"
        >
          <nav aria-label={t('portal.nav_aria')} className="space-y-1.5">
            {guestMenuItems.map((item) => {
              const isActive = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.key);
                    setMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between gap-3 px-4 py-3 min-h-[48px] rounded-xl text-left text-xs sm:text-sm font-semibold cursor-pointer transition-colors ${
                    isActive
                      ? 'bg-[#123B67] text-white'
                      : 'bg-slate-50 text-[#123B67] hover:bg-sky-50'
                  }`}
                >
                  <span className="inline-flex items-center gap-3 min-w-0">
                    <span className={isActive ? 'text-sky-200' : 'text-[#1687C9]'}>{item.icon}</span>
                    <span className="truncate">{item.label}</span>
                  </span>
                  {typeof item.count === 'number' && (
                    <span
                      className={`px-2 py-0.5 rounded-lg font-mono text-xs tabular-nums ${
                        isActive ? 'bg-white/15 text-white' : 'bg-white border border-slate-200 text-slate-600'
                      }`}
                    >
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}

            <div className="pt-2 mt-2 border-t border-slate-200 space-y-1.5">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  navigate('/verifikasi-tiket');
                }}
                className="w-full flex items-center gap-3 px-4 py-3 min-h-[48px] rounded-xl text-left text-xs sm:text-sm font-semibold text-[#123B67] hover:bg-slate-50 cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 text-[#1687C9]" aria-hidden="true" />
                <span>{t('portal.verify_ticket_link')}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  navigate('/');
                }}
                className="w-full flex items-center gap-3 px-4 py-3 min-h-[48px] rounded-xl text-left text-xs sm:text-sm font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                <Home className="w-4 h-4 text-slate-400" aria-hidden="true" />
                <span>{t('portal.home_btn')}</span>
              </button>
            </div>
          </nav>
        </ResponsiveModal>

        {portalFeedback && (
          <p
            role="status"
            className={`p-3.5 rounded-xl border text-xs font-medium ${
              portalFeedback.type === 'error'
                ? 'bg-rose-50 border-rose-200 text-rose-700'
                : 'bg-emerald-50 border-emerald-200 text-emerald-800'
            }`}
          >
            {portalFeedback.text}
          </p>
        )}

        {/* OVERVIEW — COMPACT 3-COLUMN STATS + REGIONAL LEVY INFO + NEXT STEP */}
        {activeTab === 'overview' && (
          <div className="space-y-4 animate-tp-fade-up">
            <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-1.5">
              <p className="text-[11px] sm:text-xs font-semibold text-[#1687C9]">{t('portal.welcome_badge')}</p>
              <h1 className="text-base sm:text-xl font-extrabold text-[#123B67] tracking-tight">
                {t('portal.welcome_title').replace('{name}', guestProfile?.full_name || authUser.name)}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{t('portal.welcome_desc')}</p>
            </div>

            {/* 3 COMPACT SIDE-BY-SIDE STAT BOXES (NO VERTICAL STACKING) */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => setActiveTab('bookings')}
                className="p-2.5 sm:p-4 bg-white border border-slate-200 hover:border-[#1687C9] rounded-xl sm:rounded-2xl text-left transition-colors cursor-pointer min-w-0 flex flex-col justify-between gap-1.5"
              >
                <p className="text-[10px] sm:text-xs font-medium text-slate-500 leading-tight">{t('portal.kpi_bookings')}</p>
                <p className="text-base sm:text-2xl font-extrabold font-mono text-[#123B67] tabular-nums leading-none">
                  {bookings.length}
                </p>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('tickets')}
                className="p-2.5 sm:p-4 bg-white border border-slate-200 hover:border-[#1687C9] rounded-xl sm:rounded-2xl text-left transition-colors cursor-pointer min-w-0 flex flex-col justify-between gap-1.5"
              >
                <p className="text-[10px] sm:text-xs font-medium text-slate-500 leading-tight">{t('portal.kpi_tickets')}</p>
                <p className="text-base sm:text-2xl font-extrabold font-mono text-[#1687C9] tabular-nums leading-none">
                  {tickets.length}
                </p>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('bookings')}
                className="p-2.5 sm:p-4 bg-white border border-slate-200 hover:border-[#1687C9] rounded-xl sm:rounded-2xl text-left transition-colors cursor-pointer min-w-0 flex flex-col justify-between gap-1.5"
              >
                <p className="text-[10px] sm:text-xs font-medium text-slate-500 leading-tight">{t('portal.kpi_remaining')}</p>
                <p className="text-xs sm:text-xl font-extrabold font-mono text-amber-700 tabular-nums tracking-tight leading-none break-words">
                  {formatCurrencyForLocale(remainingTotal, locale)}
                </p>
              </button>
            </div>

            {/* MANDATORY REGIONAL LEVY (SIPARI RAJA AMPAT) INFO + DIRECT LINK + BOOKING NEXT STEP */}
            <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-4 sm:p-5 space-y-3">
              <div className="flex items-start gap-2.5">
                <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1 min-w-0">
                  <h2 className="text-xs sm:text-sm font-bold text-[#123B67]">{t('portal.retribution_title')}</h2>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    <LinkifiedText text={convertIdrTextForLocale(t('portal.retribution_desc'), locale)} />
                  </p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
                <a
                  href={SIPARI_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="guest-sipari-btn"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-xl bg-white hover:bg-sky-50 border border-[#1687C9] text-[#123B67] text-xs sm:text-sm font-bold transition-colors"
                >
                  <span>{t('portal.open_sipari_btn')}</span>
                  <ExternalLink className="w-4 h-4 text-[#1687C9] shrink-0" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setActiveTab('new_booking')}
                  data-testid="guest-next-booking-btn"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-xl bg-[#1687C9] hover:bg-[#123B67] text-white text-xs sm:text-sm font-bold cursor-pointer transition-colors"
                >
                  <span>{t('portal.next_to_booking_btn')}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* BOOKINGS LIST */}
        {activeTab === 'bookings' && (
          <div className="space-y-3 animate-tp-fade-up">
            {/* Mobile Card View */}
            <div className="md:hidden space-y-3">
              {bookings.length === 0 ? (
                <div className="p-6 bg-white border border-slate-200 rounded-2xl text-center text-xs text-slate-500">
                  {t('portal.no_bookings')}
                </div>
              ) : (
                bookings.map((b) => {
                  const stStyle = BOOKING_STATUS_STYLE[b.status];
                  const payStyle = PAYMENT_STATUS_STYLE[b.payment_status];
                  const bTicket = tickets.find((tk) => tk.booking_id === b.id);
                  return (
                    <div key={b.id} className="p-4 bg-white border border-slate-200 rounded-2xl space-y-3 text-xs">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-mono font-bold text-[#123B67]">{b.booking_code}</p>
                          <p className="text-[11px] text-slate-500">
                            {b.guests_count} {t('portal.participants_unit')}
                          </p>
                        </div>
                        <span className={`px-2 py-0.5 rounded border text-[10px] font-semibold ${stStyle.bg} ${stStyle.text}`}>
                          {getStatusLabel(b.status, locale, data?.translations)}
                        </span>
                      </div>
                      <div>
                        <p className="font-semibold text-[#123B67]">{localizeServiceName(b.service_id, b.service_name)}</p>
                        <p className="font-mono text-[11px] text-slate-500">
                          {b.arrival_date} {t('portal.date_to')} {b.departure_date}
                        </p>
                      </div>
                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
                        <div>
                          <p className="font-mono font-bold text-[#123B67]">{formatCurrencyForLocale(b.total_amount, locale)}</p>
                          <span className={`inline-block mt-1 px-2 py-0.5 rounded border text-[10px] font-semibold ${payStyle}`}>
                            {getPaymentStatusLabel(b.payment_status, locale, data?.translations)}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1.5 justify-end">
                          {b.remaining_amount > 0 && b.status !== 'cancelled' && b.status !== 'rejected' && (
                            <button
                              type="button"
                              onClick={() => {
                                setPayModalBooking(b);
                                setPayForm({
                                  payment_kind: b.paid_amount > 0 ? 'settlement' : 'dp',
                                  amount: String(b.paid_amount > 0 ? b.remaining_amount : b.dp_required_amount),
                                  transfer_date: new Date().toISOString().slice(0, 10),
                                  sender_name: authUser.name,
                                  bank_method: banks[0]?.bank_name || 'Transfer Bank BCA',
                                  proof_url: '',
                                });
                              }}
                              className="px-3 py-2 rounded-lg bg-[#1687C9] text-white font-semibold cursor-pointer"
                            >
                              {b.paid_amount > 0 ? t('portal.pay_settlement') : t('portal.pay_dp')}
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => setInvoiceBooking(b)}
                            className="px-3 py-2 rounded-lg border border-slate-200 text-[#123B67] font-semibold cursor-pointer"
                          >
                            {t('portal.invoice_btn')}
                          </button>
                          {bTicket && (
                            <button
                              type="button"
                              onClick={() => setTicketModal(bTicket)}
                              className="px-3 py-2 rounded-lg bg-emerald-600 text-white font-semibold cursor-pointer"
                            >
                              {t('portal.ticket_btn')}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Desktop Table View */}
            <div className="hidden md:block bg-white border border-slate-200 rounded-2xl overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
                    <th className="py-3 px-4 font-semibold">{t('portal.col_code')}</th>
                    <th className="py-3 px-4 font-semibold">{t('portal.col_trip')}</th>
                    <th className="py-3 px-4 font-semibold text-right">{t('portal.col_billing')}</th>
                    <th className="py-3 px-4 font-semibold">{t('portal.col_status')}</th>
                    <th className="py-3 px-4 font-semibold text-right">{t('portal.col_actions')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {bookings.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-slate-500">
                        {t('portal.no_bookings')}
                      </td>
                    </tr>
                  ) : (
                    bookings.map((b) => {
                      const stStyle = BOOKING_STATUS_STYLE[b.status];
                      const payStyle = PAYMENT_STATUS_STYLE[b.payment_status];
                      const bTicket = tickets.find((tk) => tk.booking_id === b.id);
                      return (
                        <tr key={b.id} className="hover:bg-slate-50/70">
                          <td className="py-3 px-4 whitespace-nowrap">
                            <p className="font-mono font-bold text-[#123B67]">{b.booking_code}</p>
                            <p className="text-[11px] text-slate-500">
                              {b.full_name} ({b.guests_count} {t('portal.participants_unit')})
                            </p>
                          </td>
                          <td className="py-3 px-4">
                            <p className="font-semibold text-[#123B67]">{localizeServiceName(b.service_id, b.service_name)}</p>
                            <p className="font-mono text-[11px] text-slate-500">
                              {b.arrival_date} {t('portal.date_to')} {b.departure_date}
                            </p>
                          </td>
                          <td className="py-3 px-4 text-right font-mono tabular-nums whitespace-nowrap">
                            <p className="font-bold text-[#123B67]">{formatCurrencyForLocale(b.total_amount, locale)}</p>
                            <p className="text-[11px] text-emerald-700">
                              {t('portal.paid_prefix')}: {formatCurrencyForLocale(b.paid_amount, locale)}
                            </p>
                            {b.remaining_amount > 0 && (
                              <p className="text-[11px] text-amber-700">
                                {t('portal.rem_prefix')}: {formatCurrencyForLocale(b.remaining_amount, locale)}
                              </p>
                            )}
                          </td>
                          <td className="py-3 px-4 space-y-1 whitespace-nowrap">
                            <span className={`inline-block px-2 py-0.5 rounded border text-[11px] font-semibold ${stStyle.bg} ${stStyle.text}`}>
                              {getStatusLabel(b.status, locale, data?.translations)}
                            </span>
                            <br />
                            <span className={`inline-block px-2 py-0.5 rounded border text-[10px] font-semibold ${payStyle}`}>
                              {getPaymentStatusLabel(b.payment_status, locale, data?.translations)}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-1.5">
                              {b.remaining_amount > 0 && b.status !== 'cancelled' && b.status !== 'rejected' && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setPayModalBooking(b);
                                    setPayForm({
                                      payment_kind: b.paid_amount > 0 ? 'settlement' : 'dp',
                                      amount: String(b.paid_amount > 0 ? b.remaining_amount : b.dp_required_amount),
                                      transfer_date: new Date().toISOString().slice(0, 10),
                                      sender_name: authUser.name,
                                      bank_method: banks[0]?.bank_name || 'Transfer Bank BCA',
                                      proof_url: '',
                                    });
                                  }}
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#1687C9] hover:bg-[#123B67] text-white font-semibold cursor-pointer"
                                >
                                  <Upload className="w-3 h-3" />
                                  <span>{b.paid_amount > 0 ? t('portal.pay_settlement') : t('portal.pay_dp')}</span>
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => setInvoiceBooking(b)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 text-[#123B67] hover:bg-slate-50 font-semibold cursor-pointer"
                              >
                                <Receipt className="w-3 h-3" />
                                <span>{t('portal.invoice_btn')}</span>
                              </button>
                              {bTicket && (
                                <button
                                  type="button"
                                  onClick={() => setTicketModal(bTicket)}
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white font-semibold cursor-pointer"
                                >
                                  <QrCode className="w-3 h-3" />
                                  <span>{t('portal.ticket_btn')}</span>
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* CREATE NEW BOOKING */}
        {activeTab === 'new_booking' && (
          <form
            onSubmit={handleCreatePortalBooking}
            className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4 text-xs animate-tp-fade-up"
          >
            <h2 className="text-base font-bold text-[#123B67] flex items-center gap-2">
              <CalendarCheck className="w-4 h-4 text-[#1687C9]" />
              <span>{t('portal.new_booking_title')}</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('portal.product_label')}</label>
                <select
                  required
                  value={newBookingForm.service_id}
                  onChange={(e) => setNewBookingForm({ ...newBookingForm, service_id: e.target.value, schedule_id: '' })}
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-lg bg-white"
                >
                  <option value="">{t('portal.select_product')}</option>
                  {services.map((s) => {
                    const loc = getLocalizedService(s, locale, data?.categories || []);
                    return (
                      <option key={s.id} value={String(s.id)}>
                        {loc.name} ({formatServicePriceLabel(loc.price_label, s.price_idr, locale)})
                      </option>
                    );
                  })}
                </select>
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('portal.schedule_label')}</label>
                <select
                  value={newBookingForm.schedule_id}
                  onChange={(e) => {
                    const sc = schedules.find((x) => String(x.id) === e.target.value);
                    setNewBookingForm({
                      ...newBookingForm,
                      schedule_id: e.target.value,
                      arrival_date: sc ? sc.departure_date : newBookingForm.arrival_date,
                      departure_date: sc ? sc.return_date : newBookingForm.departure_date,
                    });
                  }}
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-lg bg-white"
                >
                  <option value="">{t('portal.flexible_schedule')}</option>
                  {schedules
                    .filter((sc) => !newBookingForm.service_id || sc.service_id === Number(newBookingForm.service_id))
                    .map((sc) => (
                      <option key={sc.id} value={String(sc.id)} disabled={sc.capacity - sc.booked_seats <= 0}>
                        {sc.departure_date} ({t('portal.seats_left').replace('{n}', String(Math.max(0, sc.capacity - sc.booked_seats)))} ·{' '}
                        {formatCurrencyForLocale(sc.adult_price_idr, locale)})
                      </option>
                    ))}
                </select>
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('portal.payment_choice')}</label>
                <select
                  value={newBookingForm.payment_choice}
                  onChange={(e) => setNewBookingForm({ ...newBookingForm, payment_choice: e.target.value as 'dp' | 'full' })}
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-lg bg-white"
                >
                  <option value="dp">{t('portal.opt_dp').replace('{pct}', String(minDpPct))}</option>
                  <option value="full">{t('portal.opt_full')}</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('portal.guest_name_label')}</label>
                <input
                  type="text"
                  required
                  value={newBookingForm.full_name}
                  onChange={(e) => setNewBookingForm({ ...newBookingForm, full_name: e.target.value })}
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('portal.guest_email_label')}</label>
                <input
                  type="email"
                  required
                  value={newBookingForm.email}
                  onChange={(e) => setNewBookingForm({ ...newBookingForm, email: e.target.value })}
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('portal.guest_wa_label')}</label>
                <input
                  type="text"
                  required
                  value={newBookingForm.whatsapp}
                  onChange={(e) => setNewBookingForm({ ...newBookingForm, whatsapp: e.target.value })}
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('portal.dep_date_label')}</label>
                <input
                  type="date"
                  required
                  value={newBookingForm.arrival_date}
                  onChange={(e) => setNewBookingForm({ ...newBookingForm, arrival_date: e.target.value })}
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('portal.ret_date_label')}</label>
                <input
                  type="date"
                  required
                  value={newBookingForm.departure_date}
                  onChange={(e) => setNewBookingForm({ ...newBookingForm, departure_date: e.target.value })}
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('portal.total_guests_label')}</label>
                <input
                  type="number"
                  required
                  min={1}
                  value={newBookingForm.guests_count}
                  onChange={(e) =>
                    setNewBookingForm({
                      ...newBookingForm,
                      guests_count: e.target.value,
                      adults_count: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-lg font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('portal.participants_label')}</label>
                <textarea
                  rows={3}
                  placeholder={t('portal.participants_placeholder')}
                  value={newBookingForm.participant_names_text}
                  onChange={(e) => setNewBookingForm({ ...newBookingForm, participant_names_text: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('portal.special_req_label')}</label>
                <textarea
                  rows={3}
                  value={newBookingForm.special_request}
                  onChange={(e) => setNewBookingForm({ ...newBookingForm, special_request: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-2 border-t border-slate-100">
              <FileUploadButton
                authToken={authToken}
                uploadEndpoint="/api/portal/upload"
                accept="image/*,.pdf"
                uploadedUrl={newBookingForm.ktp_doc_url}
                previewAlt="Preview KTP / Paspor"
                label={newBookingForm.ktp_doc_url ? t('portal.ktp_uploaded') : t('portal.upload_ktp')}
                onUploaded={(url) => {
                  setNewBookingForm({ ...newBookingForm, ktp_doc_url: url });
                  setPortalFeedback({ type: 'success', text: t('portal.upload_done_notif') });
                }}
                onRemove={() => setNewBookingForm({ ...newBookingForm, ktp_doc_url: '' })}
              />
              <button
                type="submit"
                className="w-full sm:w-auto min-h-[44px] px-6 py-3 rounded-xl bg-[#1687C9] hover:bg-[#123B67] text-white font-semibold cursor-pointer shrink-0"
              >
                {t('portal.submit_booking')}
              </button>
            </div>
          </form>
        )}

        {/* E-TICKETS */}
        {activeTab === 'tickets' && (
          <div className="space-y-4 animate-tp-fade-up">
            <div className="p-4 bg-white border border-slate-200 rounded-2xl flex flex-wrap items-center justify-between gap-3 text-xs">
              <p className="text-slate-600">{t('verify.guest_only_subtitle')}</p>
              <button
                type="button"
                onClick={() => navigate('/verifikasi-tiket')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-50 border border-sky-200 text-[#123B67] hover:bg-sky-100 font-semibold cursor-pointer shrink-0"
              >
                <Ticket className="w-3.5 h-3.5 text-[#1687C9]" aria-hidden="true" />
                <span>{t('verify.title')}</span>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {tickets.length === 0 ? (
                <div className="col-span-full p-8 bg-white border border-slate-200 rounded-2xl text-center text-xs text-slate-500">
                  {t('portal.no_tickets')}
                </div>
              ) : (
                tickets.map((tk) => (
                  <div key={tk.id} className="p-5 bg-white border border-slate-200 rounded-2xl space-y-3 text-xs">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-mono font-bold text-[#1687C9]">{tk.ticket_number}</p>
                        <h3 className="text-sm font-bold text-[#123B67] mt-0.5">{tk.service_name}</h3>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-700 font-semibold uppercase text-[10px]">
                        {getTicketStatusLabel(tk.status, locale, data?.translations)}
                      </span>
                    </div>
                    <p className="text-slate-600">
                      {t('portal.guest_prefix')}: <strong>{tk.guest_name}</strong> ({tk.guests_count}{' '}
                      {t('portal.participants_unit')}) · {t('portal.dep_prefix')}{' '}
                      <span className="font-mono">{tk.departure_date}</span>
                    </p>
                    <p className="text-slate-500">
                      {t('portal.meeting_point')}: {tk.meeting_point}
                    </p>
                    <button
                      type="button"
                      onClick={() => setTicketModal(tk)}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#123B67] hover:bg-[#1687C9] text-white font-semibold cursor-pointer"
                    >
                      <Ticket className="w-3.5 h-3.5" />
                      <span>{t('portal.view_qr_pdf')}</span>
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* PROFILE */}
        {activeTab === 'profile' && (
          <form onSubmit={handleSaveProfile} className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4 text-xs animate-tp-fade-up">
            <h2 className="text-base font-bold text-[#123B67] flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-[#1687C9]" />
              <span>{t('portal.profile_title')}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('portal.profile_name')}</label>
                <input
                  type="text"
                  value={profileForm.full_name}
                  onChange={(e) => setProfileForm({ ...profileForm, full_name: e.target.value })}
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('portal.profile_wa')}</label>
                <input
                  type="text"
                  value={profileForm.whatsapp}
                  onChange={(e) => setProfileForm({ ...profileForm, whatsapp: e.target.value, phone: e.target.value })}
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('portal.profile_id')}</label>
                <input
                  type="text"
                  value={profileForm.identity_number}
                  onChange={(e) => setProfileForm({ ...profileForm, identity_number: e.target.value })}
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-lg font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('portal.profile_country')}</label>
                <input
                  type="text"
                  value={profileForm.country}
                  onChange={(e) => setProfileForm({ ...profileForm, country: e.target.value })}
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-lg"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-semibold text-[#123B67] mb-1">{t('portal.profile_address')}</label>
                <input
                  type="text"
                  value={profileForm.address}
                  onChange={(e) => setProfileForm({ ...profileForm, address: e.target.value })}
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-lg"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#123B67] hover:bg-[#1687C9] text-white font-semibold cursor-pointer"
            >
              {t('portal.profile_save')}
            </button>
          </form>
        )}
      </div>

      {/* UPLOAD PAYMENT PROOF MODAL */}
      <ResponsiveModal
        open={Boolean(payModalBooking)}
        onClose={() => setPayModalBooking(null)}
        title={t('portal.pay_modal_title')}
        subtitle={payModalBooking?.booking_code}
        maxWidthClass="max-w-lg"
      >
        {payModalBooking && (
          <form onSubmit={handleSubmitPaymentProof} className="space-y-4">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap justify-between gap-2">
              <span>{t('portal.pay_remaining')}</span>
              <strong className="font-mono text-[#123B67] tabular-nums">
                {formatCurrencyForLocale(payModalBooking.remaining_amount, locale)}
              </strong>
            </div>

            {banks.length > 0 && (
              <div
                data-testid="payment-modal-banks"
                className="rounded-xl border border-sky-200 bg-sky-50/60 overflow-hidden text-xs"
              >
                <div className="px-3.5 py-2.5 border-b border-sky-200/80 flex items-center gap-1.5 font-bold text-[#123B67]">
                  <CreditCard className="w-3.5 h-3.5 text-[#1687C9] shrink-0" aria-hidden="true" />
                  <span>{t('portal.banks_title').replace('{pct}', String(minDpPct))}</span>
                </div>
                <div className="divide-y divide-sky-200/60">
                  {banks.map((b) => (
                    <div key={b.id} className="px-3.5 py-2 flex flex-wrap items-center justify-between gap-1.5">
                      <div>
                        <p className="font-bold text-[#123B67]">{b.bank_name}</p>
                        <p className="text-[11px] text-slate-600">
                          {t('invoice.account_holder_prefix')} {b.account_holder}
                        </p>
                      </div>
                      <p className="font-mono font-extrabold text-[#1687C9] tabular-nums">{b.account_number}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('portal.pay_kind')}</label>
                <select
                  value={payForm.payment_kind}
                  onChange={(e) => setPayForm({ ...payForm, payment_kind: e.target.value as PaymentKind })}
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-lg bg-white"
                >
                  <option value="dp">{t('portal.kind_dp')}</option>
                  <option value="settlement">{t('portal.kind_settlement')}</option>
                  <option value="full">{t('portal.kind_full')}</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('portal.pay_amount')}</label>
                <input
                  type="number"
                  required
                  min={1000}
                  value={payForm.amount}
                  onChange={(e) => setPayForm({ ...payForm, amount: e.target.value })}
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-lg font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('portal.pay_sender')}</label>
                <input
                  type="text"
                  required
                  value={payForm.sender_name}
                  onChange={(e) => setPayForm({ ...payForm, sender_name: e.target.value })}
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('portal.pay_date')}</label>
                <input
                  type="date"
                  required
                  value={payForm.transfer_date}
                  onChange={(e) => setPayForm({ ...payForm, transfer_date: e.target.value })}
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-lg"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-[#123B67] mb-1">{t('portal.pay_bank')}</label>
              <select
                value={payForm.bank_method}
                onChange={(e) => setPayForm({ ...payForm, bank_method: e.target.value })}
                className="w-full px-3 py-2.5 border border-slate-300 rounded-lg bg-white"
              >
                {banks.map((b) => (
                  <option key={b.id} value={`${b.bank_name} - ${b.account_number}`}>
                    {b.bank_name} ({b.account_number} · {t('invoice.account_holder_prefix')} {b.account_holder})
                  </option>
                ))}
                <option value="Transfer Bank Lainnya">{t('portal.pay_other_bank')}</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block font-semibold text-[#123B67]">{t('portal.pay_proof_label')}</label>
              <FileUploadButton
                authToken={authToken}
                uploadEndpoint="/api/portal/upload"
                accept="image/*,.pdf"
                uploadedUrl={payForm.proof_url}
                previewAlt="Preview Bukti Transfer"
                label={payForm.proof_url ? t('portal.proof_uploaded') : t('portal.choose_proof')}
                onUploaded={(url) => setPayForm({ ...payForm, proof_url: url })}
                onRemove={() => setPayForm({ ...payForm, proof_url: '' })}
              />
            </div>

            <button
              type="submit"
              disabled={!payForm.proof_url}
              className="w-full min-h-[44px] py-2.5 rounded-xl bg-[#1687C9] hover:bg-[#123B67] text-white font-semibold cursor-pointer disabled:opacity-50"
            >
              {t('portal.submit_proof')}
            </button>
          </form>
        )}
      </ResponsiveModal>

      <InvoiceReceiptModal
        booking={invoiceBooking}
        payments={payments}
        banks={banks}
        onClose={() => setInvoiceBooking(null)}
      />

      <ETicketQrModal
        ticket={ticketModal}
        authToken={authToken}
        onClose={() => setTicketModal(null)}
      />
    </div>
  );
}
