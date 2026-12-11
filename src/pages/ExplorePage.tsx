import { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatCurrencyForLocale } from '../utils/currency';
import { getLocalizedCategory, getLocalizedService } from '../utils/localize';
import { EbookSlider } from '../components/EbookSlider';
import { ServiceCard } from '../components/ServiceCard';

const PAGE_SIZE = 6;

export function ExplorePage() {
  const { data, locale, t, currentPath } = useApp();
  const categories = data?.categories || [];
  const services = data?.services || [];

  const initialCat = useMemo(() => {
    const query = currentPath.split('?')[1] || '';
    const params = new URLSearchParams(query);
    return params.get('category') || 'all';
  }, [currentPath]);

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState<'default' | 'price_asc' | 'price_desc'>('default');
  const [page, setPage] = useState(1);

  useEffect(() => {
    setSelectedCategory(initialCat);
    setPage(1);
  }, [initialCat]);

  const locations = useMemo(() => {
    const map = new Map<string, string>();
    services.forEach((s) => {
      if (!map.has(s.location)) {
        map.set(s.location, getLocalizedService(s, locale, categories).location);
      }
    });
    return Array.from(map.entries()).map(([raw, label]) => ({ raw, label }));
  }, [services, locale, categories]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = services.filter((s) => {
      if (selectedCategory !== 'all' && s.category_slug !== selectedCategory) return false;
      if (selectedLocation !== 'all' && s.location !== selectedLocation) return false;
      if (priceRange === 'under_500k' && (s.price_idr === null || s.price_idr >= 500000)) return false;
      if (priceRange === '500k_2m' && (s.price_idr === null || s.price_idr < 500000 || s.price_idr > 2000000)) return false;
      if (priceRange === 'above_2m' && (s.price_idr === null || s.price_idr <= 2000000)) return false;

      if (q) {
        const loc = getLocalizedService(s, locale, categories);
        const hay = `${s.name} ${loc.name} ${loc.short_description} ${loc.location} ${loc.category_name}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price_asc') {
      return [...list].sort((a, b) => (a.price_idr ?? Number.MAX_SAFE_INTEGER) - (b.price_idr ?? Number.MAX_SAFE_INTEGER));
    }
    if (sortBy === 'price_desc') {
      return [...list].sort((a, b) => (b.price_idr ?? 0) - (a.price_idr ?? 0));
    }
    return list;
  }, [services, search, selectedCategory, selectedLocation, priceRange, sortBy, locale, categories]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div>
      {/* A. SLIDER EBOOK BEFORE SERVICE CATALOG */}
      <div id="ebook">
        <EbookSlider />
      </div>

      {/* B. KATALOG SERVICE */}
      <section className="py-14 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-2 mb-8">
            <h1 className="text-3xl font-extrabold tracking-tight text-[#123B67]">
              {t('services.title')}
            </h1>
            <p className="text-base text-slate-600 max-w-2xl">{t('services.subtitle')}</p>
          </div>

          {/* Search & Filter Controls */}
          <div className="space-y-4 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              <div className="md:col-span-5 relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  placeholder={t('services.search_placeholder')}
                  aria-label={t('services.search_placeholder')}
                  className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1687C9]"
                />
              </div>

              <div className="md:col-span-3">
                <select
                  value={selectedLocation}
                  onChange={(e) => {
                    setSelectedLocation(e.target.value);
                    setPage(1);
                  }}
                  aria-label={t('services.filter_location')}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg bg-white text-[#123B67] focus:outline-none focus:ring-2 focus:ring-[#1687C9]"
                >
                  <option value="all">{t('services.filter_location')}</option>
                  {locations.map((loc) => (
                    <option key={loc.raw} value={loc.raw}>
                      {loc.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <select
                  value={priceRange}
                  onChange={(e) => {
                    setPriceRange(e.target.value);
                    setPage(1);
                  }}
                  aria-label={t('services.filter_price')}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg bg-white text-[#123B67] focus:outline-none focus:ring-2 focus:ring-[#1687C9]"
                >
                  <option value="all">{t('services.filter_price')}</option>
                  <option value="under_500k">&lt; {formatCurrencyForLocale(500000, locale)}</option>
                  <option value="500k_2m">
                    {formatCurrencyForLocale(500000, locale)} – {formatCurrencyForLocale(2000000, locale)}
                  </option>
                  <option value="above_2m">&gt; {formatCurrencyForLocale(2000000, locale)}</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'default' | 'price_asc' | 'price_desc')}
                  aria-label={t('services.sort_label')}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg bg-white text-[#123B67] focus:outline-none focus:ring-2 focus:ring-[#1687C9]"
                >
                  <option value="default">{t('services.sort_default')}</option>
                  <option value="price_asc">{t('services.sort_price_asc')}</option>
                  <option value="price_desc">{t('services.sort_price_desc')}</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 rounded-xl">
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setPage(1);
                }}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === 'all'
                    ? 'bg-white text-[#123B67] shadow-xs'
                    : 'text-slate-600 hover:text-[#123B67]'
                }`}
              >
                {t('services.all_categories')}
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat.slug);
                    setPage(1);
                  }}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedCategory === cat.slug
                      ? 'bg-white text-[#123B67] shadow-xs'
                      : 'text-slate-600 hover:text-[#123B67]'
                  }`}
                >
                  {getLocalizedCategory(cat, locale).name}
                </button>
              ))}
            </div>
          </div>

          {paginated.length === 0 ? (
            <div className="py-16 text-center border border-slate-200 rounded-2xl bg-slate-50/50 space-y-3">
              <p className="text-sm text-slate-600">{t('services.empty')}</p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setSelectedCategory('all');
                  setSelectedLocation('all');
                  setPriceRange('all');
                }}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#1687C9] rounded-lg cursor-pointer"
              >
                {t('services.reset_filter')}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginated.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-10">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setPage(num)}
                  className={`w-9 h-9 rounded-lg text-xs font-mono font-semibold cursor-pointer ${
                    page === num
                      ? 'bg-[#123B67] text-white'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
