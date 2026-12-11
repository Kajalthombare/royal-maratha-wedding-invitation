'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, Download, MapPin, Sparkles } from 'lucide-react';
import { weddingConfig, type CeremonyConfig } from '@/config/wedding.config';
import { useLanguage } from '@/lib/i18n';
import { buildGoogleCalendarUrl, downloadCeremonyIcs } from '@/lib/calendar';
import { PaithaniDivider } from '@/components/Ornaments';

interface MoodClasses {
  wrapper: string;
  accentText: string;
  headingText: string;
  bodyText: string;
  borderClass: string;
  primaryBtn: string;
  secondaryBtn: string;
  badgeBg: string;
}

function getMoodStyle(mood: CeremonyConfig['mood']): MoodClasses {
  switch (mood) {
    case 'emerald-silk':
      return {
        wrapper: 'bg-[#234C3C] text-[#FAF5E9]',
        accentText: 'text-[#D5B883]',
        headingText: 'text-[#FAF5E9]',
        bodyText: 'text-[#E8D8B8]',
        borderClass: 'border-[#B9975B]/55',
        primaryBtn:
          'border-[#D5B883] bg-[#FAF5E9] text-[#234C3C] hover:bg-[#E8D8B8]',
        secondaryBtn:
          'border-[#D5B883]/70 bg-transparent text-[#FAF5E9] hover:bg-[#FAF5E9]/10',
        badgeBg: 'bg-[#19382C]/85 border-[#B9975B]/50 text-[#E8D8B8]',
      };
    case 'marigold-sun':
      return {
        wrapper: 'bg-[#F8EDD6] text-[#2B171B]',
        accentText: 'text-[#9A6818]',
        headingText: 'text-[#650D24]',
        bodyText: 'text-[#2B171B]/85',
        borderClass: 'border-[#C99635]/50',
        primaryBtn:
          'border-[#650D24] bg-[#650D24] text-[#FAF5E9] hover:bg-[#3E0615]',
        secondaryBtn:
          'border-[#650D24]/45 bg-[#FAF5E9]/70 text-[#650D24] hover:bg-[#FAF5E9]',
        badgeBg: 'bg-[#FAF5E9]/90 border-[#C99635]/55 text-[#650D24]',
      };
    case 'burgundy-twilight':
      return {
        wrapper: 'bg-[#4E091B] text-[#FAF5E9]',
        accentText: 'text-[#D5B883]',
        headingText: 'text-[#FAF5E9]',
        bodyText: 'text-[#E8D8B8]',
        borderClass: 'border-[#B9975B]/55',
        primaryBtn:
          'border-[#D5B883] bg-[#D5B883] text-[#3E0615] hover:bg-[#FAF5E9]',
        secondaryBtn:
          'border-[#D5B883]/65 bg-transparent text-[#FAF5E9] hover:bg-[#FAF5E9]/10',
        badgeBg: 'bg-[#3E0615]/85 border-[#B9975B]/55 text-[#D5B883]',
      };
    case 'royal-mandap':
      return {
        wrapper:
          'bg-gradient-to-br from-[#650D24] via-[#4C091B] to-[#3B0614] text-[#FAF5E9] ring-1 ring-[#B9975B]/60',
        accentText: 'text-[#D5B883]',
        headingText: 'text-[#FAF5E9]',
        bodyText: 'text-[#FAF5E9]/90',
        borderClass: 'border-[#D5B883]/75',
        primaryBtn:
          'border-[#D5B883] bg-[#FAF5E9] text-[#650D24] hover:bg-[#E8D8B8]',
        secondaryBtn:
          'border-[#D5B883]/75 bg-transparent text-[#FAF5E9] hover:bg-[#FAF5E9]/12',
        badgeBg: 'bg-[#234C3C] border-[#D5B883]/70 text-[#FAF5E9]',
      };
    case 'champagne-evening':
      return {
        wrapper: 'bg-[#E8D8B8] text-[#2B171B]',
        accentText: 'text-[#650D24]',
        headingText: 'text-[#650D24]',
        bodyText: 'text-[#2B171B]/90',
        borderClass: 'border-[#650D24]/30',
        primaryBtn:
          'border-[#650D24] bg-[#650D24] text-[#FAF5E9] hover:bg-[#3E0615]',
        secondaryBtn:
          'border-[#650D24]/45 bg-[#FAF5E9]/70 text-[#650D24] hover:bg-[#FAF5E9]',
        badgeBg: 'bg-[#FAF5E9]/90 border-[#B9975B]/60 text-[#650D24]',
      };
    case 'ivory-brass':
    default:
      return {
        wrapper: 'cotton-paper-surface text-[#2B171B]',
        accentText: 'text-[#967236]',
        headingText: 'text-[#650D24]',
        bodyText: 'text-[#2B171B]/85',
        borderClass: 'border-[#B9975B]/55',
        primaryBtn:
          'border-[#650D24] bg-[#650D24] text-[#FAF5E9] hover:bg-[#3E0615]',
        secondaryBtn:
          'border-[#650D24]/40 bg-transparent text-[#650D24] hover:bg-[#650D24]/8',
        badgeBg: 'bg-[#E8D8B8]/70 border-[#B9975B]/55 text-[#650D24]',
      };
  }
}

export function Scene6Ceremonies() {
  const { lang, t } = useLanguage();
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="scene-celebrations"
      aria-labelledby="celebrations-heading"
      className="relative bg-[var(--color-ivory)] px-4 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-engraved text-[11px] tracking-[0.28em] uppercase text-[var(--color-gold)] sm:text-xs">
            {lang === 'mr' ? '१२ – १४ फेब्रुवारी २०२७ • पुणे (IST)' : '12 – 14 February 2027 • Asia/Kolkata (IST)'}
          </p>
          <h2
            id="celebrations-heading"
            className="fluid-section-title mt-2 font-display font-medium text-[var(--color-burgundy)]"
          >
            {lang === 'mr' ? 'मंगल विवाह सोहळे' : 'The Wedding Celebrations'}
          </h2>
          <p className="mt-3 font-display text-lg italic text-[var(--color-ink)]/80 sm:text-xl">
            {lang === 'mr'
              ? 'तीन दिवसांचा आनंद, परंपरा आणि स्नेहाचा उत्सव.'
              : 'Six cherished rituals unfolding over three sunlit days and candlelit evenings.'}
          </p>
          <PaithaniDivider className="mt-5" />
        </div>

        {/* Six Separate Immersive Ceremony Chapters */}
        <div className="mt-14 space-y-12 sm:space-y-16">
          {weddingConfig.ceremonies.map((ceremony, idx) => {
            const mood = getMoodStyle(ceremony.mood);
            const reverseLayout = idx % 2 === 1;
            const gcalUrl = buildGoogleCalendarUrl(ceremony);

            return (
              <motion.article
                key={ceremony.id}
                data-testid={`ceremony-chapter-${ceremony.id}`}
                initial={prefersReduced ? false : { opacity: 0, y: 26 }}
                whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.85, ease: 'easeOut' }}
                className={`relative overflow-hidden rounded-3xl border ${mood.borderClass} ${mood.wrapper} p-4 shadow-[0_24px_60px_-24px_rgba(32,6,14,0.38)] sm:p-8 lg:p-10`}
              >
                {/* Decorative corner hairline */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-3 rounded-2xl border ${mood.borderClass} opacity-45`}
                />

                <div className="relative z-10 grid items-center gap-7 lg:grid-cols-12 lg:gap-10">
                  {/* Ceremony Visual Plate */}
                  <div className={`lg:col-span-6 ${reverseLayout ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className={`overflow-hidden rounded-2xl border ${mood.borderClass} shadow-lg`}>
                      <div className="aspect-[4/3] w-full overflow-hidden">
                        {ceremony.video ? (
                          <video
                            src={ceremony.video}
                            poster={ceremony.image}
                            autoPlay={!prefersReduced}
                            loop
                            muted
                            playsInline
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={ceremony.image}
                            alt={t(ceremony.alt)}
                            loading="lazy"
                            width={1000}
                            height={750}
                            className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                          />
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Ceremony Editorial Details */}
                  <div className={`space-y-4 lg:col-span-6 ${reverseLayout ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`inline-flex items-center rounded-full border px-3 py-1 font-engraved text-[10px] tracking-[0.2em] uppercase ${mood.badgeBg}`}
                      >
                        {String(idx + 1).padStart(2, '0')} • {t(ceremony.subtitle)}
                      </span>
                      {ceremony.muhuratNote && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#D5B883] bg-[#234C3C] px-3 py-1 text-[11px] font-medium tracking-wide text-[#FAF5E9]">
                          <Sparkles className="h-3 w-3 text-[#D5B883]" aria-hidden="true" />
                          {t(ceremony.muhuratNote)}
                        </span>
                      )}
                    </div>

                    {/* Ceremony Name in Both Marathi & English */}
                    <div>
                      <p className={`font-marathi text-xl font-semibold sm:text-2xl ${mood.accentText}`}>
                        {ceremony.name.mr}
                      </p>
                      <h3 className={`mt-0.5 font-display text-3xl font-medium tracking-wide sm:text-4xl ${mood.headingText}`}>
                        {ceremony.name.en}
                      </h3>
                    </div>

                    <p className={`font-display text-lg leading-relaxed sm:text-xl ${mood.bodyText}`}>
                      {t(ceremony.description)}
                    </p>

                    {/* Date, Time (IST) & Venue */}
                    <dl className={`grid gap-3 border-y ${mood.borderClass} py-4 text-sm sm:grid-cols-2`}>
                      <div>
                        <dt className={`font-engraved text-[10px] tracking-[0.18em] uppercase ${mood.accentText}`}>
                          {lang === 'mr' ? 'दिनांक व वेळ' : 'Date & Time (IST)'}
                        </dt>
                        <dd className="mt-1 font-medium">{t(ceremony.dateDisplay)}</dd>
                        <dd className="opacity-85">{t(ceremony.timeDisplay)}</dd>
                      </div>
                      <div>
                        <dt className={`font-engraved text-[10px] tracking-[0.18em] uppercase ${mood.accentText}`}>
                          {lang === 'mr' ? 'ठिकाण' : 'Venue'}
                        </dt>
                        <dd className="mt-1 flex items-start gap-1.5 font-medium">
                          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-80" aria-hidden="true" />
                          <span>{t(ceremony.venue)}</span>
                        </dd>
                      </div>
                    </dl>

                    {/* Dress Code & Tactile Colour Swatch */}
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <p className={`font-engraved text-[10px] tracking-[0.18em] uppercase ${mood.accentText}`}>
                          {lang === 'mr' ? 'पोशाख' : 'Dress Code'}
                        </p>
                        <p className="mt-0.5 text-sm font-medium">{t(ceremony.dressCode)}</p>
                      </div>

                      <div className="flex items-center gap-2.5 rounded-full border border-current/20 px-3 py-1.5">
                        <span className="flex items-center -space-x-1.5" aria-hidden="true">
                          <span
                            className="h-5 w-5 rounded-full border border-[#B9975B] shadow-inner"
                            style={{ backgroundColor: ceremony.swatch.primaryHex }}
                          />
                          <span
                            className="h-5 w-5 rounded-full border border-[#B9975B] shadow-inner"
                            style={{ backgroundColor: ceremony.swatch.secondaryHex }}
                          />
                        </span>
                        <span className="text-xs font-medium tracking-wide">
                          {t(ceremony.swatch.label)}
                        </span>
                      </div>
                    </div>

                    {/* Calendar Actions */}
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <a
                        href={gcalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid={`gcal-link-${ceremony.id}`}
                        className={`inline-flex min-h-[40px] items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium tracking-wider uppercase transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)] ${mood.primaryBtn}`}
                      >
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{lang === 'mr' ? 'Google कॅलेंडर' : 'Add to Google Calendar'}</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => downloadCeremonyIcs(ceremony)}
                        data-testid={`ics-download-${ceremony.id}`}
                        className={`inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium tracking-wider uppercase transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)] ${mood.secondaryBtn}`}
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{lang === 'mr' ? '.ics डाउनलोड करा' : 'Download .ics'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
