'use client';

import React, { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export function PaithaniDivider({
  className = '',
  tone = 'gold',
}: {
  className?: string;
  tone?: 'gold' | 'burgundy' | 'ivory';
}) {
  const strokeColor =
    tone === 'ivory'
      ? 'rgba(250, 245, 233, 0.72)'
      : tone === 'burgundy'
        ? 'rgba(101, 13, 36, 0.55)'
        : 'rgba(185, 151, 91, 0.85)';

  return (
    <div className={`flex items-center justify-center gap-3 select-none ${className}`} aria-hidden="true">
      <span className="h-px w-12 sm:w-20 bg-current opacity-35" style={{ color: strokeColor }} />
      <svg
        width="108"
        height="22"
        viewBox="0 0 108 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M4 11H38M70 11H104"
          stroke={strokeColor}
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        <path
          d="M54 3L62 11L54 19L46 11L54 3Z"
          stroke={strokeColor}
          strokeWidth="1"
          fill="none"
        />
        <circle cx="54" cy="11" r="2.2" fill={strokeColor} />
        <path
          d="M42 11C42 8.5 44.5 7 46 11C44.5 15 42 13.5 42 11Z"
          stroke={strokeColor}
          strokeWidth="0.85"
        />
        <path
          d="M66 11C66 8.5 63.5 7 62 11C63.5 15 66 13.5 66 11Z"
          stroke={strokeColor}
          strokeWidth="0.85"
        />
        <circle cx="34" cy="11" r="1.3" fill={strokeColor} />
        <circle cx="74" cy="11" r="1.3" fill={strokeColor} />
      </svg>
      <span className="h-px w-12 sm:w-20 bg-current opacity-35" style={{ color: strokeColor }} />
    </div>
  );
}

export function SamaiLamp({ className = '' }: { className?: string }) {
  const gradId = useId();
  return (
    <div className={`relative flex flex-col items-center select-none ${className}`} aria-hidden="true">
      {/* Subtle warm radial flame aura */}
      <div
        className="animate-samai-glow -mb-2 h-8 w-8 rounded-full blur-md"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 224, 150, 0.85) 0%, rgba(185, 151, 91, 0.35) 55%, transparent 75%)',
        }}
      />
      <svg
        width="38"
        height="88"
        viewBox="0 0 38 88"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="38" y2="88" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D4AF63" />
            <stop offset="48%" stopColor="#8F6B2B" />
            <stop offset="100%" stopColor="#4F3710" />
          </linearGradient>
        </defs>
        {/* Flame */}
        <path
          className="animate-samai-glow"
          d="M19 4C19 4 23.2 10.5 23.2 14C23.2 16.5 21.3 18.2 19 18.2C16.7 18.2 14.8 16.5 14.8 14C14.8 10.5 19 4 19 4Z"
          fill="#F5A623"
        />
        <path
          d="M19 8.5C19 8.5 21.3 12.2 21.3 14.4C21.3 15.8 20.3 16.8 19 16.8C17.7 16.8 16.7 15.8 16.7 14.4C16.7 12.2 19 8.5 19 8.5Z"
          fill="#FFF3C4"
        />
        {/* Oil Dish */}
        <path
          d="M6 21.5C10 25.5 28 25.5 32 21.5L26.5 26.8H11.5L6 21.5Z"
          fill={`url(#${gradId})`}
        />
        <ellipse cx="19" cy="21.5" rx="13" ry="1.8" stroke="#E8D8B8" strokeWidth="0.8" fill={`url(#${gradId})`} />
        {/* Finial + Stem */}
        <path
          d="M17.5 26.8H20.5L20.1 40L22.5 43.5L20 47V64L22.5 68L20.3 71.5H17.7L15.5 68L18 64V47L15.5 43.5L17.9 40L17.5 26.8Z"
          fill={`url(#${gradId})`}
        />
        {/* Tiered Pedestal Base */}
        <path
          d="M11 76C11 73.2 14.6 71.5 19 71.5C23.4 71.5 27 73.2 27 76L31.5 82.5H6.5L11 76Z"
          fill={`url(#${gradId})`}
        />
        <rect x="4" y="82.5" width="30" height="3.5" rx="1.5" fill={`url(#${gradId})`} />
      </svg>
    </div>
  );
}

export function MehrabArchFrame({
  children,
  className = '',
  strokeColor = '#B9975B',
}: {
  children: React.ReactNode;
  className?: string;
  strokeColor?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      {/* Clipped Image Container */}
      <div className="maratha-arch-clip relative h-full w-full overflow-hidden bg-[var(--color-champagne)]/30 shadow-lg">
        {children}
      </div>
      {/* Precision Gold Mehrab Arch Hairline Overlay */}
      <svg
        viewBox="0 0 360 460"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M8 452V124C14 98 30 78 56 68C78 58 98 42 118 28C144 14 166 10 180 6C194 10 216 14 242 28C262 42 282 58 304 68C330 78 346 98 352 124V452H8Z"
          stroke={strokeColor}
          strokeWidth="1.4"
          strokeOpacity="0.88"
        />
        <path
          d="M15 445V129C20 105 34 87 58 77C80 68 99 52 120 38C145 24 167 20 180 16C193 20 215 24 240 38C261 52 280 68 302 77C326 87 340 105 345 129V445H15Z"
          stroke={strokeColor}
          strokeWidth="0.7"
          strokeOpacity="0.45"
        />
      </svg>
    </div>
  );
}

export function RoyalMonogram({
  initials = ['S', 'A'],
  size = 112,
  tone = 'gold',
  animate = false,
  className = '',
}: {
  initials?: [string, string];
  size?: number;
  tone?: 'gold' | 'ivory' | 'burgundy';
  animate?: boolean;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const shouldDraw = animate && !prefersReduced;
  const stroke =
    tone === 'ivory'
      ? '#FAF5E9'
      : tone === 'burgundy'
        ? '#650D24'
        : '#B9975B';
  const accent = tone === 'ivory' ? '#E8D8B8' : '#D5B883';

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
      aria-label={`${initials[0]} and ${initials[1]} Royal Monogram`}
    >
      <svg
        viewBox="0 0 140 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        aria-hidden="true"
      >
        {/* Outer Scalloped Wreath Ring */}
        <motion.circle
          cx="70"
          cy="70"
          r="62"
          stroke={stroke}
          strokeWidth="1.15"
          strokeOpacity="0.82"
          initial={shouldDraw ? { pathLength: 0, opacity: 0 } : false}
          whileInView={shouldDraw ? { pathLength: 1, opacity: 0.82 } : undefined}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
        />
        <motion.circle
          cx="70"
          cy="70"
          r="55"
          stroke={accent}
          strokeWidth="0.7"
          strokeDasharray="2.5 3.5"
          strokeOpacity="0.7"
          initial={shouldDraw ? { opacity: 0 } : false}
          whileInView={shouldDraw ? { opacity: 0.7 } : undefined}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.0, delay: 0.35 }}
        />
        {/* Crown Lotus Motif at Top */}
        <path
          d="M70 11L73.5 18.5L70 23L66.5 18.5L70 11Z"
          stroke={stroke}
          strokeWidth="1"
          fill={accent}
          fillOpacity="0.28"
        />
        <path
          d="M61 17C64.5 17 66.5 20.5 70 23C73.5 20.5 75.5 17 79 17"
          stroke={stroke}
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        {/* Bottom Lotus Anchor */}
        <circle cx="70" cy="125" r="2.1" fill={stroke} />
        <path d="M58 124C63 121.5 77 121.5 82 124" stroke={stroke} strokeWidth="0.8" />
      </svg>

      {/* Engraved Monogram Typography Overlay */}
      <div
        className="absolute inset-0 flex items-center justify-center font-engraved tracking-wider"
        style={{ color: stroke }}
      >
        <span className="text-[1.45em] leading-none font-medium" style={{ fontSize: size * 0.25 }}>
          {initials[0]}
        </span>
        <span
          className="mx-1 font-display italic opacity-85"
          style={{ fontSize: size * 0.17, color: accent }}
        >
          &amp;
        </span>
        <span className="text-[1.45em] leading-none font-medium" style={{ fontSize: size * 0.25 }}>
          {initials[1]}
        </span>
      </div>
    </div>
  );
}
