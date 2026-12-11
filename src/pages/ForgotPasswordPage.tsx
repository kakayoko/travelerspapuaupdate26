import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  LockKeyhole,
  MessageCircle,
  ShieldAlert,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { buildWhatsAppLink } from '../utils/validation';
import { LanguageSwitcher } from '../components/common/LanguageSwitcher';

type ForgotTab = 'request' | 'confirm';
type AccountTypeHint = 'admin' | 'agent' | 'guest';

export function ForgotPasswordPage() {
  const { currentPath, navigate, data, t } = useApp();
  const queryStr = currentPath.includes('?') ? currentPath.split('?')[1] : '';
  const params = new URLSearchParams(queryStr);
  const fromPortal = params.get('from') === 'portal' ? 'portal' : 'admin';

  const [tab, setTab] = useState<ForgotTab>(() => (params.get('step') === 'confirm' ? 'confirm' : 'request'));
  const [accountType, setAccountType] = useState<AccountTypeHint>(() =>
    fromPortal === 'portal' ? 'guest' : 'agent'
  );
  const [requesterName, setRequesterName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [note, setNote] = useState('');

  const [confirmEmail, setConfirmEmail] = useState('');
  const [resetCode, setResetCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPw, setShowNewPw] = useState(false);

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [requestResult, setRequestResult] = useState<{
    requestCode: string;
    adminWhatsapp: string;
    message: string;
    email: string;
    whatsapp: string;
  } | null>(null);
  const [confirmSuccess, setConfirmSuccess] = useState<{
    message: string;
    roleSlug?: string;
  } | null>(null);

  useEffect(() => {
    const q = currentPath.includes('?') ? currentPath.split('?')[1] : '';
    const p = new URLSearchParams(q);
    if (p.get('step') === 'confirm') setTab('confirm');
    const codeParam = p.get('code');
    if (codeParam) {
      setResetCode(codeParam);
      setTab('confirm');
    }
    const emailParam = p.get('email');
    if (emailParam) {
      setEmail(emailParam);
      setConfirmEmail(emailParam);
    }
  }, [currentPath]);

  const handleRequestSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setRequestResult(null);
    setBusy(true);
    try {
      const res = await fetch('/api/auth/forgot-password-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          requester_name: requesterName,
          email,
          whatsapp,
          account_type_hint: accountType,
          note,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(json.error || 'Gagal mengirim permintaan reset password.');
        return;
      }
      setConfirmEmail(email.trim().toLowerCase());
      setRequestResult({
        requestCode: json.request_code,
        adminWhatsapp: json.admin_whatsapp || data?.settings.whatsapp_number || '+628214959955',
        message: json.message,
        email: email.trim().toLowerCase(),
        whatsapp: whatsapp.trim(),
      });
    } catch {
      setError('Gagal terhubung ke server.');
    } finally {
      setBusy(false);
    }
  };

  const handleConfirmSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setConfirmSuccess(null);
    setBusy(true);
    try {
      const res = await fetch('/api/auth/reset-password-confirm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: confirmEmail,
          reset_code: resetCode,
          new_password: newPassword,
          confirm_password: confirmPassword,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(json.error || 'Gagal membuat password baru.');
        return;
      }
      setConfirmSuccess({
        message: json.message || 'Password baru berhasil disimpan.',
        roleSlug: json.role_slug,
      });
      setResetCode('');
      setNewPassword('');
      setConfirmPassword('');
    } catch {
      setError('Gagal terhubung ke server.');
    } finally {
      setBusy(false);
    }
  };

  const loginTargetPath =
    confirmSuccess?.roleSlug === 'guest'
      ? '/portal'
      : confirmSuccess?.roleSlug
        ? '/admin'
        : fromPortal === 'portal'
          ? '/portal'
          : '/admin';

  const superAdminWa =
    requestResult?.adminWhatsapp || data?.settings.whatsapp_number || '+62 821-4959-955';

  return (
    <div className="min-h-screen bg-[#F4F8FB] flex flex-col justify-center px-3.5 sm:px-6 py-6 sm:py-10">
      <div className="max-w-xl w-full mx-auto space-y-4 sm:space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => navigate(fromPortal === 'portal' ? '/portal' : '/admin')}
            className="inline-flex items-center gap-1.5 min-h-[40px] py-1.5 text-xs sm:text-sm font-semibold text-[#1687C9] hover:text-[#123B67] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t('forgot.back_login')}</span>
          </button>

          <div className="flex items-center gap-2 sm:gap-3">
            <LanguageSwitcher />
            <button
              type="button"
              onClick={() => navigate('/')}
              className="min-h-[40px] px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:text-[#123B67] cursor-pointer"
            >
              {t('forgot.back_home')}
            </button>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-8 shadow-xs space-y-5 animate-tp-scale-in">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#0B1526] text-sky-300 flex items-center justify-center shrink-0">
              <KeyRound className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0 space-y-1">
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1687C9]">
                <ShieldAlert className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{t('forgot.badge')}</span>
              </span>
              <h1 className="text-lg sm:text-2xl font-extrabold text-[#123B67] tracking-tight break-words">
                {t('forgot.title')}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{t('forgot.subtitle')}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100 text-xs">
            <button
              type="button"
              onClick={() => {
                setTab('request');
                setError('');
              }}
              className={`min-h-[42px] py-2.5 px-3 rounded-lg font-semibold cursor-pointer transition-colors text-center ${
                tab === 'request' ? 'bg-white text-[#123B67] shadow-xs' : 'text-slate-600 hover:text-[#123B67]'
              }`}
            >
              {t('forgot.tab_request')}
            </button>
            <button
              type="button"
              onClick={() => {
                setTab('confirm');
                setError('');
              }}
              className={`min-h-[42px] py-2.5 px-3 rounded-lg font-semibold cursor-pointer transition-colors text-center ${
                tab === 'confirm' ? 'bg-white text-[#123B67] shadow-xs' : 'text-slate-600 hover:text-[#123B67]'
              }`}
            >
              {t('forgot.tab_confirm')}
            </button>
          </div>

          {error && (
            <div role="alert" className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 font-medium">
              {error}
            </div>
          )}

          {tab === 'request' ? (
            requestResult ? (
              <div role="status" className="p-4 sm:p-5 rounded-xl bg-emerald-50 border border-emerald-200 space-y-4 text-xs">
                <div className="flex items-start gap-2.5 text-emerald-900">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1 min-w-0">
                    <h2 className="text-sm font-bold">{t('forgot.request_sent_title')}</h2>
                    <p className="leading-relaxed text-emerald-800">{requestResult.message}</p>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-white border border-emerald-200/80 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-slate-500">{t('forgot.request_code_label')}</span>
                    <span className="font-mono font-bold text-[#123B67]">{requestResult.requestCode}</span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-slate-500">{t('forgot.wa_target_label')}</span>
                    <span className="font-mono font-semibold text-emerald-800 break-all">{requestResult.whatsapp}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setTab('confirm');
                      setConfirmEmail(requestResult.email);
                    }}
                    className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#123B67] hover:bg-[#1687C9] text-white font-semibold cursor-pointer transition-colors"
                  >
                    {t('forgot.go_to_confirm')}
                  </button>
                  <a
                    href={buildWhatsAppLink(
                      superAdminWa,
                      `Halo Super Admin Travelerspapua, saya telah mengajukan permintaan lupa password (${requestResult.requestCode}) untuk email ${requestResult.email}. Mohon kirimkan kode izin buat password baru ke WhatsApp saya (${requestResult.whatsapp}). Terima kasih.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{t('forgot.chat_superadmin')}</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleRequestSubmit} className="space-y-3.5 text-xs sm:text-sm">
                <div>
                  <label htmlFor="fp-role" className="block text-xs font-semibold text-[#123B67] mb-1.5">
                    {t('forgot.account_type')}
                  </label>
                  <select
                    id="fp-role"
                    value={accountType}
                    onChange={(e) => setAccountType(e.target.value as AccountTypeHint)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#1687C9]"
                  >
                    <option value="admin">{t('forgot.role_admin')}</option>
                    <option value="agent">{t('forgot.role_agent')}</option>
                    <option value="guest">{t('forgot.role_guest')}</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="fp-name" className="block text-xs font-semibold text-[#123B67] mb-1.5">
                    {t('forgot.name_label')}
                  </label>
                  <input
                    id="fp-name"
                    type="text"
                    required
                    value={requesterName}
                    onChange={(e) => setRequesterName(e.target.value)}
                    placeholder="Nama Anda sesuai akun"
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1687C9]"
                  />
                </div>

                <div>
                  <label htmlFor="fp-email" className="block text-xs font-semibold text-[#123B67] mb-1.5">
                    {t('forgot.email_label')}
                  </label>
                  <input
                    id="fp-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@travelerspapua.com"
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1687C9]"
                  />
                </div>

                <div>
                  <label htmlFor="fp-whatsapp" className="block text-xs font-semibold text-[#123B67] mb-1.5">
                    {t('forgot.wa_label')}
                  </label>
                  <input
                    id="fp-whatsapp"
                    type="tel"
                    required
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="+6281234567890"
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1687C9] font-mono"
                  />
                  <p className="mt-1 text-[11px] text-slate-500 leading-relaxed">{t('forgot.wa_helper')}</p>
                </div>

                <div>
                  <label htmlFor="fp-note" className="block text-xs font-semibold text-[#123B67] mb-1.5">
                    {t('forgot.note_label')}
                  </label>
                  <textarea
                    id="fp-note"
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={t('forgot.note_placeholder')}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1687C9]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={busy}
                  className="w-full min-h-[46px] py-3 px-4 rounded-xl bg-[#123B67] hover:bg-[#1687C9] text-white text-sm font-semibold cursor-pointer transition-colors disabled:opacity-60 inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{busy ? t('forgot.sending_request') : t('forgot.submit_request')}</span>
                </button>
              </form>
            )
          ) : confirmSuccess ? (
            <div role="status" className="p-4 sm:p-5 rounded-xl bg-emerald-50 border border-emerald-200 space-y-4 text-xs sm:text-sm">
              <div className="flex items-start gap-2.5 text-emerald-900">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                <p className="font-medium leading-relaxed">{confirmSuccess.message}</p>
              </div>
              <button
                type="button"
                onClick={() => navigate(loginTargetPath)}
                className="w-full min-h-[46px] py-3 px-4 rounded-xl bg-[#123B67] hover:bg-[#1687C9] text-white text-sm font-semibold cursor-pointer transition-colors"
              >
                {t('forgot.login_now')}
              </button>
            </div>
          ) : (
            <form onSubmit={handleConfirmSubmit} className="space-y-3.5 text-xs sm:text-sm">
              <div>
                <label htmlFor="fpc-email" className="block text-xs font-semibold text-[#123B67] mb-1.5">
                  {t('forgot.email_label')}
                </label>
                <input
                  id="fpc-email"
                  type="email"
                  required
                  value={confirmEmail}
                  onChange={(e) => setConfirmEmail(e.target.value)}
                  placeholder="nama@travelerspapua.com"
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1687C9]"
                />
              </div>

              <div>
                <label htmlFor="fpc-code" className="block text-xs font-semibold text-[#123B67] mb-1.5">
                  {t('forgot.code_label')}
                </label>
                <input
                  id="fpc-code"
                  type="text"
                  required
                  value={resetCode}
                  onChange={(e) => setResetCode(e.target.value.toUpperCase())}
                  placeholder="Contoh: TP-482910"
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl font-mono uppercase tracking-wider focus:outline-none focus:ring-2 focus:ring-[#1687C9]"
                />
              </div>

              <div>
                <label htmlFor="fpc-newpw" className="block text-xs font-semibold text-[#123B67] mb-1.5">
                  {t('forgot.new_pw_label')}
                </label>
                <div className="relative">
                  <input
                    id="fpc-newpw"
                    type={showNewPw ? 'text' : 'password'}
                    required
                    minLength={8}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full min-h-[44px] pl-3.5 pr-11 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1687C9]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPw((v) => !v)}
                    aria-label={showNewPw ? 'Sembunyikan password' : 'Lihat password'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-[#123B67] cursor-pointer"
                  >
                    {showNewPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="fpc-confirmpw" className="block text-xs font-semibold text-[#123B67] mb-1.5">
                  {t('forgot.confirm_pw_label')}
                </label>
                <input
                  id="fpc-confirmpw"
                  type={showNewPw ? 'text' : 'password'}
                  required
                  minLength={8}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1687C9]"
                />
              </div>

              <button
                type="submit"
                disabled={busy}
                className="w-full min-h-[46px] py-3 px-4 rounded-xl bg-[#1687C9] hover:bg-[#123B67] text-white text-sm font-semibold cursor-pointer transition-colors disabled:opacity-60 inline-flex items-center justify-center gap-2"
              >
                <LockKeyhole className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{busy ? t('forgot.saving_pw') : t('forgot.submit_confirm')}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
