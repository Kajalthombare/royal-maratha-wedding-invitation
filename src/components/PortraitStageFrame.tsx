'use client';

import React from 'react';

interface PortraitStageFrameProps {
  id: string;
  ariaLabelledBy?: string;
  ariaLabel?: string;
  backdropColor: string;
  backdropImage: string;
  backdropOpacityClass?: string;
  stageClassName?: string;
  children: React.ReactNode;
  footerAction?: React.ReactNode;
}

/**
 * Shared 9:16 portrait presentation stage:
 * - Mobile: full-bleed width up to 460px preserving exact 9:16 vertical composition & gold borders.
 * - Desktop: centered vertical gallery composition floating over rich color-matched silk/wood ambiance.
 */
export function PortraitStageFrame({
  id,
  ariaLabelledBy,
  ariaLabel,
  backdropColor,
  backdropImage,
  backdropOpacityClass = 'opacity-40',
  stageClassName = '',
  children,
  footerAction,
}: PortraitStageFrameProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      aria-label={ariaLabel}
      style={{ backgroundColor: backdropColor }}
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-0 py-4 sm:px-6 sm:py-8"
    >
      {/* Matching ambient blurred artwork backdrop so landscape screens never show bare bars */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={backdropImage}
          alt=""
          className={`h-full w-full scale-110 object-cover object-center blur-2xl select-none ${backdropOpacityClass}`}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at center, transparent 15%, rgba(18, 5, 8, 0.72) 100%)',
          }}
        />
      </div>

      {/* Exact 9:16 Portrait Focal Stage */}
      <div
        className={`portrait-stage-container relative z-10 aspect-[9/16] w-full max-w-[460px] overflow-hidden shadow-[0_28px_80px_rgba(12,3,6,0.65)] sm:rounded-xl sm:border sm:border-[var(--color-gold)]/35 md:w-[min(92vw,calc(88dvh*9/16),540px)] md:max-w-none ${stageClassName}`}
      >
        {children}
      </div>

      {footerAction && <div className="relative z-10 mt-4 sm:mt-5">{footerAction}</div>}
    </section>
  );
}
