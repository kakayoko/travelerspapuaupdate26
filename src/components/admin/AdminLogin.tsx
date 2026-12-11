import React, { useState } from 'react';
import { ArrowLeft, Briefcase, Compass, KeyRound, Lock, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LanguageSwitcher } from '../common/LanguageSwitcher';

type AdminAuthMode = 'login' | 'register_agent';

export function AdminLogin() {
  const { setAuthSession, navigate, t, locale } = useApp();
  const [mode, setMode] = useState<AdminAuthMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const [agentReg, setAgentReg] = useState({
    agency_name: '',
    pic_name: '',
    email: '',
    phone: '',
    password: '',
    confirm_password: '',
    address: '',
    city: '',
    province: '',
    bank_name: '',
    bank_account_number: '',
    bank_account_holder: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || t('admin_login.login_fail'));
        return;
      }
      if (json.user?.role_slug === 'guest') {
        setError(t('admin_login.guest_error'));
        return;
      }
      setAuthSession(json.user, json.token);
    } catch {
      setError(t('portal.server_error'));
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterAgent = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/register-agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(agentReg),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || t('admin_login.register_fail'));
        return;
      }
      setSuccess(
        locale === 'id' ? json.message || t('admin_login.register_success') : t('admin_login.register_success')
      );
      setEmail(agentReg.email);
      setMode('login');
    } catch {
      setError(t('portal.server_error'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F4F8FB] px-3.5 sm:px-4 py-6 sm:py-12">
      <div
        className={`w-full ${
          mode === 'register_agent' ? 'max-w-2xl' : 'max-w-lg'
        } bg-white border border-slate-200 rounded-2xl p-5 sm:p-8 space-y-5 sm:space-y-6 shadow-xs animate-tp-scale-in transition-all`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="w-11 h-11 rounded-xl bg-[#0B1526] text-sky-300 flex items-center justify-center shrink-0">
            <Lock className="w-5 h-5" aria-hidden="true" />
          </div>
          <LanguageSwitcher />
        </div>

        <div className="space-y-2">
          <h1 className="text-xl sm:text-2xl font-extrabold text-[#123B67] tracking-tight">
            {t('admin_login.title')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{t('admin_login.subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[11px]">
          <div className="p-2.5 rounded-xl bg-[#0B1526] text-white space-y-1">
            <div className="flex items-center gap-1.5 font-semibold text-sky-300">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{t('admin_login.role_super')}</span>
            </div>
            <p className="text-slate-300 leading-snug">{t('admin_login.role_super_desc')}</p>
          </div>
          <div className="p-2.5 rounded-xl bg-[#EFF7FC] border border-sky-200/80 text-[#123B67] space-y-1">
            <div className="flex items-center gap-1.5 font-semibold text-[#1687C9]">
              <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{t('admin_login.role_admin')}</span>
            </div>
            <p className="text-slate-600 leading-snug">{t('admin_login.role_admin_desc')}</p>
          </div>
          <div className="p-2.5 rounded-xl bg-teal-50/80 border border-teal-200/80 text-[#0E3A5D] space-y-1">
            <div className="flex items-center gap-1.5 font-semibold text-[#0F766E]">
              <Briefcase className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{t('admin_login.role_agent')}</span>
            </div>
            <p className="text-slate-600 leading-snug">{t('admin_login.role_agent_desc')}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100 text-xs">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError('');
            }}
            className={`py-2.5 px-3 rounded-lg font-semibold cursor-pointer transition-colors ${
              mode === 'login' ? 'bg-white text-[#123B67] shadow-xs' : 'text-slate-600 hover:text-[#123B67]'
            }`}
          >
            {t('admin_login.tab_login')}
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register_agent');
              setError('');
            }}
            className={`py-2.5 px-3 rounded-lg font-semibold cursor-pointer transition-colors ${
              mode === 'register_agent' ? 'bg-white text-[#123B67] shadow-xs' : 'text-slate-600 hover:text-[#123B67]'
            }`}
          >
            {t('admin_login.tab_register_agent')}
          </button>
        </div>

        {error && (
          <div role="alert" className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800 animate-tp-fade-up">
            {error}
          </div>
        )}
        {success && (
          <div role="status" className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 animate-tp-fade-up">
            {success}
          </div>
        )}

        {mode === 'login' ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="admin-email" className="block text-xs font-semibold text-[#123B67] mb-1">
                {t('admin_login.email_label')}
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@travelerspapua.com"
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1687C9]"
              />
            </div>

            <div>
              <label htmlFor="admin-password" className="block text-xs font-semibold text-[#123B67] mb-1">
                {t('admin_login.password_label')}
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1687C9]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] text-slate-500">{t('forgot.login_hint')}</span>
              <button
                type="button"
                onClick={() => navigate('/lupa-password?from=admin')}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-sky-50 hover:bg-sky-100 border border-sky-200/80 text-[11px] font-semibold text-[#1687C9] hover:text-[#123B67] cursor-pointer transition-colors"
              >
                <KeyRound className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>{t('forgot.login_btn')}</span>
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full min-h-[46px] py-3 px-4 text-sm font-semibold text-white bg-[#123B67] hover:bg-[#1687C9] rounded-xl transition-colors disabled:opacity-60 cursor-pointer"
            >
              {loading ? t('admin_login.checking') : t('admin_login.submit_login')}
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegisterAgent} className="space-y-3 text-xs">
            <p className="p-3 rounded-lg bg-sky-50 border border-sky-200 text-[#123B67]">
              {t('admin_login.agent_notice')}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('admin_login.agency_name')}</label>
                <input
                  type="text"
                  required
                  value={agentReg.agency_name}
                  onChange={(e) => setAgentReg({ ...agentReg, agency_name: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('admin_login.pic_name')}</label>
                <input
                  type="text"
                  required
                  value={agentReg.pic_name}
                  onChange={(e) => setAgentReg({ ...agentReg, pic_name: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('admin_login.official_email')}</label>
                <input
                  type="email"
                  required
                  value={agentReg.email}
                  onChange={(e) => setAgentReg({ ...agentReg, email: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('admin_login.phone_wa')}</label>
                <input
                  type="text"
                  required
                  value={agentReg.phone}
                  onChange={(e) => setAgentReg({ ...agentReg, phone: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-semibold text-[#123B67] mb-1">{t('admin_login.address')}</label>
                <input
                  type="text"
                  required
                  value={agentReg.address}
                  onChange={(e) => setAgentReg({ ...agentReg, address: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('admin_login.city')}</label>
                <input
                  type="text"
                  required
                  value={agentReg.city}
                  onChange={(e) => setAgentReg({ ...agentReg, city: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('admin_login.province')}</label>
                <input
                  type="text"
                  required
                  value={agentReg.province}
                  onChange={(e) => setAgentReg({ ...agentReg, province: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('admin_login.bank_name')}</label>
                <input
                  type="text"
                  required
                  placeholder="BCA / Mandiri / BRI"
                  value={agentReg.bank_name}
                  onChange={(e) => setAgentReg({ ...agentReg, bank_name: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('admin_login.bank_account')}</label>
                <input
                  type="text"
                  required
                  value={agentReg.bank_account_number}
                  onChange={(e) => setAgentReg({ ...agentReg, bank_account_number: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-semibold text-[#123B67] mb-1">{t('admin_login.bank_holder')}</label>
                <input
                  type="text"
                  required
                  value={agentReg.bank_account_holder}
                  onChange={(e) => setAgentReg({ ...agentReg, bank_account_holder: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('admin_login.reg_password')}</label>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={agentReg.password}
                  onChange={(e) => setAgentReg({ ...agentReg, password: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">{t('admin_login.reg_confirm')}</label>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={agentReg.confirm_password}
                  onChange={(e) => setAgentReg({ ...agentReg, confirm_password: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-[#0E3A5D] hover:bg-[#1687C9] text-white font-semibold cursor-pointer inline-flex items-center justify-center gap-1.5"
            >
              <Briefcase className="w-4 h-4" />
              <span>{loading ? t('admin_login.submitting_agent') : t('admin_login.submit_agent')}</span>
            </button>
          </form>
        )}

        <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1687C9] hover:text-[#123B67] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t('admin_login.back_home')}</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('/portal')}
            className="text-xs font-semibold text-[#123B67] hover:text-[#1687C9] cursor-pointer"
          >
            {t('admin_login.guest_link')}
          </button>
        </div>
      </div>
    </div>
  );
}
