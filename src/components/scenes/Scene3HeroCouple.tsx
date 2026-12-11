'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { weddingConfig } from '@/config/wedding.config';
import { useLanguage } from '@/lib/i18n';
import { getCountdownToMuhurat, type CountdownSnapshot } from '@/lib/temporal';
import { PaithaniDivider } from '@/components/Ornaments';

export function Scene3HeroCouple() {
  const { lang, t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const wrapperRef = useRef<HTMLElement | null>(null);
  const mediaRef = useRef<HTMLDivElement | null>(null);
  const [countdown, setCountdown] = useState<CountdownSnapshot | null>(null);

  // Temporal-powered live countdown to wedding muhurat (Asia/Kolkata)
  useEffect(() => {
    let active = true;

    const tick = async () => {
      try {
        const next = await getCountdownToMuhurat(
          weddingConfig.wedding.dateISO,
          weddingConfig.wedding.muhuratTime,
          weddingConfig.wedding.timezone,
        );
        if (active) setCountdown(next);
      } catch {
        // Ignore transient cleanup race
      }
    };

    tick();
    const id = window.setInterval(tick, 1000);
    return () => {
      active = false;
      window.clearInterval(id);
    };
  }, []);

  // Progressive fallback parallax ONLY when CSS Scroll-Driven Animations are unsupported
  useEffect(() => {
    if (prefersReduced) return;
    if (
      typeof CSS !== 'undefined' &&
      CSS.supports('(animation-timeline: view()) and (animation-range: entry)')
    ) {
      return;
    }

    const wrapper = wrapperRef.current;
    const media = mediaRef.current;
    if (!wrapper || !media) return;

    const onScroll = () => {
      const rect = wrapper.getBoundingClientRect();
      const total = rect.height + window.innerHeight;
      const progress = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / total));
      const offsetY = (progress - 0.5) * 44;
      media.style.transform = `translate3d(0, ${offsetY.toFixed(1)}px, 0) scale(1.08)`;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          window.addEventListener('scroll', onScroll, { passive: true });
          onScroll();
        } else {
          window.removeEventListener('scroll', onScroll);
        }
      },
      { threshold: 0 },
    );

    observer.observe(wrapper);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [prefersReduced]);

  const pad = (val: number) => String(val).padStart(2, '0');

  const units = [
    {
      value: countdown ? String(countdown.days) : '--',
      label: lang === 'mr' ? 'दिवस' : 'Days',
    },
    {
      value: countdown ? pad(countdown.hours) : '--',
      label: lang === 'mr' ? 'तास' : 'Hours',
    },
    {
      value: countdown ? pad(countdown.minutes) : '--',
      label: lang === 'mr' ? 'मिनिटे' : 'Minutes',
    },
    {
      value: countdown ? pad(countdown.seconds) : '--',
      label: lang === 'mr' ? 'सेकंद' : 'Seconds',
    },
  ];

  return (
    <section
      id="scene-hero"
      ref={wrapperRef}
      aria-labelledby="hero-couple-title"
      className="hero-parallax-wrapper relative flex min-h-[100dvh] w-full flex-col justify-end overflow-hidden bg-[var(--color-burgundy-deep)] text-[var(--color-ivory)]"
    >
      {/* Parallax Cinematic Photo or Approved Video Layer */}
      <div
        ref={mediaRef}
        className="hero-parallax-media pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        {weddingConfig.scenes.hero.heroVideo ? (
          <video
            src={weddingConfig.scenes.hero.heroVideo}
            poster={weddingConfig.scenes.hero.heroImage}
            autoPlay={!prefersReduced}
            loop
            muted
            playsInline
            className="h-full w-full object-cover object-[66%_22%] sm:object-[64%_20%]"
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={weddingConfig.scenes.hero.heroImage}
            alt={t(weddingConfig.scenes.hero.heroAlt)}
            fetchPriority="high"
            width={1344}
            height={756}
            className="animate-ken-burns h-full w-full object-cover object-[68%_22%] sm:object-[64%_20%]"
          />
        )}
      </div>

      {/* Editorial Gradient Scrims for Legibility without Washing Out Subject */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            'linear-gradient(180deg, rgba(28,5,11,0.22) 0%, rgba(28,5,11,0.12) 32%, rgba(28,5,11,0.78) 68%, rgba(24,4,9,0.94) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 hidden md:block"
        style={{
          background:
            'linear-gradient(90deg, rgba(24,4,9,0.74) 0%, rgba(24,4,9,0.34) 42%, transparent 70%)',
        }}
      />

      {/* Editorial Couple Title + Live Countdown Overlay */}
      <div className="relative z-20 mx-auto w-full max-w-6xl px-5 pb-12 pt-32 sm:px-10 sm:pb-16 lg:pb-20">
        <div className="max-w-xl text-center md:text-left">
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-engraved text-[11px] tracking-[0.3em] uppercase text-[var(--color-gold-light)] drop-shadow-[0_2px_8px_rgba(18,3,7,0.95)] sm:text-xs"
          >
            {lang === 'mr' ? 'शुभविवाह निमंत्रण' : 'The Royal Maharashtrian Union'}
          </motion.p>

          <motion.h2
            id="hero-couple-title"
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, delay: 0.1 }}
            className="fluid-hero-title mt-3 font-engraved font-normal tracking-[0.08em] text-[var(--color-ivory)] drop-shadow-sm"
          >
            {t(weddingConfig.scenes.hero.headline)}
          </motion.h2>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, delay: 0.2 }}
            className="mt-2 font-display text-xl italic tracking-wide text-[var(--color-champagne)] sm:text-3xl"
          >
            {t(weddingConfig.scenes.hero.tagline)}
          </motion.p>

          <PaithaniDivider tone="ivory" className="my-5 justify-center md:justify-start" />

          <p className="font-engraved text-sm tracking-[0.22em] uppercase text-[var(--color-gold-light)] sm:text-base">
            {t(weddingConfig.scenes.hero.dateLine)}
          </p>
          <p className="mt-1 text-xs tracking-wider text-[var(--color-champagne)]/90 sm:text-sm">
            {t(weddingConfig.wedding.muhuratDisplay)} • {t(weddingConfig.venue.name)}
          </p>

          {/* Live Muhurat Countdown */}
          <div
            data-testid="muhurat-countdown"
            aria-label={lang === 'mr' ? 'शुभ मुहूर्त उलटगणती' : 'Countdown to wedding muhurat'}
            className="mt-7 inline-grid grid-cols-4 divide-x divide-[var(--color-gold)]/35 rounded-2xl border border-[var(--color-gold)]/45 bg-[rgba(28,5,11,0.68)] px-2 py-3 backdrop-blur-md sm:px-4 sm:py-4"
          >
            {countdown?.arrived ? (
              <div className="col-span-4 px-4 py-1 font-display text-lg italic text-[var(--color-gold-light)]">
                {lang === 'mr'
                  ? 'शुभ मुहूर्ताची मंगलमय वेळ संपन्न!'
                  : 'The auspicious Muhurat has arrived!'}
              </div>
            ) : (
              units.map((u) => (
                <div key={u.label} className="flex flex-col items-center px-3 sm:px-5">
                  <span
                    data-testid={`countdown-${u.label.toLowerCase()}`}
                    className="font-engraved text-xl font-medium tabular-nums tracking-wider text-[var(--color-ivory)] sm:text-3xl"
                  >
                    {u.value}
                  </span>
                  <span className="mt-1 text-[10px] tracking-[0.18em] uppercase text-[var(--color-gold-light)] sm:text-[11px]">
                    {u.label}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
