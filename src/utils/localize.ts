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
  TravelGuideStep,
  WebsiteSettings,
} from '../types';

const INTL_LOCALE_MAP: Record<LocaleCode, string> = {
  id: 'id-ID',
  en: 'en-US',
  it: 'it-IT',
  zh: 'zh-CN',
  fr: 'fr-FR',
  ru: 'ru-RU',
};

export function getIntlLocale(locale: LocaleCode): string {
  return INTL_LOCALE_MAP[locale] || 'id-ID';
}

export function getLocalizedCategory(cat: ServiceCategory, locale: LocaleCode) {
  const t = locale === 'id' ? undefined : cat.translations?.[locale];
  return {
    name: t?.name || cat.name,
    description: t?.description || cat.description,
  };
}

export function getLocalizedService(
  service: Service,
  locale: LocaleCode,
  categories: ServiceCategory[] = []
) {
  const t = locale === 'id' ? undefined : service.translations?.[locale];
  const matchedCat = categories.find((c) => c.id === service.category_id);
  const localizedCatName = matchedCat
    ? getLocalizedCategory(matchedCat, locale).name
    : t?.category_name || service.category_name || '';

  return {
    name: t?.name || service.name,
    category_name: t?.category_name || localizedCatName,
    location: t?.location || service.location,
    short_description: t?.short_description || service.short_description,
    full_description: t?.full_description || service.full_description,
    price_label: t?.price_label || service.price_label,
    duration_label: t?.duration_label || service.duration_label || '',
    meeting_point: t?.meeting_point || service.meeting_point || '',
    itinerary: t?.itinerary && t.itinerary.length > 0 ? t.itinerary : service.itinerary || [],
    exclusions: t?.exclusions && t.exclusions.length > 0 ? t.exclusions : service.exclusions || [],
    requirements: t?.requirements && t.requirements.length > 0 ? t.requirements : service.requirements || [],
    facilities: t?.facilities && t.facilities.length > 0 ? t.facilities : service.facilities || [],
    additional_info: t?.additional_info || service.additional_info || '',
    cancellation_policy: t?.cancellation_policy || service.cancellation_policy || '',
  };
}

export function getLocalizedEbook(ebook: Ebook, locale: LocaleCode) {
  const t = locale === 'id' ? undefined : ebook.translations?.[locale];
  return {
    title: t?.title || ebook.title,
    subtitle: t?.subtitle || ebook.subtitle,
    description: t?.description || ebook.description,
    cta_label: t?.cta_label || ebook.cta_label,
  };
}

export function getLocalizedGuide(step: TravelGuideStep, locale: LocaleCode) {
  const t = locale === 'id' ? undefined : step.translations?.[locale];
  return {
    title: t?.title || step.title,
    summary: t?.summary || step.summary,
    content: t?.content || step.content,
    details: t?.details && t.details.length > 0 ? t.details : step.details,
  };
}

export function getLocalizedArticleCategory(cat: ArticleCategory, locale: LocaleCode) {
  const t = locale === 'id' ? undefined : cat.translations?.[locale];
  return t?.name || cat.name;
}

export function getLocalizedArticle(
  article: Article,
  locale: LocaleCode,
  categories: ArticleCategory[] = []
) {
  const t = locale === 'id' ? undefined : article.translations?.[locale];
  const matchedCat = categories.find((c) => c.id === article.category_id);
  const catName = matchedCat ? getLocalizedArticleCategory(matchedCat, locale) : article.category_name || '';

  return {
    title: t?.title || article.title,
    category_name: t?.category_name || catName,
    excerpt: t?.excerpt || article.excerpt,
    content: t?.content || article.content,
    tags: t?.tags && t.tags.length > 0 ? t.tags : article.tags,
  };
}

export function getLocalizedTeamMember(member: TeamMember, locale: LocaleCode) {
  const t = locale === 'id' ? undefined : member.translations?.[locale];
  return {
    role_title: t?.role_title || member.role_title,
    bio: t?.bio || member.bio,
  };
}

export function getLocalizedGallery(item: GalleryItem, locale: LocaleCode) {
  const t = locale === 'id' ? undefined : item.translations?.[locale];
  return {
    title: t?.title || item.title,
    location: t?.location || item.location,
    caption: t?.caption || item.caption,
  };
}

export function getLocalizedTestimonial(item: Testimonial, locale: LocaleCode) {
  const t = locale === 'id' ? undefined : item.translations?.[locale];
  return {
    quote: t?.quote || item.quote,
    origin_country: t?.origin_country || item.origin_country,
  };
}

export function getLocalizedSettings(settings: WebsiteSettings | undefined, locale: LocaleCode) {
  if (!settings) return undefined;
  const t = locale === 'id' ? undefined : settings.translations?.[locale];
  const youtubeTitles = t?.youtube_titles;
  return {
    ...settings,
    address: t?.address || settings.address,
    operating_hours: t?.operating_hours || settings.operating_hours,
    footer_description: t?.footer_description || settings.footer_description,
    footer_copyright: t?.footer_copyright || settings.footer_copyright,
    privacy_policy: t?.privacy_policy || settings.privacy_policy,
    terms_conditions: t?.terms_conditions || settings.terms_conditions,
    youtube_videos: (settings.youtube_videos || []).map((v) => ({
      ...v,
      title: youtubeTitles?.[v.id] || v.title,
    })),
  };
}
