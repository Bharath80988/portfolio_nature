import { motion } from 'motion/react';

export default function HeroSceneSvg() {
  return (
    <svg viewBox="0 0 760 520" className="w-full h-auto rounded-2xl border border-hairline bg-surface" aria-hidden="true">
      <defs>
        <linearGradient id="skyWash" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4A89B8" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#F6F4EE" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="760" height="520" fill="url(#skyWash)" />

      {/* Distant Mountain Range */}
      <motion.path
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        d="M0 355 L145 185 L285 300 L445 130 L615 280 L760 195 L760 520 L0 520 Z"
        fill="#4A89B8"
        opacity="0.22"
      />
      <path d="M0 390 L215 245 L380 355 L545 215 L760 340 L760 520 L0 520 Z" fill="#2E7D32" opacity="0.20" />

      {/* Indian Temple Gopuram on Ridge + Kolam Accent */}
      <g transform="translate(110, 224)" fill="#C85A32" opacity="0.65">
        <rect x="6" y="34" width="32" height="28" />
        <polygon points="8,34 36,34 31,18 13,18" />
        <polygon points="13,18 31,18 26,6 18,6" />
        <rect x="20" y="1" width="4" height="5" />
      </g>

      {/* Flying Birds Across Mountain Sky */}
      <motion.g
        animate={{ x: [0, 36, 0], y: [0, -10, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        stroke="#1A261D"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      >
        <path d="M220 118 Q228 108 236 118 Q244 108 252 118" />
        <path d="M278 144 Q285 136 292 144 Q299 136 306 144" />
        <path d="M465 92 Q473 83 481 92 Q489 83 497 92" />
        <path d="M518 118 Q524 111 530 118 Q536 111 542 118" />
      </motion.g>

      {/* Meadow & Kolam Corner Motif */}
      <path d="M0 402 Q360 365 760 405 L760 520 L0 520 Z" fill="#2E7D32" opacity="0.22" />
      <g transform="translate(76, 444)" stroke="#C85A32" strokeWidth="1.6" fill="none" opacity="0.75">
        <path d="M0 16 L16 0 L32 16 L16 32 Z" />
        <circle cx="16" cy="16" r="3" fill="#C85A32" />
      </g>

      {/* Character Holding Laptop in Hand (Strictly NO Headphones / Earbuds) */}
      <g transform="translate(430, 232)">
        <ellipse cx="88" cy="198" rx="74" ry="11" fill="#1A261D" opacity="0.14" />
        <path d="M52 180 Q88 160 126 180 Q108 195 68 193 Z" fill="#1A261D" />
        <path d="M62 86 Q88 76 114 86 L120 168 L56 168 Z" fill="#2E7D32" />
        <circle cx="88" cy="52" r="23" fill="#C85A32" />
        <path d="M65 50 C64 26 88 18 106 29 C114 36 112 52 108 54 C97 42 78 42 65 50 Z" fill="#1A261D" />
        <path d="M60 105 L34 128 L52 142" stroke="#C85A32" strokeWidth="11" strokeLinecap="round" fill="none" />
        <path d="M116 105 L132 132 L112 142" stroke="#C85A32" strokeWidth="11" strokeLinecap="round" fill="none" />
        <polygon points="48,116 108,108 102,146 44,148" fill="#1A261D" />
        <polygon points="52,120 103,113 98,142 48,144" fill="#F6F4EE" />
        <rect x="42" y="146" width="64" height="6" rx="3" fill="#4B5E4F" />
      </g>
    </svg>
  );
}
