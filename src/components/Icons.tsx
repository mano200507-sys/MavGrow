import React from 'react';

export function MavGrowLogoMark({
  className = 'w-10 h-10',
  gradientId = 'mavLogoGrad',
}: {
  className?: string;
  gradientId?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={`${gradientId}-bg`}
          x1="4"
          y1="2"
          x2="40"
          y2="42"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#0E2548" />
          <stop offset="55%" stopColor="#07152C" />
          <stop offset="100%" stopColor="#030A17" />
        </linearGradient>
        <linearGradient
          id={`${gradientId}-border`}
          x1="2"
          y1="42"
          x2="42"
          y2="2"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.45" />
          <stop offset="55%" stopColor="#00D4FF" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#22FF88" stopOpacity="0.85" />
        </linearGradient>
        <radialGradient
          id={`${gradientId}-glow`}
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(33 11) rotate(135) scale(20)"
        >
          <stop offset="0%" stopColor="#22FF88" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#22FF88" stopOpacity="0" />
        </radialGradient>
        <linearGradient
          id={`${gradientId}-left`}
          x1="10"
          y1="33"
          x2="22"
          y2="14"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#00B8FF" />
          <stop offset="100%" stopColor="#48F0E8" />
        </linearGradient>
        <linearGradient
          id={`${gradientId}-surge`}
          x1="20"
          y1="27"
          x2="35"
          y2="10"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#00E5B0" />
          <stop offset="60%" stopColor="#22FF88" />
          <stop offset="100%" stopColor="#9DFFD0" />
        </linearGradient>
        <linearGradient
          id={`${gradientId}-pillar`}
          x1="33.5"
          y1="25"
          x2="33.5"
          y2="33"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#1CE888" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#00B8FF" stopOpacity="0.55" />
        </linearGradient>
      </defs>

      {/* Sculpted dark navy squircle container with subtle rim sheen */}
      <rect
        x="1.25"
        y="1.25"
        width="41.5"
        height="41.5"
        rx="11.5"
        fill={`url(#${gradientId}-bg)`}
        stroke={`url(#${gradientId}-border)`}
        strokeWidth="1.25"
      />
      <rect
        x="2"
        y="2"
        width="40"
        height="40"
        rx="10.75"
        fill={`url(#${gradientId}-glow)`}
      />

      {/* Right base anchor pillar of the geometric M */}
      <path
        d="M33.5 25.75V32"
        stroke={`url(#${gradientId}-pillar)`}
        strokeWidth="4.2"
        strokeLinecap="round"
      />

      {/* Left vertical stem and center valley of the M */}
      <path
        d="M10.5 32V14.25L20.75 25"
        stroke={`url(#${gradientId}-left)`}
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Subtle dark shadow under the rising growth diagonal for ribbon depth */}
      <path
        d="M20.75 25L33.25 12"
        stroke="#040C1B"
        strokeOpacity="0.65"
        strokeWidth="6.8"
        strokeLinecap="round"
      />

      {/* Rising growth diagonal surging out into an upward arrow */}
      <path
        d="M20.75 25L33.25 12"
        stroke={`url(#${gradientId}-surge)`}
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M26 12H33.5V19.5"
        stroke={`url(#${gradientId}-surge)`}
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MavGrowWordmark({
  size = 'md',
}: {
  size?: 'sm' | 'md';
}) {
  return (
    <span
      className={`font-extrabold tracking-[-0.035em] leading-none whitespace-nowrap select-none ${
        size === 'sm' ? 'text-[1.3rem]' : 'text-[1.45rem] sm:text-[1.55rem]'
      }`}
    >
      <span className="text-slate-900 dark:text-white">Mav</span>
      <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-sky-600 dark:from-[#22FF88] dark:via-[#5CFFB0] dark:to-[#00E5CC] bg-clip-text text-transparent dark:drop-shadow-[0_0_14px_rgba(34,255,136,0.35)]">
        Grow
      </span>
    </span>
  );
}

export function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.95L0 24l6.3-1.65a11.86 11.86 0 0 0 5.75 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.46-8.42ZM12.06 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.85 9.85 0 0 1-1.52-5.25c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7.01c0 5.46-4.45 9.87-9.9 9.87Zm5.43-7.41c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

export function InstagramIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function LinkedInIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export function FacebookIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
    </svg>
  );
}

export function GopuramMiniIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M6 21L8 14L10 8L12 3L14 8L16 14L18 21H6Z" strokeLinejoin="round" />
      <line x1="8" y1="15" x2="16" y2="15" />
      <line x1="9.5" y1="10.5" x2="14.5" y2="10.5" />
    </svg>
  );
}

export function GopuramHorizonSilhouette({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 240 240" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="gopuramGlow" x1="120" y1="20" x2="120" y2="230" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22FF88" />
          <stop offset="100%" stopColor="#00D4FF" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      <path
        d="M88 230 L96 185 L104 148 L112 112 L120 74 L128 112 L136 148 L144 185 L152 230 Z"
        stroke="url(#gopuramGlow)"
        strokeWidth="1.6"
        fill="rgba(34,255,136,0.05)"
      />
      <line x1="94" y1="192" x2="146" y2="192" stroke="#22FF88" strokeWidth="1.2" opacity="0.7" />
      <line x1="100" y1="162" x2="140" y2="162" stroke="#22FF88" strokeWidth="1.2" opacity="0.7" />
      <line x1="106" y1="132" x2="134" y2="132" stroke="#22FF88" strokeWidth="1.2" opacity="0.7" />
      <line x1="112" y1="104" x2="128" y2="104" stroke="#22FF88" strokeWidth="1.2" opacity="0.7" />
      <circle cx="120" cy="68" r="3.5" fill="#22FF88" />
      <circle cx="114" cy="72" r="2" fill="#00D4FF" />
      <circle cx="126" cy="72" r="2" fill="#00D4FF" />
    </svg>
  );
}
