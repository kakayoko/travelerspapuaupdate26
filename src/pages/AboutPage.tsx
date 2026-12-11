import { Instagram, Facebook, Linkedin, MessageCircle, Compass, HeartHandshake, Eye } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getLocalizedTeamMember } from '../utils/localize';
import { SafeImage } from '../components/SafeImage';
import { ShareMenu } from '../components/ShareMenu';

export function AboutPage() {
  const { data, locale, t } = useApp();
  const team = data?.team_members || [];

  return (
    <div className="bg-white">
      {/* Header Story */}
      <section className="py-14 lg:py-20 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-wider text-[#1687C9] uppercase">
                {t('about.title')}
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#123B67] text-balance">
                {t('about.subtitle')}
              </h1>
              <div className="space-y-4 text-base text-slate-700 leading-relaxed">
                <p>{t('about.story_p1')}</p>
                <p>{t('about.story_p2')}</p>
                <p>{t('about.story_p3')}</p>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="w-full h-full min-h-[260px] sm:min-h-[320px] lg:min-h-[360px] rounded-2xl overflow-hidden border border-slate-200 bg-white flex items-center justify-center p-6 sm:p-10">
                <SafeImage
                  src="/assets/aistudio/Gemini_Generated_Image_79swl79swl79swl7_971165cb.png"
                  alt="Logo Travelerspapua"
                  priority
                  className="w-48 h-48 sm:w-64 sm:h-64 lg:w-72 lg:h-72 max-w-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visi, Misi & Nilai */}
      <section className="py-14 lg:py-16 bg-[#F8FAFC] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-white border border-slate-200 rounded-xl space-y-3">
              <div className="w-10 h-10 rounded-lg bg-sky-50 text-[#1687C9] flex items-center justify-center">
                <Eye className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="text-lg font-bold text-[#123B67]">{t('about.vision_title')}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{t('about.vision_text')}</p>
            </div>

            <div className="p-6 bg-white border border-slate-200 rounded-xl space-y-3">
              <div className="w-10 h-10 rounded-lg bg-sky-50 text-[#1687C9] flex items-center justify-center">
                <Compass className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="text-lg font-bold text-[#123B67]">{t('about.mission_title')}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{t('about.mission_text')}</p>
            </div>

            <div className="p-6 bg-white border border-slate-200 rounded-xl space-y-3">
              <div className="w-10 h-10 rounded-lg bg-sky-50 text-[#1687C9] flex items-center justify-center">
                <HeartHandshake className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="text-lg font-bold text-[#123B67]">{t('about.local_title')}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{t('about.local_text')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* TEAM TRAVELERSPAPUA */}
      <section className="py-16 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-10">
            <p className="text-xs font-semibold tracking-wider text-[#1687C9] uppercase">
              {t('about.team_title')}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#123B67]">
              {t('about.team_subtitle')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {team.map((member) => {
              const locMember = getLocalizedTeamMember(member, locale);
              return (
              <article
                key={member.id}
                id={`tim-${member.id}`}
                className="bg-white border border-slate-200 rounded-xl flex flex-col"
              >
                <div className="aspect-[4/3] bg-slate-100 overflow-hidden rounded-t-xl">
                  <SafeImage
                    src={member.photo}
                    alt={member.name}
                    fallbackTitle={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col space-y-3">
                  <div>
                    <h3 className="text-base font-bold text-[#123B67]">{member.name}</h3>
                    <p className="text-xs font-semibold text-[#1687C9] mt-0.5">{locMember.role_title}</p>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed flex-1">{locMember.bio}</p>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100">
                    <div className="flex items-center gap-2">
                      {member.instagram && (
                        <a
                          href={member.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Instagram ${member.name}`}
                          className="p-2 rounded-lg bg-slate-50 hover:bg-sky-50 text-slate-600 hover:text-[#1687C9]"
                        >
                          <Instagram className="w-4 h-4" />
                        </a>
                      )}
                      {member.facebook && (
                        <a
                          href={member.facebook}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Facebook ${member.name}`}
                          className="p-2 rounded-lg bg-slate-50 hover:bg-sky-50 text-slate-600 hover:text-[#1687C9]"
                        >
                          <Facebook className="w-4 h-4" />
                        </a>
                      )}
                      {member.linkedin && (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`LinkedIn ${member.name}`}
                          className="p-2 rounded-lg bg-slate-50 hover:bg-sky-50 text-slate-600 hover:text-[#1687C9]"
                        >
                          <Linkedin className="w-4 h-4" />
                        </a>
                      )}
                      {member.whatsapp && (
                        <a
                          href={member.whatsapp}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`WhatsApp ${member.name}`}
                          className="p-2 rounded-lg bg-slate-50 hover:bg-emerald-50 text-slate-600 hover:text-emerald-700"
                        >
                          <MessageCircle className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                    <ShareMenu
                      title={`${member.name} — ${locMember.role_title}`}
                      text={locMember.bio}
                      path={`/tentang-kami#tim-${member.id}`}
                      compact
                    />
                  </div>
                </div>
              </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
