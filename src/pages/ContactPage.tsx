import React, { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { validateContactInput } from '../utils/validation';
import { getLocalizedSettings } from '../utils/localize';

export function ContactPage() {
  const { data, locale, t } = useApp();
  const settings = getLocalizedSettings(data?.settings, locale);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [serverError, setServerError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');
    setSent(false);
    const payload = { name, email, whatsapp, subject, message };
    const validation = validateContactInput(payload);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setSubmitting(true);
    try {
      const res = await fetch('/api/public/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        if (json.errors) setErrors(json.errors);
        setServerError(json.error || 'Gagal mengirim pesan.');
        return;
      }
      setSent(true);
      setName('');
      setEmail('');
      setWhatsapp('');
      setSubject('');
      setMessage('');
    } catch {
      setServerError('Kendala koneksi. Silakan coba kembali.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white py-14 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold tracking-wider text-[#1687C9] uppercase">
            {t('contact.title')}
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#123B67]">
            Travelerspapua
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">{t('contact.subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Channels & Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl border border-slate-200 bg-[#F8FAFC] space-y-5">
              <div className="flex items-start gap-3">
                <MessageCircle className="w-5 h-5 text-[#1687C9] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-500">WhatsApp</p>
                  <p className="text-base font-bold font-mono text-[#123B67] tabular-nums">
                    {settings?.whatsapp_number || '+62 821-4959-955'}
                  </p>
                  <a
                    href={settings?.whatsapp_link || 'https://wa.me/628214959955'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-2 px-4 py-2 text-xs font-semibold text-white bg-[#1687C9] hover:bg-[#123B67] rounded-lg transition-colors"
                  >
                    {t('contact.wa_cta')}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-4 border-t border-slate-200">
                <Mail className="w-5 h-5 text-[#1687C9] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-500">Email</p>
                  <p className="text-sm font-semibold text-[#123B67]">
                    {settings?.email || 'travelerspapua@gmail.com'}
                  </p>
                  <a
                    href={`mailto:${settings?.email || 'travelerspapua@gmail.com'}`}
                    className="inline-block mt-1.5 text-xs font-semibold text-[#1687C9] hover:text-[#123B67]"
                  >
                    {t('contact.send_email')}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-4 border-t border-slate-200">
                <Clock className="w-5 h-5 text-[#1687C9] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-500">{t('contact.hours')}</p>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {settings?.operating_hours || 'Senin – Sabtu, 08:00 – 18:00 WIT'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-4 border-t border-slate-200">
                <MapPin className="w-5 h-5 text-[#1687C9] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-500">{t('contact.location_label')}</p>
                  <p className="text-sm text-slate-700">{settings?.address}</p>
                </div>
              </div>
            </div>

            {settings?.google_maps_embed_url && (
              <div className="rounded-2xl overflow-hidden border border-slate-200 aspect-[4/3] bg-slate-100">
                <iframe
                  title="Lokasi Travelerspapua Sorong & Raja Ampat"
                  src={settings.google_maps_embed_url}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            )}
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-8 rounded-2xl border border-slate-200 bg-white space-y-5"
            >
              <h2 className="text-xl font-bold text-[#123B67]">{t('contact.form_title')}</h2>

              {sent && (
                <div role="status" className="flex items-start gap-3 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{t('contact.success')}</span>
                </div>
              )}

              {serverError && (
                <div role="alert" className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800">
                  {serverError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-[#123B67] mb-1">
                    {t('contact.name')} *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1687C9]"
                  />
                  {errors.name && <p className="text-xs text-rose-600 mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-[#123B67] mb-1">
                    {t('contact.email')} *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1687C9]"
                  />
                  {errors.email && <p className="text-xs text-rose-600 mt-1">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-wa" className="block text-xs font-semibold text-[#123B67] mb-1">
                    {t('contact.whatsapp')} *
                  </label>
                  <input
                    id="contact-wa"
                    type="tel"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="+62 812-xxxx-xxxx"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1687C9]"
                  />
                  {errors.whatsapp && <p className="text-xs text-rose-600 mt-1">{errors.whatsapp}</p>}
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-semibold text-[#123B67] mb-1">
                    {t('contact.subject')} *
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1687C9]"
                  />
                  {errors.subject && <p className="text-xs text-rose-600 mt-1">{errors.subject}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-[#123B67] mb-1">
                  {t('contact.message')} *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1687C9]"
                />
                {errors.message && <p className="text-xs text-rose-600 mt-1">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-3 text-sm font-semibold text-white bg-[#1687C9] hover:bg-[#123B67] rounded-lg transition-colors disabled:opacity-60 cursor-pointer"
              >
                {submitting ? t('contact.submitting') : t('contact.submit')}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
