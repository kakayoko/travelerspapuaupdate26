import { useEffect } from 'react';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SafeImage } from '../components/SafeImage';
import { ShareMenu } from '../components/ShareMenu';
import { LinkifiedText, SIPARI_URL } from '../components/common/LinkifiedText';
import { getIntlLocale, getLocalizedArticle } from '../utils/localize';

export function ArticleDetailPage({ slug }: { slug: string }) {
  const { data, locale, t, navigate } = useApp();
  const articles = data?.articles || [];
  const categories = data?.article_categories || [];
  const article = articles.find((a) => a.slug === slug);
  const loc = article ? getLocalizedArticle(article, locale, categories) : null;
  const intlLocale = getIntlLocale(locale);

  useEffect(() => {
    if (article && loc) {
      document.title = locale === 'id' && article.seo_title ? article.seo_title : `${loc.title} | Travelerspapua`;
    }
    return () => {
      document.title = data?.settings.seo_default_title || 'Travelerspapua';
    };
  }, [article, loc, locale, data?.settings.seo_default_title]);

  if (!article || !loc) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold text-[#123B67]">{t('news.not_found')}</h1>
        <button
          type="button"
          onClick={() => navigate('/berita')}
          className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1687C9] rounded-lg cursor-pointer"
        >
          {t('news.back')}
        </button>
      </div>
    );
  }

  const related = articles.filter((a) => a.id !== article.id).slice(0, 2);

  // Strip potentially unsafe script tags cleanly while keeping editorial paragraphs/headings
  const safeContentParagraphs = loc.content
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    .split(/<\/p>|<\/h3>/i)
    .map((chunk) => chunk.replace(/<[^>]+>/g, '').trim())
    .filter(Boolean);

  return (
    <article className="bg-white py-12 lg:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-6">
        <button
          type="button"
          onClick={() => navigate('/berita')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1687C9] hover:text-[#123B67] cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t('news.back')}</span>
        </button>

        <header className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-[#1687C9]">{loc.category_name}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={article.published_at}>
              {new Date(article.published_at).toLocaleDateString(intlLocale, {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </time>
            <span aria-hidden="true">·</span>
            <span>{article.author_name}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#123B67] text-balance leading-tight">
            {loc.title}
          </h1>

          <p className="text-base text-slate-600 leading-relaxed">
            <LinkifiedText text={loc.excerpt} />
          </p>
        </header>

        <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
          <SafeImage
            src={article.featured_image}
            alt={loc.title}
            priority
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-4 text-base text-slate-700 leading-relaxed pt-2">
          {safeContentParagraphs.map((para, idx) => (
            <p key={idx}>
              <LinkifiedText text={para} />
            </p>
          ))}
        </div>

        {(loc.content.toLowerCase().includes('sipari-rajaampat.id') ||
          loc.excerpt.toLowerCase().includes('sipari-rajaampat.id')) && (
          <div>
            <a
              href={SIPARI_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-xs sm:text-sm font-bold text-[#123B67] transition-colors"
            >
              <span>sipari-rajaampat.id</span>
              <ExternalLink className="w-4 h-4 text-[#1687C9]" aria-hidden="true" />
            </a>
          </div>
        )}

        <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs text-slate-500">
            {loc.tags.length > 0 && (
              <span>{t('news.topics')}: {loc.tags.join(' · ')}</span>
            )}
          </div>
          <ShareMenu title={loc.title} text={loc.excerpt} path={`/berita/${article.slug}`} />
        </div>

        {related.length > 0 && (
          <section className="pt-10 border-t border-slate-200 space-y-4">
            <h2 className="text-lg font-bold text-[#123B67]">{t('news.related')}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {related.map((rel) => {
                const relLoc = getLocalizedArticle(rel, locale, categories);
                return (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => navigate(`/berita/${rel.slug}`)}
                    className="text-left p-4 rounded-xl border border-slate-200 hover:border-[#1687C9] transition-colors cursor-pointer space-y-1.5"
                  >
                    <p className="text-xs text-[#1687C9] font-semibold">{relLoc.category_name}</p>
                    <p className="text-sm font-bold text-[#123B67]">{relLoc.title}</p>
                  </button>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
