import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatCurrencyAmount, formatEbookPriceForLocale, convertIdrAmount } from '../utils/currency';
import { getLocalizedEbook } from '../utils/localize';
import { SafeImage } from './SafeImage';
import { ShareMenu } from './ShareMenu';
import {
  calculateEbookOrderTotal,
  validateEbookOrderInput,
} from '../utils/validation';
import type { Ebook, EbookOrder } from '../types';

export function EbookSlider() {
  const { data, locale, t } = useApp();
  const ebooks = data?.ebooks || [];
  const [activeIndex, setActiveIndex] = useState(0);
  const [orderModalEbook, setOrderModalEbook] = useState<Ebook | null>(null);

  const [quantity, setQuantity] = useState(1);
  const [buyerName, setBuyerName] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [buyerWhatsapp, setBuyerWhatsapp] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [createdOrder, setCreatedOrder] = useState<EbookOrder | null>(null);

  if (ebooks.length === 0) return null;
  const safeIdx = activeIndex % ebooks.length;
  const current = ebooks[safeIdx];
  const loc = getLocalizedEbook(current, locale);
  const title = loc.title;
  const subtitle = loc.subtitle;
  const description = loc.description;

  const priceIdr = current.price_idr ?? 150000;
  const priceUsd = current.price_usd ?? 10;
  const displayPrice = formatEbookPriceForLocale(priceIdr, priceUsd, locale);

  const handlePrev = () => setActiveIndex((i) => (i - 1 + ebooks.length) % ebooks.length);
  const handleNext = () => setActiveIndex((i) => (i + 1) % ebooks.length);

  const openOrderModal = (ebook: Ebook) => {
    setOrderModalEbook(ebook);
    setQuantity(1);
    setErrors({});
    setSubmitError('');
    setCreatedOrder(null);
  };

  const closeOrderModal = () => {
    setOrderModalEbook(null);
    setCreatedOrder(null);
    setErrors({});
    setSubmitError('');
  };

  const modalLoc = orderModalEbook ? getLocalizedEbook(orderModalEbook, locale) : null;
  const modalTitle = modalLoc?.title || '';
  const modalDesc = modalLoc?.description || '';
  const modalPriceIdr = orderModalEbook?.price_idr ?? 150000;
  const modalPriceUsd = orderModalEbook?.price_usd ?? 10;
  const orderCurrency = locale === 'id' ? ('IDR' as const) : ('USD' as const);
  const modalCalc = calculateEbookOrderTotal(orderCurrency, modalPriceIdr, modalPriceUsd, quantity);
  const displayUnitPrice = formatEbookPriceForLocale(modalPriceIdr, modalPriceUsd, locale);
  const displayTotalPrice =
    locale === 'id'
      ? modalCalc.formattedTotal
      : locale === 'en'
        ? modalCalc.formattedTotal
        : formatCurrencyAmount(convertIdrAmount(modalPriceIdr, locale) * quantity, locale);

  const handleCreateOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderModalEbook) return;
    setSubmitError('');

    const payload = {
      ebook_id: orderModalEbook.id,
      currency: orderCurrency,
      quantity: Number(quantity),
      buyer_name: buyerName,
      buyer_email: buyerEmail,
      buyer_whatsapp: buyerWhatsapp,
      notes,
    };

    const validation = validateEbookOrderInput(payload);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const res = await fetch('/api/public/ebook-orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        if (json.errors) setErrors(json.errors);
        setSubmitError(json.error || 'Gagal membuat order e-book.');
        return;
      }
      setCreatedOrder(json.order as EbookOrder);
      setBuyerName('');
      setBuyerEmail('');
      setBuyerWhatsapp('');
      setNotes('');
    } catch {
      setSubmitError('Terjadi kendala jaringan. Silakan coba kembali.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section aria-label={t('ebook.title')} className="bg-[#F4F8FB] border-y border-slate-200/80 py-10 lg:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
          <div>
            <p className="text-[11px] font-semibold tracking-wider text-[#1687C9] uppercase mb-1">
              {t('ebook.title')}
            </p>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#123B67]">
              {subtitle || t('ebook.subtitle')}
            </h2>
          </div>

          {ebooks.length > 1 && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Slide ebook sebelumnya"
                className="p-2 rounded-lg border border-slate-200 bg-white text-[#123B67] hover:bg-slate-50 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono text-slate-500 px-2 tabular-nums">
                {safeIdx + 1} / {ebooks.length}
              </span>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Slide ebook berikutnya"
                className="p-2 rounded-lg border border-slate-200 bg-white text-[#123B67] hover:bg-slate-50 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <div className="w-24 sm:w-28 aspect-[3/4] rounded-lg overflow-hidden border border-slate-200 bg-slate-100 shrink-0">
            <SafeImage
              src={current.cover_image}
              alt={title}
              fallbackTitle={title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex-1 min-w-0 space-y-2.5 w-full">
            <h3 className="text-base sm:text-lg font-bold text-[#123B67] tracking-tight leading-snug">
              {title}
            </h3>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
              {description}
            </p>

            <div className="pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-baseline gap-2">
                <span className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">
                  {t('ebook.price_label')}
                </span>
                <span
                  data-testid="ebook-active-price"
                  className="text-lg font-extrabold text-[#123B67] tabular-nums"
                >
                  {displayPrice}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => openOrderModal(current)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#1687C9] hover:bg-[#123B67] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t('ebook.detail')}</span>
                </button>

                <ShareMenu title={title} text={description} path="/jelajah#ebook" compact />
              </div>
            </div>
          </div>
        </div>
      </div>

      {orderModalEbook && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ebook-order-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#123B67]/50 backdrop-blur-xs p-2.5 sm:p-4 overflow-y-auto"
        >
          <div className="w-full max-w-xl max-h-[calc(100dvh-1.25rem)] sm:max-h-[90dvh] flex flex-col bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden my-auto">
            <div className="flex items-start justify-between gap-3 sm:gap-4 px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-200 bg-[#F8FAFC] shrink-0">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#1687C9]">{t('ebook.title')}</p>
                <h4 id="ebook-order-modal-title" className="text-base sm:text-lg font-bold text-[#123B67]">
                  {createdOrder ? t('ebook.order_success') : t('ebook.order_title')}
                </h4>
              </div>
              <button
                type="button"
                onClick={closeOrderModal}
                aria-label={t('ebook.close')}
                className="p-1.5 text-slate-400 hover:text-[#123B67] rounded-lg cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {createdOrder ? (
              <div className="p-4 sm:p-6 space-y-5 flex-1 overflow-y-auto">
                <div className="flex items-start gap-3 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    <p className="text-sm font-semibold">{t('ebook.order_success')}</p>
                    <p className="text-xs text-emerald-800 leading-relaxed">
                      {t('ebook.order_success_desc')}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm">
                  <div>
                    <span className="block text-xs text-slate-500">{t('ebook.order_code')}</span>
                    <span className="font-mono font-bold text-base text-[#123B67] tabular-nums">
                      {createdOrder.order_code}
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-slate-500">{t('ebook.order_total')}</span>
                    <span className="font-bold text-base text-[#1687C9] tabular-nums">
                      {createdOrder.currency === 'IDR'
                        ? formatCurrencyAmount(createdOrder.total_amount, 'id')
                        : locale === 'en'
                          ? formatCurrencyAmount(createdOrder.total_amount, 'en')
                          : formatCurrencyAmount(
                              convertIdrAmount(modalPriceIdr, locale) * createdOrder.quantity,
                              locale
                            )}
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-slate-500">E-book</span>
                    <span className="font-medium text-xs text-[#123B67]">{createdOrder.ebook_title}</span>
                  </div>
                  <div>
                    <span className="block text-xs text-slate-500">{t('ebook.order_buyer_delivery')}</span>
                    <span className="text-xs text-slate-700">
                      {createdOrder.buyer_name} · {createdOrder.buyer_email}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-end pt-2">
                  <button
                    type="button"
                    onClick={closeOrderModal}
                    className="px-4 py-2.5 text-sm font-medium text-slate-700 border border-slate-200 hover:bg-slate-50 rounded-lg cursor-pointer"
                  >
                    {t('ebook.close')}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleCreateOrder} className="p-4 sm:p-6 space-y-4 flex-1 overflow-y-auto" noValidate>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <h5 className="text-sm font-bold text-[#123B67]">{modalTitle}</h5>
                  <p className="text-xs text-slate-600 leading-relaxed">{modalDesc}</p>
                </div>

                {submitError && (
                  <div role="alert" className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800">
                    {submitError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <span className="block text-xs font-semibold text-[#123B67] mb-1.5">
                      {t('ebook.price_label')}
                    </span>
                    <div className="px-3 py-2 text-sm font-bold text-[#123B67] bg-slate-50 border border-slate-200 rounded-lg tabular-nums">
                      {displayUnitPrice}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="ebook-order-qty" className="block text-xs font-semibold text-[#123B67] mb-1.5">
                      {t('ebook.order_qty')} *
                    </label>
                    <input
                      id="ebook-order-qty"
                      type="number"
                      min={1}
                      max={20}
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1687C9] tabular-nums"
                    />
                    {errors.quantity && <p className="text-xs text-rose-600 mt-1">{errors.quantity}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="ebook-buyer-name" className="block text-xs font-semibold text-[#123B67] mb-1">
                      {t('booking.full_name')} *
                    </label>
                    <input
                      id="ebook-buyer-name"
                      type="text"
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      placeholder="Nadia Kusuma"
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1687C9]"
                    />
                    {errors.buyer_name && <p className="text-xs text-rose-600 mt-1">{errors.buyer_name}</p>}
                  </div>
                  <div>
                    <label htmlFor="ebook-buyer-email" className="block text-xs font-semibold text-[#123B67] mb-1">
                      {t('ebook.order_email_label')} *
                    </label>
                    <input
                      id="ebook-buyer-email"
                      type="email"
                      value={buyerEmail}
                      onChange={(e) => setBuyerEmail(e.target.value)}
                      placeholder="name@email.com"
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1687C9]"
                    />
                    {errors.buyer_email && <p className="text-xs text-rose-600 mt-1">{errors.buyer_email}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="ebook-buyer-wa" className="block text-xs font-semibold text-[#123B67] mb-1">
                    {t('booking.whatsapp')} *
                  </label>
                  <input
                    id="ebook-buyer-wa"
                    type="tel"
                    value={buyerWhatsapp}
                    onChange={(e) => setBuyerWhatsapp(e.target.value)}
                    placeholder="+62 812-xxxx-xxxx"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1687C9]"
                  />
                  {errors.buyer_whatsapp && <p className="text-xs text-rose-600 mt-1">{errors.buyer_whatsapp}</p>}
                </div>

                <div>
                  <label htmlFor="ebook-buyer-notes" className="block text-xs font-semibold text-[#123B67] mb-1">
                    {t('ebook.order_notes')}
                  </label>
                  <input
                    id="ebook-buyer-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t('ebook.order_notes_placeholder')}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1687C9]"
                  />
                </div>

                <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#F4F8FB] border border-slate-200">
                  <span className="text-xs font-semibold text-slate-600">{t('ebook.order_total')}</span>
                  <div className="text-right">
                    <span className="text-lg font-extrabold text-[#123B67] tabular-nums">
                      {displayTotalPrice}
                    </span>
                    <p className="text-[11px] text-slate-500 tabular-nums">
                      {quantity}x · {displayUnitPrice}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={closeOrderModal}
                    className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-[#123B67] rounded-lg cursor-pointer"
                  >
                    {t('booking.cancel')}
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1687C9] hover:bg-[#123B67] rounded-lg transition-colors disabled:opacity-60 cursor-pointer"
                  >
                    {submitting ? t('ebook.processing') : t('ebook.order_submit')}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
