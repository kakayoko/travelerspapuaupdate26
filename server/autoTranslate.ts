import { GoogleGenAI } from '@google/genai';
import type { LocaleCode } from '../src/types';
import type { DatabaseSchema } from './db';
import { getDb, saveDb } from './db';

export type TargetLocale = Exclude<LocaleCode, 'id'>;
export const TARGET_LOCALES: TargetLocale[] = ['en', 'it', 'zh', 'fr', 'ru'];

const GTX_LANG_MAP: Record<TargetLocale, string> = {
  en: 'en',
  it: 'it',
  zh: 'zh-CN',
  fr: 'fr',
  ru: 'ru',
};

const GEMINI_LANG_NAME: Record<TargetLocale, string> = {
  en: 'English',
  it: 'Italian',
  zh: 'Simplified Chinese',
  fr: 'French',
  ru: 'Russian',
};

const textCache = new Map<string, string>();
const inFlightLocaleJobs = new Map<TargetLocale, Promise<boolean>>();

function hasUsableGeminiKey(): boolean {
  const key = process.env.GEMINI_API_KEY?.trim();
  return Boolean(key && key.length > 15 && !key.includes('MY_GEMINI_API_KEY'));
}

async function translateBatchViaGemini(texts: string[], target: TargetLocale): Promise<string[] | null> {
  if (!hasUsableGeminiKey() || texts.length === 0) return null;
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY!.trim() });
    const prompt = [
      `Translate each Indonesian tourism string into natural, accurate ${GEMINI_LANG_NAME[target]}.`,
      `Keep proper place names (Raja Ampat, Sorong, Waisai, Piaynemo, Wayag, Yenbeser, Dampier, Sasi, BLUD, Telkomsel, DAMPIER, Travelerspapua) natural for travelers.`,
      `Return ONLY a valid JSON array of strings in the exact same order and length (${texts.length}). Do not add markdown fences.`,
      JSON.stringify(texts),
    ].join('\n');

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        temperature: 0.2,
      },
    });
    const raw = response.text?.trim();
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length === texts.length) {
      return parsed.map((v, idx) => (typeof v === 'string' && v.trim() ? v.trim() : texts[idx]));
    }
    return null;
  } catch {
    return null;
  }
}

async function translateSingleViaGtx(text: string, target: TargetLocale): Promise<string> {
  const trimmed = text.trim();
  if (!trimmed) return text;
  const cacheKey = `${target}::${trimmed}`;
  const cached = textCache.get(cacheKey);
  if (cached) return cached;

  try {
    const tl = GTX_LANG_MAP[target];
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=id&tl=${encodeURIComponent(
      tl
    )}&dt=t&q=${encodeURIComponent(trimmed)}`;
    const res = await fetch(url, { signal: AbortSignal.timeout(5000) });
    if (!res.ok) return text;
    const data = (await res.json()) as unknown;
    if (Array.isArray(data) && Array.isArray(data[0])) {
      const translated = (data[0] as unknown[])
        .map((chunk) => (Array.isArray(chunk) && typeof chunk[0] === 'string' ? chunk[0] : ''))
        .join('')
        .trim();
      if (translated) {
        textCache.set(cacheKey, translated);
        return translated;
      }
    }
  } catch {
    // Graceful offline / rate-limit fallback
  }
  return text;
}

export async function translateStrings(texts: string[], target: TargetLocale): Promise<string[]> {
  if (texts.length === 0) return [];
  const results = [...texts];
  const uncachedIndexes: number[] = [];
  const uncachedValues: string[] = [];

  for (let i = 0; i < texts.length; i++) {
    const raw = texts[i];
    const trimmed = raw?.trim() || '';
    if (!trimmed) {
      results[i] = raw;
      continue;
    }
    const cached = textCache.get(`${target}::${trimmed}`);
    if (cached) {
      results[i] = cached;
    } else {
      uncachedIndexes.push(i);
      uncachedValues.push(trimmed);
    }
  }

  if (uncachedValues.length === 0) return results;

  // Prefer Gemini batch translation when GEMINI_API_KEY is configured
  if (hasUsableGeminiKey()) {
    const batchSize = 35;
    for (let start = 0; start < uncachedValues.length; start += batchSize) {
      const slice = uncachedValues.slice(start, start + batchSize);
      const translatedBatch = await translateBatchViaGemini(slice, target);
      if (translatedBatch) {
        for (let j = 0; j < slice.length; j++) {
          const out = translatedBatch[j] || slice[j];
          textCache.set(`${target}::${slice[j]}`, out);
          results[uncachedIndexes[start + j]] = out;
        }
        continue;
      }
      // Fallback per item for this slice
      for (let j = 0; j < slice.length; j++) {
        const out = await translateSingleViaGtx(slice[j], target);
        results[uncachedIndexes[start + j]] = out;
      }
    }
    return results;
  }

  // Zero-key GTX translation with small concurrency limit
  const concurrency = 5;
  for (let i = 0; i < uncachedIndexes.length; i += concurrency) {
    const chunk = uncachedIndexes.slice(i, i + concurrency);
    await Promise.all(
      chunk.map(async (origIdx) => {
        results[origIdx] = await translateSingleViaGtx(texts[origIdx], target);
      })
    );
  }
  return results;
}

async function translateHtmlContent(html: string, target: TargetLocale): Promise<string> {
  if (!html || !html.trim()) return html;
  const parts = html.split(/(<[^>]+>)/g);
  const textIndices: number[] = [];
  const textValues: string[] = [];

  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    if (!part || (part.startsWith('<') && part.endsWith('>'))) continue;
    if (!part.trim()) continue;
    textIndices.push(i);
    textValues.push(part);
  }

  if (textValues.length === 0) return html;
  const translated = await translateStrings(textValues, target);
  for (let i = 0; i < textIndices.length; i++) {
    const orig = parts[textIndices[i]];
    const leadMatch = orig.match(/^\s*/)?.[0] ?? '';
    const trailMatch = orig.match(/\s*$/)?.[0] ?? '';
    parts[textIndices[i]] = `${leadMatch}${translated[i].trim()}${trailMatch}`;
  }
  return parts.join('');
}

async function translateText(text: string | undefined, target: TargetLocale): Promise<string> {
  if (!text || !text.trim()) return text || '';
  const [res] = await translateStrings([text], target);
  return res;
}

function isMissingOrUntranslated(value: string | undefined, sourceId: string): boolean {
  if (!sourceId.trim()) return false;
  return !value || !value.trim();
}

export async function translateDatabaseForLocale(db: DatabaseSchema, locale: TargetLocale): Promise<boolean> {
  const existingJob = inFlightLocaleJobs.get(locale);
  if (existingJob) {
    return existingJob;
  }

  const job = (async (): Promise<boolean> => {
    let changed = false;

    // 1. Service categories
    for (const cat of db.service_categories) {
      const existing = cat.translations?.[locale];
      if (!existing || isMissingOrUntranslated(existing.name, cat.name)) {
        const [name, description] = await translateStrings([cat.name, cat.description || ''], locale);
        cat.translations = {
          ...(cat.translations || {}),
          [locale]: { name, description },
        };
        changed = true;
      }
    }

    // 2. Services
    for (const srv of db.services) {
      if (srv.deleted_at) continue;
      const existing = srv.translations?.[locale];
      const sourceItinerary = Array.isArray(srv.itinerary) ? srv.itinerary : [];
      const sourceFacilities = Array.isArray(srv.facilities) ? srv.facilities : [];
      const sourceExclusions = Array.isArray(srv.exclusions) ? srv.exclusions : [];
      const sourceRequirements = Array.isArray(srv.requirements) ? srv.requirements : [];
      const needsItinerary =
        sourceItinerary.length > 0 &&
        (!existing?.itinerary || existing.itinerary.length !== sourceItinerary.length);
      const needsFacilities =
        sourceFacilities.length > 0 &&
        (!existing?.facilities || existing.facilities.length !== sourceFacilities.length);
      const needsExclusions =
        sourceExclusions.length > 0 &&
        (!existing?.exclusions || existing.exclusions.length !== sourceExclusions.length);
      const needsRequirements =
        sourceRequirements.length > 0 &&
        (!existing?.requirements || existing.requirements.length !== sourceRequirements.length);
      const needsDuration =
        Boolean(srv.duration_label?.trim()) && isMissingOrUntranslated(existing?.duration_label, srv.duration_label || '');
      const needsMeetingPoint =
        Boolean(srv.meeting_point?.trim()) && isMissingOrUntranslated(existing?.meeting_point, srv.meeting_point || '');

      const pickField = (prevVal: string | undefined, nextVal: string, sourceVal: string | undefined) => {
        if (prevVal && prevVal.trim() && prevVal.trim() !== (sourceVal || '').trim()) {
          return prevVal;
        }
        const trimmedSrc = (sourceVal || '').trim();
        const trimmedNext = (nextVal || '').trim();
        if (!trimmedSrc || !trimmedNext) return trimmedNext;
        // If offline fallback returned exact multi-word Indonesian text, don't pollute translation slot
        if (!hasUsableGeminiKey() && trimmedNext === trimmedSrc && trimmedSrc.includes(' ')) {
          return prevVal || '';
        }
        return nextVal;
      };

      const pickList = (prevList: string[] | undefined, nextList: string[], sourceList: string[]) => {
        if (prevList && prevList.length === sourceList.length && sourceList.length > 0) {
          const allDistinct = prevList.some((v, idx) => v.trim() !== (sourceList[idx] || '').trim());
          if (allDistinct) return prevList;
        }
        if (sourceList.length === 0) return [];
        if (!hasUsableGeminiKey()) {
          const translatedAny = nextList.some((v, idx) => v.trim() !== (sourceList[idx] || '').trim());
          if (!translatedAny) return prevList && prevList.length === sourceList.length ? prevList : [];
        }
        return nextList;
      };

      if (
        !existing ||
        isMissingOrUntranslated(existing.name, srv.name) ||
        isMissingOrUntranslated(existing.short_description, srv.short_description) ||
        needsItinerary ||
        needsFacilities ||
        needsExclusions ||
        needsRequirements ||
        needsDuration ||
        needsMeetingPoint
      ) {
        const cat = db.service_categories.find((c) => c.id === srv.category_id);
        const catName =
          existing?.category_name ||
          cat?.translations?.[locale]?.name ||
          (await translateText(srv.category_name || '', locale));
        const baseFields = await translateStrings(
          [
            isMissingOrUntranslated(existing?.name, srv.name) ? srv.name : '',
            isMissingOrUntranslated(existing?.location, srv.location) ? srv.location : '',
            isMissingOrUntranslated(existing?.short_description, srv.short_description) ? srv.short_description : '',
            isMissingOrUntranslated(existing?.full_description, srv.full_description) ? srv.full_description : '',
            isMissingOrUntranslated(existing?.price_label, srv.price_label) ? srv.price_label : '',
            isMissingOrUntranslated(existing?.additional_info, srv.additional_info || '') ? srv.additional_info || '' : '',
            isMissingOrUntranslated(existing?.cancellation_policy, srv.cancellation_policy || '') ? srv.cancellation_policy || '' : '',
            needsDuration ? srv.duration_label || '' : '',
            needsMeetingPoint ? srv.meeting_point || '' : '',
          ],
          locale
        );
        const facilities = needsFacilities ? await translateStrings(sourceFacilities, locale) : existing?.facilities || [];
        const itinerary = needsItinerary ? await translateStrings(sourceItinerary, locale) : existing?.itinerary || [];
        const exclusions = needsExclusions ? await translateStrings(sourceExclusions, locale) : existing?.exclusions || [];
        const requirements = needsRequirements ? await translateStrings(sourceRequirements, locale) : existing?.requirements || [];

        const nextEntry = {
          name: pickField(existing?.name, baseFields[0], srv.name) || srv.name,
          category_name: catName,
          location: pickField(existing?.location, baseFields[1], srv.location) || srv.location,
          short_description: pickField(existing?.short_description, baseFields[2], srv.short_description),
          full_description: pickField(existing?.full_description, baseFields[3], srv.full_description),
          price_label: pickField(existing?.price_label, baseFields[4], srv.price_label),
          duration_label: pickField(existing?.duration_label, baseFields[7], srv.duration_label),
          meeting_point: pickField(existing?.meeting_point, baseFields[8], srv.meeting_point),
          itinerary: pickList(existing?.itinerary, itinerary, sourceItinerary),
          exclusions: pickList(existing?.exclusions, exclusions, sourceExclusions),
          requirements: pickList(existing?.requirements, requirements, sourceRequirements),
          facilities: pickList(existing?.facilities, facilities, sourceFacilities),
          additional_info: pickField(existing?.additional_info, baseFields[5], srv.additional_info),
          cancellation_policy: pickField(existing?.cancellation_policy, baseFields[6], srv.cancellation_policy),
        };
        const prevSerialized = JSON.stringify(existing || {});
        const nextSerialized = JSON.stringify(nextEntry);
        if (prevSerialized !== nextSerialized) {
          srv.translations = {
            ...(srv.translations || {}),
            [locale]: nextEntry,
          };
          changed = true;
        }
      }
    }

    // 3. E-books
    for (const eb of db.ebooks) {
      if (eb.deleted_at) continue;
      const existing = eb.translations?.[locale];
      if (!existing || isMissingOrUntranslated(existing.title, eb.title)) {
        const [title, subtitle, description, cta_label] = await translateStrings(
          [eb.title, eb.subtitle, eb.description, eb.cta_label],
          locale
        );
        eb.translations = {
          ...(eb.translations || {}),
          [locale]: { title, subtitle, description, cta_label },
        };
        changed = true;
      }
    }

    // 4. Travel guides
    for (const g of db.travel_guides) {
      const existing = g.translations?.[locale];
      if (!existing || isMissingOrUntranslated(existing.title, g.title)) {
        const [title, summary, content] = await translateStrings([g.title, g.summary, g.content], locale);
        const flatDetails = (g.details || []).flatMap((d) => [d.label, d.value]);
        const translatedDetails = flatDetails.length > 0 ? await translateStrings(flatDetails, locale) : [];
        const details = (g.details || []).map((_, idx) => ({
          label: translatedDetails[idx * 2] ?? g.details[idx].label,
          value: translatedDetails[idx * 2 + 1] ?? g.details[idx].value,
        }));
        g.translations = {
          ...(g.translations || {}),
          [locale]: { title, summary, content, details },
        };
        changed = true;
      }
    }

    // 5. Article categories
    for (const cat of db.article_categories) {
      const existing = cat.translations?.[locale];
      if (!existing || isMissingOrUntranslated(existing.name, cat.name)) {
        const name = await translateText(cat.name, locale);
        cat.translations = {
          ...(cat.translations || {}),
          [locale]: { name },
        };
        changed = true;
      }
    }

    // 6. Articles
    for (const art of db.articles) {
      if (art.deleted_at) continue;
      const existing = art.translations?.[locale];
      if (!existing || isMissingOrUntranslated(existing.title, art.title) || isMissingOrUntranslated(existing.content, art.content)) {
        const cat = db.article_categories.find((c) => c.id === art.category_id);
        const catName = cat?.translations?.[locale]?.name || (await translateText(art.category_name || '', locale));
        const [title, excerpt] = await translateStrings([art.title, art.excerpt], locale);
        const content = await translateHtmlContent(art.content, locale);
        const tags = art.tags.length > 0 ? await translateStrings(art.tags, locale) : [];
        art.translations = {
          ...(art.translations || {}),
          [locale]: { title, category_name: catName, excerpt, content, tags },
        };
        changed = true;
      }
    }

    // 7. Team members
    for (const m of db.team_members) {
      const existing = m.translations?.[locale];
      if (!existing || isMissingOrUntranslated(existing.role_title, m.role_title)) {
        const [role_title, bio] = await translateStrings([m.role_title, m.bio], locale);
        m.translations = {
          ...(m.translations || {}),
          [locale]: { role_title, bio },
        };
        changed = true;
      }
    }

    // 8. Galleries
    for (const g of db.galleries) {
      const existing = g.translations?.[locale];
      if (!existing || isMissingOrUntranslated(existing.title, g.title)) {
        const [title, location, caption] = await translateStrings([g.title, g.location, g.caption], locale);
        g.translations = {
          ...(g.translations || {}),
          [locale]: { title, location, caption },
        };
        changed = true;
      }
    }

    // 9. Website settings
    const s = db.website_settings;
    const existingSettings = s.translations?.[locale];
    const hasMissingVideoTitle = (s.youtube_videos || []).some((v) => !existingSettings?.youtube_titles?.[v.id]);
    if (
      !existingSettings ||
      isMissingOrUntranslated(existingSettings.footer_description, s.footer_description) ||
      isMissingOrUntranslated(existingSettings.operating_hours, s.operating_hours) ||
      hasMissingVideoTitle
    ) {
      const [address, operating_hours, footer_description, footer_copyright, privacy_policy, terms_conditions] =
        await translateStrings(
          [
            s.address,
            s.operating_hours,
            s.footer_description,
            s.footer_copyright,
            s.privacy_policy,
            s.terms_conditions,
          ],
          locale
        );
      const ytTitlesList = (s.youtube_videos || []).map((v) => v.title);
      const translatedYtTitles = ytTitlesList.length > 0 ? await translateStrings(ytTitlesList, locale) : [];
      const youtube_titles: Record<string, string> = { ...(existingSettings?.youtube_titles || {}) };
      (s.youtube_videos || []).forEach((v, idx) => {
        youtube_titles[v.id] = translatedYtTitles[idx] || v.title;
      });
      s.translations = {
        ...(s.translations || {}),
        [locale]: {
          address,
          operating_hours,
          footer_description,
          footer_copyright,
          privacy_policy,
          terms_conditions,
          youtube_titles,
        },
      };
      changed = true;
    }

    // 10. Testimonials
    for (const testi of db.testimonials) {
      if (!testi.is_published) continue;
      const existing = testi.translations?.[locale];
      if (!existing || isMissingOrUntranslated(existing.quote, testi.quote)) {
        const [quote, origin_country] = await translateStrings(
          [testi.quote, testi.origin_country],
          locale
        );
        testi.translations = {
          ...(testi.translations || {}),
          [locale]: { quote, origin_country },
        };
        changed = true;
      }
    }

    return changed;
  })();

  inFlightLocaleJobs.set(locale, job);
  try {
    return await job;
  } finally {
    inFlightLocaleJobs.delete(locale);
  }
}

export async function translateAllTargetLocales(forceReset = false): Promise<boolean> {
  const db = getDb();
  if (forceReset) {
    for (const c of db.service_categories) c.translations = undefined;
    for (const s of db.services) s.translations = undefined;
    for (const e of db.ebooks) e.translations = undefined;
    for (const g of db.travel_guides) g.translations = undefined;
    for (const ac of db.article_categories) ac.translations = undefined;
    for (const a of db.articles) a.translations = undefined;
    for (const m of db.team_members) m.translations = undefined;
    for (const gal of db.galleries) gal.translations = undefined;
    for (const testi of db.testimonials) testi.translations = undefined;
    db.website_settings.translations = undefined;
  }

  let anyChanged = false;
  for (const loc of TARGET_LOCALES) {
    const changed = await translateDatabaseForLocale(db, loc);
    if (changed) anyChanged = true;
  }
  if (anyChanged || forceReset) {
    saveDb(db);
  }
  return anyChanged;
}

export function clearEntityTranslations<T extends { translations?: unknown }>(entity: T): T {
  entity.translations = undefined;
  return entity;
}

export function scheduleAutoTranslateAllLocales(): void {
  setImmediate(() => {
    translateAllTargetLocales(false).catch(() => {});
  });
}
