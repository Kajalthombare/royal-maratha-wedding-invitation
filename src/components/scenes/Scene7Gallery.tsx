'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { weddingConfig } from '@/config/wedding.config';
import { useLanguage } from '@/lib/i18n';
import { PaithaniDivider } from '@/components/Ornaments';

export function Scene7Gallery() {
  const { lang, t } = useLanguage();
  const photos = weddingConfig.gallery;

  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Mobile carousel state
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [liveStatus, setLiveStatus] = useState('');
  const settledSlideRef = useRef(0);
  const pendingTargetRef = useRef<number | null>(null);

  // Native <dialog> lightbox state
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const getNearestSlideIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;
    const slides = Array.from(track.children) as HTMLElement[];
    if (slides.length === 0) return 0;

    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    let bestIdx = 0;
    let bestDist = Infinity;

    slides.forEach((slide, idx) => {
      const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
      const dist = Math.abs(slideCenter - trackCenter);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });
    return bestIdx;
  }, []);

  const scrollToSlide = useCallback((targetIndex: number) => {
    const track = trackRef.current;
    if (!track) return;
    const wrapped = ((targetIndex % photos.length) + photos.length) % photos.length;
    const slides = Array.from(track.children) as HTMLElement[];
    const targetSlide = slides[wrapped];
    if (!targetSlide) return;

    pendingTargetRef.current = wrapped;
    setActiveSlide(wrapped);

    const delta =
      targetSlide.offsetLeft - track.scrollLeft - (track.clientWidth - targetSlide.offsetWidth) / 2;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollBy({ left: delta, behavior: reduced ? 'auto' : 'smooth' });
  }, [photos.length]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId = 0;
    let fallbackTimer = 0;

    const handleSettled = () => {
      const settled = getNearestSlideIndex();
      pendingTargetRef.current = null;
      setActiveSlide(settled);

      if (settled !== settledSlideRef.current) {
        settledSlideRef.current = settled;
        setLiveStatus(
          lang === 'mr'
            ? `छायाचित्र ${settled + 1} पैकी ${photos.length}`
            : `Slide ${settled + 1} of ${photos.length}`,
        );
      }
    };

    const hasScrollEnd = 'onscrollend' in window;

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          if (pendingTargetRef.current === null) {
            setActiveSlide(getNearestSlideIndex());
          }
        });
      }

      if (!hasScrollEnd) {
        window.clearTimeout(fallbackTimer);
        fallbackTimer = window.setTimeout(handleSettled, 130);
      }
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    if (hasScrollEnd) {
      track.addEventListener('scrollend', handleSettled);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(fallbackTimer);
      track.removeEventListener('scroll', onScroll);
      if (hasScrollEnd) {
        track.removeEventListener('scrollend', handleSettled);
      }
    };
  }, [getNearestSlideIndex, lang, photos.length]);

  // Open native modal lightbox
  const openLightbox = (idx: number) => {
    setLightboxIdx(idx);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeLightbox = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
    setLightboxIdx(null);
  };

  const stepLightbox = useCallback(
    (delta: number) => {
      setLightboxIdx((prev) => {
        if (prev === null) return 0;
        return (prev + delta + photos.length) % photos.length;
      });
    },
    [photos.length],
  );

  // Safari light-dismiss fallback when closedby is unsupported + clean close listener + ArrowLeft/Right
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onClose = () => {
      dialog.returnValue = '';
      setLightboxIdx(null);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (!dialog.open) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepLightbox(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepLightbox(-1);
      }
    };

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener('close', onClose);
    dialog.addEventListener('keydown', onKeyDown);

    const needsFallback = !('closedBy' in HTMLDialogElement.prototype);
    if (needsFallback) {
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
    }

    return () => {
      dialog.removeEventListener('close', onClose);
      dialog.removeEventListener('keydown', onKeyDown);
      if (needsFallback) {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      }
    };
  }, [stepLightbox]);

  const activePhoto = lightboxIdx !== null ? photos[lightboxIdx] : null;

  return (
    <section
      id="scene-gallery"
      aria-labelledby="gallery-heading"
      className="cotton-paper-surface relative overflow-hidden border-t border-[var(--color-gold)]/30 px-4 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-engraved text-[11px] tracking-[0.28em] uppercase text-[var(--color-gold)] sm:text-xs">
            {lang === 'mr' ? 'आठवणींचा अल्बम' : 'Editorial Wedding Album'}
          </p>
          <h2
            id="gallery-heading"
            className="fluid-section-title mt-2 font-display font-medium text-[var(--color-burgundy)]"
          >
            {lang === 'mr' ? 'अविस्मरणीय क्षण' : 'Moments Captured in Grace'}
          </h2>
          <PaithaniDivider className="mt-4" />
        </div>

        {/* MOBILE: Native CSS Scroll-Snap Swipeable Polaroid Carousel */}
        {!isDesktop && (
        <section
          aria-roledescription="carousel"
          aria-label={lang === 'mr' ? 'विवाह छायाचित्रे' : 'Wedding photo album'}
          className="relative mt-10"
        >
          {/* Previous & Next Controls placed before track in DOM order */}
          <div className="mb-3 flex items-center justify-between px-1">
            <span className="font-engraved text-[11px] tracking-[0.2em] text-[var(--color-burgundy)]">
              {String(activeSlide + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollToSlide(activeSlide - 1)}
                data-testid="gallery-carousel-prev"
                aria-label={lang === 'mr' ? 'मागील छायाचित्र' : 'Previous photo slide'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-burgundy)]/35 bg-[var(--color-ivory)] text-[var(--color-burgundy)] shadow-sm transition hover:bg-[var(--color-champagne)]/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSlide(activeSlide + 1)}
                data-testid="gallery-carousel-next"
                aria-label={lang === 'mr' ? 'पुढील छायाचित्र' : 'Next photo slide'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-burgundy)]/35 bg-[var(--color-ivory)] text-[var(--color-burgundy)] shadow-sm transition hover:bg-[var(--color-champagne)]/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={trackRef}
            tabIndex={0}
            role="group"
            aria-label={lang === 'mr' ? 'छायाचित्र पट्टी' : 'Photo slides'}
            className="gallery-carousel-track pb-4 pt-2"
          >
            {photos.map((photo, idx) => (
              <div
                key={photo.id}
                role="group"
                aria-roledescription="slide"
                aria-label={
                  lang === 'mr'
                    ? `${photos.length} पैकी ${idx + 1}`
                    : `${idx + 1} of ${photos.length}`
                }
                className="gallery-carousel-slide"
              >
                <button
                  type="button"
                  onClick={() => openLightbox(idx)}
                  aria-label={`${t(photo.caption)} — ${lang === 'mr' ? 'मोठ्या आकारात पहा' : 'Open full-screen view'}`}
                  className="w-full rounded-sm border border-[var(--color-gold)]/45 bg-white p-3 pb-5 text-left shadow-[0_14px_32px_-12px_rgba(43,23,27,0.32)] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
                >
                  <div className="aspect-[4/4.6] w-full overflow-hidden bg-[var(--color-champagne)]/25">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photo.src}
                      alt={t(photo.alt)}
                      loading="lazy"
                      fetchPriority={idx > 0 ? 'low' : undefined}
                      className="h-full w-full object-cover object-[50%_22%]"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-2 px-1">
                    <p className="font-display text-lg italic text-[var(--color-burgundy)]">
                      {t(photo.caption)}
                    </p>
                    <Expand className="h-3.5 w-3.5 shrink-0 text-[var(--color-gold)]" aria-hidden="true" />
                  </div>
                </button>
              </div>
            ))}
          </div>

          {/* Polite status region announced after scroll settles */}
          <p className="visually-hidden" role="status" aria-live="polite">
            {liveStatus}
          </p>

          {/* Accessible >=24x24px marker buttons using shape/outline + color */}
          <nav
            aria-label={lang === 'mr' ? 'छायाचित्र निवडा' : 'Choose a gallery photo'}
            className="mt-2 flex items-center justify-center gap-1"
          >
            {photos.map((photo, idx) => {
              const isCurrent = idx === activeSlide;
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  aria-current={isCurrent ? 'true' : undefined}
                  aria-label={
                    lang === 'mr'
                      ? `छायाचित्र ${idx + 1} पहा: ${photo.caption.mr}`
                      : `Go to photo ${idx + 1}: ${photo.caption.en}`
                  }
                  className="inline-flex min-h-[28px] min-w-[28px] items-center justify-center p-1 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--color-gold)]"
                >
                  <span
                    className={`block rounded-full transition-all ${
                      isCurrent
                        ? 'h-2.5 w-6 border border-[var(--color-burgundy)] bg-[var(--color-burgundy)]'
                        : 'h-2 w-2 border border-[var(--color-gold)] bg-transparent'
                    }`}
                  />
                </button>
              );
            })}
          </nav>
        </section>
        )}

        {/* DESKTOP: Editorial Polaroid Masonry Layout */}
        {isDesktop && (
        <div className="mt-14 columns-2 gap-7 lg:columns-3">
          {photos.map((photo, idx) => (
            <figure key={photo.id} className="mb-7 break-inside-avoid">
              <button
                type="button"
                onClick={() => openLightbox(idx)}
                data-testid={`gallery-polaroid-${idx}`}
                aria-label={`${t(photo.caption)} — ${lang === 'mr' ? 'मोठ्या आकारात पहा' : 'Open full-screen photo'}`}
                style={{ ['--tilt' as string]: `${photo.tiltDeg}deg` }}
                className="group block w-full cursor-pointer rounded-sm border border-[var(--color-gold)]/45 bg-white p-3.5 pb-5 text-left shadow-[0_18px_36px_-18px_rgba(43,23,27,0.34)] transition duration-500 hover:z-10 hover:-translate-y-1 hover:shadow-2xl motion-safe:rotate-[var(--tilt)] motion-safe:hover:rotate-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-gold)]"
              >
                <div
                  className={`relative w-full overflow-hidden bg-[var(--color-champagne)]/25 ${
                    photo.aspect === 'portrait' ? 'aspect-[3/4]' : 'aspect-[4/3]'
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.src}
                    alt={t(photo.alt)}
                    loading="lazy"
                    className="h-full w-full object-cover object-[50%_20%] transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <figcaption className="mt-3.5 flex items-center justify-between gap-2 px-1">
                  <span className="font-display text-lg italic text-[var(--color-burgundy)]">
                    {t(photo.caption)}
                  </span>
                  <Expand
                    className="h-4 w-4 text-[var(--color-gold)] opacity-60 transition-opacity group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </figcaption>
              </button>
            </figure>
          ))}
        </div>
        )}
      </div>

      {/* Native Accessible <dialog> Lightbox */}
      <dialog
        ref={dialogRef}
        id="wedding-gallery-lightbox"
        aria-labelledby="lightbox-title"
        {...({ closedby: 'any' } as Record<string, string>)}
        className="royal-lightbox w-full"
      >
        {activePhoto && (
          <div className="relative flex w-full flex-col items-center rounded-2xl border border-[var(--color-gold)]/55 bg-[#20050C]/95 p-4 text-[var(--color-ivory)] shadow-2xl sm:p-6">
            <div className="mb-3 flex w-full items-center justify-between gap-4">
              <div>
                <h1
                  id="lightbox-title"
                  className="font-display text-xl italic text-[var(--color-gold-light)] sm:text-2xl"
                >
                  {t(activePhoto.caption)}
                </h1>
                <p className="text-xs tracking-widest uppercase text-[var(--color-champagne)]/75">
                  {String((lightboxIdx ?? 0) + 1)} / {String(photos.length)}
                </p>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                autoFocus
                data-testid="lightbox-close"
                aria-label={lang === 'mr' ? 'गॅलरी बंद करा' : 'Close full-screen photo'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-gold)]/50 bg-[var(--color-burgundy)]/80 text-[var(--color-ivory)] transition hover:bg-[var(--color-burgundy)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative flex max-h-[68dvh] w-full items-center justify-center overflow-hidden rounded-xl bg-black/40">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activePhoto.src}
                alt={t(activePhoto.alt)}
                className="max-h-[68dvh] w-auto max-w-full object-contain"
              />
            </div>

            <div className="mt-4 flex w-full items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => stepLightbox(-1)}
                data-testid="lightbox-prev"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[var(--color-gold)]/50 px-4 py-1.5 text-xs tracking-wider uppercase text-[var(--color-ivory)] transition hover:bg-[var(--color-burgundy)] focus-visible:outline-2 focus-visible:outline-[var(--color-gold)]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>{lang === 'mr' ? 'मागील' : 'Prev'}</span>
              </button>

              <p className="hidden text-center text-xs text-[var(--color-champagne)]/80 sm:block">
                {t(activePhoto.alt)}
              </p>

              <button
                type="button"
                onClick={() => stepLightbox(1)}
                data-testid="lightbox-next"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[var(--color-gold)]/50 px-4 py-1.5 text-xs tracking-wider uppercase text-[var(--color-ivory)] transition hover:bg-[var(--color-burgundy)] focus-visible:outline-2 focus-visible:outline-[var(--color-gold)]"
              >
                <span>{lang === 'mr' ? 'पुढील' : 'Next'}</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
