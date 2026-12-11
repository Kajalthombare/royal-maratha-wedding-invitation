'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { weddingConfig } from '@/config/wedding.config';
import { useLanguage } from '@/lib/i18n';
import { PaithaniDivider } from '@/components/Ornaments';

gsap.registerPlugin(ScrollTrigger);

export function Scene5LoveStory() {
  const { lang, t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const threadRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const thread = threadRef.current;
    if (!section || !thread) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          thread,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 65%',
              end: 'bottom 80%',
              scrub: 0.6,
            },
          },
        );

        const cards = gsap.utils.toArray<HTMLElement>('.story-milestone-item');
        cards.forEach((card) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 28 },
            {
              opacity: 1,
              y: 0,
              duration: 0.85,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 84%',
                once: true,
              },
            },
          );
        });
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="scene-story"
      ref={sectionRef}
      aria-labelledby="love-story-heading"
      className="relative overflow-hidden bg-[var(--color-burgundy)] px-4 py-20 text-[var(--color-ivory)] sm:px-8 sm:py-28"
    >
      {/* Subtle Silk Velvet Texture Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 mix-blend-multiply"
        style={{
          backgroundImage: `url(${weddingConfig.scenes.envelope.velvetTexture})`,
          backgroundSize: '420px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at top center, rgba(185,151,91,0.12) 0%, rgba(62,6,21,0.55) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="text-center">
          <p className="font-engraved text-[11px] tracking-[0.28em] uppercase text-[var(--color-gold-light)] sm:text-xs">
            {lang === 'mr' ? 'प्रेम आणि स्नेहाचा प्रवास' : 'A Quiet Journey of Destiny'}
          </p>
          <h2
            id="love-story-heading"
            className="fluid-section-title mt-2 font-display font-normal text-[var(--color-ivory)]"
          >
            {lang === 'mr' ? 'आमची गोष्ट' : 'Our Love Story'}
          </h2>
          <PaithaniDivider tone="ivory" className="mt-4" />
        </div>

        {/* Vertical Silk Gold Connecting Thread + Alternating Milestones */}
        <div className="relative mt-14 sm:mt-18">
          {/* Desktop Center Thread / Mobile Left Thread */}
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-4 top-6 w-px bg-[var(--color-gold)]/20 md:left-1/2 md:-translate-x-1/2"
          />
          <div
            ref={threadRef}
            aria-hidden="true"
            className="absolute bottom-6 left-4 top-6 w-px origin-top bg-gradient-to-b from-[var(--color-gold-light)] via-[var(--color-gold)] to-[var(--color-gold-light)] md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-16 sm:space-y-24">
            {weddingConfig.loveStory.map((milestone, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <article
                  key={milestone.id}
                  className="story-milestone-item relative pl-11 md:grid md:grid-cols-2 md:items-center md:gap-14 md:pl-0"
                >
                  {/* Diamond Node on Silk Thread */}
                  <span
                    aria-hidden="true"
                    className="absolute left-4 top-6 h-3 w-3 -translate-x-1/2 rotate-45 border border-[var(--color-gold-light)] bg-[var(--color-burgundy-deep)] shadow-[0_0_10px_rgba(213,184,131,0.75)] md:left-1/2 md:top-1/2 md:-translate-y-1/2"
                  />

                  {/* Photograph Plate */}
                  <div className={isReversed ? 'md:order-2' : 'md:order-1'}>
                    <div className="group relative overflow-hidden rounded-xl border border-[var(--color-gold)]/55 bg-[var(--color-ivory)]/10 p-2 shadow-2xl">
                      <div className="aspect-[4/3] overflow-hidden rounded-lg">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={milestone.image}
                          alt={t(milestone.alt)}
                          loading="lazy"
                          width={1000}
                          height={750}
                          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Handwritten Date + Romantic Prose */}
                  <div
                    className={`mt-5 md:mt-0 ${
                      isReversed ? 'md:order-1 md:text-right' : 'md:order-2 md:text-left'
                    }`}
                  >
                    <p className="font-display text-2xl italic tracking-wide text-[var(--color-gold-light)] sm:text-3xl">
                      {t(milestone.dateLabel)}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-medium text-[var(--color-ivory)] sm:text-3xl">
                      {t(milestone.title)}
                    </h3>
                    <div
                      aria-hidden="true"
                      className={`mt-3 h-px w-16 bg-[var(--color-gold)]/55 ${
                        isReversed ? 'md:ml-auto' : ''
                      }`}
                    />
                    <p className="mt-4 font-display text-lg leading-relaxed text-[var(--color-champagne)]/92 sm:text-xl">
                      {t(milestone.narrative)}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
