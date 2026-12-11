'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  Compass,
  Globe,
  Pause,
  Play,
  RotateCcw,
  Share2,
  X,
} from 'lucide-react';
import { weddingConfig } from '@/config/wedding.config';
import { useLanguage } from '@/lib/i18n';
import { shareInvitation } from '@/lib/share';

const CHAPTERS = [
  { id: 'scene-invitation', label: { en: 'Royal Invitation', mr: 'सप्रेम निमंत्रण' } },
  { id: 'scene-blessings', label: { en: 'Divine Blessings', mr: 'मंगल आरंभ' } },
  { id: 'scene-hero', label: { en: 'Couple Reveal', mr: 'सानिका आणि अथर्व' } },
  { id: 'scene-couple', label: { en: 'Meet the Couple', mr: 'वधू-वर परिचय' } },
  { id: 'scene-story', label: { en: 'Our Love Story', mr: 'आमची गोष्ट' } },
  { id: 'scene-celebrations', label: { en: 'Celebrations', mr: 'विवाह सोहळे' } },
  { id: 'scene-gallery', label: { en: 'Photo Gallery', mr: 'छायाचित्र संग्रह' } },
  { id: 'scene-venue', label: { en: 'The Venue', mr: 'विवाह स्थळ' } },
  { id: 'scene-rsvp', label: { en: 'RSVP', mr: 'उपस्थिती नोंदवा' } },
  { id: 'scene-closing', label: { en: 'Blessings & Closing', mr: 'सस्नेह निरोप' } },
];

export function FloatingControls({
  isEnvelopeOpen,
  hideControls = false,
  onReplayEnvelope,
}: {
  isEnvelopeOpen: boolean;
  hideControls?: boolean;
  onReplayEnvelope: () => void;
}) {
  const { lang, toggleLang, t } = useLanguage();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [demoNoticeOpen, setDemoNoticeOpen] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (fadeTimerRef.current !== null) {
        window.clearInterval(fadeTimerRef.current);
      }
    };
  }, []);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (fadeTimerRef.current !== null) {
      window.clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      audio.volume = 0.05;
      await audio.play();
      setIsPlaying(true);

      let vol = 0.05;
      fadeTimerRef.current = window.setInterval(() => {
        vol = Math.min(0.55, vol + 0.06);
        if (audioRef.current) {
          audioRef.current.volume = vol;
        }
        if (vol >= 0.55 && fadeTimerRef.current !== null) {
          window.clearInterval(fadeTimerRef.current);
          fadeTimerRef.current = null;
        }
      }, 65);
    } catch {
      setIsPlaying(false);
    }
  };

  const handleShare = async () => {
    const result = await shareInvitation({
      title: `${weddingConfig.couple.bride.firstName.en} & ${weddingConfig.couple.groom.firstName.en} — ${weddingConfig.demo.brandName}`,
      text: `${weddingConfig.scenes.hero.tagline.en} (${weddingConfig.wedding.dateDisplay.en})`,
    });

    if (result === 'copied' || result === 'shared') {
      setShareFeedback(lang === 'mr' ? 'लिंक कॉपी केली' : result === 'shared' ? 'Shared' : 'Link copied');
      window.setTimeout(() => setShareFeedback(null), 2600);
    }
  };

  const scrollToChapter = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={weddingConfig.audio.src}
        loop
        preload="none"
        aria-label={t(weddingConfig.audio.title)}
      />

      {!hideControls && (
        <>
          {/* Discreet Demo Notice Pill (top-left, hidden on Scene 1 envelope so initial impression stays serene) */}
          {isEnvelopeOpen && weddingConfig.demo.isDemo && (
            <div className="fixed left-3 top-3 z-40 sm:left-6 sm:top-5">
              <button
                type="button"
                onClick={() => setDemoNoticeOpen((prev) => !prev)}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[var(--color-gold)]/55 bg-[var(--color-ivory)]/90 px-3 py-1 text-[11px] font-medium tracking-wider uppercase text-[var(--color-burgundy)] shadow-sm backdrop-blur-md transition hover:border-[var(--color-gold)] hover:bg-[var(--color-ivory)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
                aria-expanded={demoNoticeOpen}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-burgundy)]" aria-hidden="true" />
                <span className="sm:hidden">{lang === 'mr' ? 'नमुना' : 'Demo'}</span>
                <span className="hidden sm:inline">{lang === 'mr' ? 'प्रात्यक्षिक नमुना' : 'Demo Showcase'}</span>
              </button>

              {demoNoticeOpen && (
                <div
                  role="note"
                  className="mt-2 max-w-[270px] rounded-xl border border-[var(--color-gold)]/60 bg-[var(--color-ivory)]/97 p-3.5 text-xs leading-relaxed text-[var(--color-ink)] shadow-xl backdrop-blur-md sm:max-w-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-engraved text-[10px] tracking-[0.16em] uppercase text-[var(--color-burgundy)]">
                      {weddingConfig.demo.brandName}
                    </p>
                    <button
                      type="button"
                      onClick={() => setDemoNoticeOpen(false)}
                      aria-label={lang === 'mr' ? 'सूचना बंद करा' : 'Close notice'}
                      className="rounded-full p-0.5 text-[var(--color-ink)]/70 hover:text-[var(--color-burgundy)]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className="mt-1.5 text-[11.5px] leading-relaxed text-[var(--color-ink)]/85">
                    {t(weddingConfig.demo.disclaimer)}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Floating Minimal Luxury Control Bar (top-right) */}
          <nav
            aria-label={lang === 'mr' ? 'आमंत्रण नियंत्रणे' : 'Invitation controls'}
            data-testid="floating-controls-nav"
            className="fixed right-3 top-3 z-40 flex items-center gap-1.5 rounded-full border border-[var(--color-gold)]/55 bg-[var(--color-burgundy-deep)]/90 px-2 py-1.5 text-[var(--color-ivory)] shadow-lg backdrop-blur-md sm:right-6 sm:top-5 sm:gap-2 sm:px-3"
          >
            {/* Music Play / Pause — Never autoplays; dynamic label without conflicting aria-pressed */}
            <button
              type="button"
              onClick={toggleMusic}
              data-testid="music-toggle"
              aria-label={
                isPlaying
                  ? lang === 'mr'
                    ? 'संगीत थांबवा'
                    : 'Pause background music'
                  : lang === 'mr'
                    ? 'संगीत सुरू करा'
                    : 'Play background music'
              }
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--color-gold)]/35 bg-[var(--color-burgundy)]/70 text-[var(--color-gold-light)] transition hover:border-[var(--color-gold)] hover:bg-[var(--color-burgundy)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)] sm:w-auto sm:gap-1.5 sm:px-2.5"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5 shrink-0" /> : <Play className="h-3.5 w-3.5 shrink-0" />}
              <span className="hidden text-[11px] font-medium tracking-wider uppercase sm:inline">
                {isPlaying ? (lang === 'mr' ? 'थांबवा' : 'Pause') : lang === 'mr' ? 'संगीत' : 'Music'}
              </span>
            </button>

            {/* Language Toggle EN | मराठी */}
            <button
              type="button"
              onClick={toggleLang}
              data-testid="language-toggle"
              aria-label={lang === 'en' ? 'Switch language to Marathi' : 'Switch language to English'}
              className="inline-flex h-8 items-center gap-1 rounded-full border border-[var(--color-gold)]/35 bg-transparent px-2.5 text-[11px] font-medium tracking-wider text-[var(--color-ivory)] transition hover:border-[var(--color-gold)] hover:bg-[var(--color-burgundy)]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
            >
              <Globe className="h-3.5 w-3.5 text-[var(--color-gold-light)]" aria-hidden="true" />
              <span>{lang === 'en' ? 'मराठी' : 'EN'}</span>
            </button>

            {/* Share / Copy Link */}
            {isEnvelopeOpen && (
              <button
                type="button"
                onClick={handleShare}
                data-testid="share-button"
                aria-label={lang === 'mr' ? 'निमंत्रण शेअर करा' : 'Share or copy invitation link'}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--color-gold)]/35 text-[var(--color-gold-light)] transition hover:border-[var(--color-gold)] hover:bg-[var(--color-burgundy)]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
              >
                {shareFeedback ? <Check className="h-3.5 w-3.5" /> : <Share2 className="h-3.5 w-3.5" />}
              </button>
            )}

            {/* Minimal Chapter Navigator */}
            {isEnvelopeOpen && (
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                data-testid="chapter-menu-toggle"
                aria-expanded={menuOpen}
                aria-label={lang === 'mr' ? 'विभाग सूची उघडा' : 'Open chapter navigation'}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--color-gold)]/35 text-[var(--color-gold-light)] transition hover:border-[var(--color-gold)] hover:bg-[var(--color-burgundy)]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
              >
                {menuOpen ? <X className="h-3.5 w-3.5" /> : <Compass className="h-3.5 w-3.5" />}
              </button>
            )}
          </nav>

          {/* Polite status feedback for link copy / share */}
          <div className="pointer-events-none fixed right-4 top-16 z-40 sm:right-6" role="status" aria-live="polite">
            {shareFeedback && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-gold)]/60 bg-[var(--color-ivory)] px-3 py-1 text-xs font-medium text-[var(--color-burgundy)] shadow-md">
                <Check className="h-3 w-3" aria-hidden="true" />
                {shareFeedback}
              </span>
            )}
          </div>

          {/* Chapter Drawer */}
          {isEnvelopeOpen && menuOpen && (
            <div
              role="region"
              aria-label={lang === 'mr' ? 'निमंत्रण अध्याय' : 'Invitation Chapters'}
              className="fixed right-3 top-14 z-40 w-60 rounded-2xl border border-[var(--color-gold)]/55 bg-[var(--color-burgundy-deep)]/96 p-3 text-[var(--color-ivory)] shadow-2xl backdrop-blur-lg sm:right-6 sm:top-16"
            >
              <p className="px-2 pb-2 font-engraved text-[10px] tracking-[0.2em] uppercase text-[var(--color-gold-light)] border-b border-[var(--color-gold)]/25">
                {weddingConfig.couple.bride.firstName.en} &amp; {weddingConfig.couple.groom.firstName.en}
              </p>
              <ul className="mt-2 space-y-0.5">
                {CHAPTERS.map((chapter) => (
                  <li key={chapter.id}>
                    <button
                      type="button"
                      onClick={() => scrollToChapter(chapter.id)}
                      className="w-full rounded-lg px-2.5 py-1.5 text-left text-xs tracking-wide text-[var(--color-ivory)]/90 transition hover:bg-[var(--color-burgundy)] hover:text-[var(--color-gold-light)] focus-visible:outline-2 focus-visible:outline-[var(--color-gold)]"
                    >
                      {t(chapter.label)}
                    </button>
                  </li>
                ))}
              </ul>
              <div className="mt-2 border-t border-[var(--color-gold)]/25 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onReplayEnvelope();
                  }}
                  className="inline-flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs text-[var(--color-gold-light)] transition hover:bg-[var(--color-burgundy)] focus-visible:outline-2 focus-visible:outline-[var(--color-gold)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === 'mr' ? 'लिफाफा पुन्हा पहा' : 'Replay Envelope'}</span>
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </>
  );
}
