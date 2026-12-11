import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SafeImage } from '../components/SafeImage';
import { getIntlLocale, getLocalizedArticle, getLocalizedArticleCategory } from '../utils/localize';

export function ArticlesPage() {
  const { data, locale, t, navigate } = useApp();
  const articles = data?.articles || [];
  const categories = data?.article_categories || [];
  const intlLocale = getIntlLocale(locale);

  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState<number | 'all'>('all');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return articles.filter((a) => {
      if (selectedCat !== 'all' && a.category_id !== selectedCat) return false;
      if (q) {
        const loc = getLocalizedArticle(a, locale, categories);
        const hay = `${loc.title} ${loc.excerpt} ${loc.tags.join(' ')} ${a.title} ${a.excerpt}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [articles, categories, locale, search, selectedCat]);

  return (
    <div className="bg-white py-14 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#1687C9] uppercase">
            {t('news.title')}
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#123B67]">
            {t('news.subtitle')}
          </h1>
        </div>

        {/* Search & Categories */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl">
            <button
              type="button"
              onClick={() => setSelectedCat('all')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                selectedCat === 'all' ? 'bg-white text-[#123B67] shadow-xs' : 'text-slate-600 hover:text-[#123B67]'
              }`}
            >
              {t('news.all_categories')}
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCat(cat.id)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  selectedCat === cat.id ? 'bg-white text-[#123B67] shadow-xs' : 'text-slate-600 hover:text-[#123B67]'
                }`}
              >
                {getLocalizedArticleCategory(cat, locale)}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('news.search_placeholder')}
              aria-label={t('news.search_placeholder')}
              className="w-full pl-10 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1687C9]"
            />
          </div>
        </div>

        {/* Articles Grid */}
        {filtered.length === 0 ? (
          <div className="py-16 text-center border border-slate-200 rounded-2xl bg-slate-50">
            <p className="text-sm text-slate-600">{t('news.empty')}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((article) => {
              const loc = getLocalizedArticle(article, locale, categories);
              return (
                <article
                  key={article.id}
                  className="flex flex-col bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-[#1687C9]/60 transition-colors"
                >
                  <a
                    href={`/berita/${article.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/berita/${article.slug}`);
                    }}
                    className="block aspect-[4/3] bg-slate-100 overflow-hidden"
                  >
                    <SafeImage
                      src={article.featured_image}
                      alt={loc.title}
                      className="w-full h-full object-cover"
                    />
                  </a>
                  <div className="p-5 flex-1 flex flex-col space-y-3">
                    {/* Zero-pill metadata */}
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                      <span className="font-semibold text-[#1687C9]">{loc.category_name}</span>
                      <span aria-hidden="true">·</span>
                      <time dateTime={article.published_at}>
                        {new Date(article.published_at).toLocaleDateString(intlLocale, {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </time>
                    </div>

                    <h2 className="text-lg font-bold text-[#123B67] leading-snug">
                      <a
                        href={`/berita/${article.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate(`/berita/${article.slug}`);
                        }}
                        className="hover:text-[#1687C9] transition-colors"
                      >
                        {loc.title}
                      </a>
                    </h2>

                    <p className="text-sm text-slate-600 line-clamp-3 leading-relaxed flex-1">
                      {loc.excerpt}
                    </p>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-slate-500">{article.author_name}</span>
                      <button
                        type="button"
                        onClick={() => navigate(`/berita/${article.slug}`)}
                        className="inline-flex items-center gap-1 font-semibold text-[#1687C9] hover:text-[#123B67] cursor-pointer"
                      >
                        <span>{t('news.read_more')}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
