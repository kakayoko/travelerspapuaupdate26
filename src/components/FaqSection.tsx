import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface FaqItemConfig {
  id: string;
  code: string;
  categoryKey: string;
  qKey: string;
  aKey: string;
  hasContactLink?: boolean;
}

const FAQ_ITEMS: FaqItemConfig[] = [
  { id: 'q1', code: 'Q1.', categoryKey: 'faq.cat1_title', qKey: 'faq.q1', aKey: 'faq.a1' },
  { id: 'q2', code: 'Q2.', categoryKey: 'faq.cat1_title', qKey: 'faq.q2', aKey: 'faq.a2' },
  { id: 'q8', code: 'Q3.', categoryKey: 'faq.cat1_title', qKey: 'faq.q8', aKey: 'faq.a8' },
  { id: 'q9', code: 'Q4.', categoryKey: 'faq.cat3_title', qKey: 'faq.q9', aKey: 'faq.a9' },
  { id: 'q10', code: 'Q5.', categoryKey: 'faq.cat3_title', qKey: 'faq.q10', aKey: 'faq.a10' },
  { id: 'q11', code: 'Q6.', categoryKey: 'faq.cat3_title', qKey: 'faq.q11', aKey: 'faq.a11' },
  {
    id: 'q12',
    code: 'Q7.',
    categoryKey: 'faq.cat3_title',
    qKey: 'faq.q12',
    aKey: 'faq.a12',
    hasContactLink: true,
  },
];

const ALL_FAQ_IDS = FAQ_ITEMS.map((item) => item.id);

export function FaqSection() {
  const { t, navigate } = useApp();
  const [openIds, setOpenIds] = useState<string[]>(['q1']);

  const allExpanded = openIds.length === ALL_FAQ_IDS.length;

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleAll = () => {
    setOpenIds(allExpanded ? [] : ALL_FAQ_IDS);
  };

  return (
    <section id="faq" className="py-10 sm:py-12 lg:py-14 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
          <div className="space-y-1">
            <p className="text-[11px] font-semibold tracking-wider text-[#1687C9] uppercase">
              {t('faq.eyebrow')}
            </p>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#123B67]">
              {t('faq.title')}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleToggleAll}
            className="self-start sm:self-auto px-3 py-1.5 text-xs font-semibold text-[#123B67] bg-[#F4F8FB] hover:bg-sky-50 border border-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {allExpanded ? t('faq.collapse_all') : t('faq.expand_all')}
          </button>
        </div>

        {/* Single unified minimalist FAQ container */}
        <div className="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-200/75">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openIds.includes(item.id);
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleItem(item.id)}
                  className="w-full flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 text-left hover:bg-[#F8FAFC] transition-colors cursor-pointer"
                >
                  <div className="flex items-start sm:items-center gap-2.5 sm:gap-3 min-w-0">
                    <span className="font-mono text-xs font-bold text-[#1687C9] shrink-0 w-7 pt-0.5 sm:pt-0 tabular-nums">
                      {item.code}
                    </span>
                    <span className="text-sm font-semibold text-[#123B67] leading-snug">
                      {t(item.qKey)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <span className="hidden md:inline text-[11px] font-medium text-slate-400">
                      {t(item.categoryKey)}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#1687C9]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-5 pb-4 pt-0.5 pl-[2.85rem] sm:pl-[3.25rem] space-y-2">
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {t(item.aKey)}
                    </p>
                    {item.hasContactLink && (
                      <button
                        type="button"
                        onClick={() => navigate('/kontak')}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1687C9] hover:text-[#123B67] cursor-pointer transition-colors"
                      >
                        <span>{t('faq.contact_cta')}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
