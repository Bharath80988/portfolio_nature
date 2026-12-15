import { motion } from 'motion/react';

export default function ItParkSvg({ activeIdx = 0 }) {
  return (
    <svg viewBox="0 0 540 360" className="w-full h-auto rounded-2xl border border-hairline bg-surface" aria-hidden="true">
      {/* Drifting Clouds */}
      <motion.g
        animate={{ x: [0, 22, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        fill="#F4F9F1"
        opacity="0.85"
      >
        <ellipse cx="110" cy="64" rx="46" ry="16" />
        <ellipse cx="380" cy="48" rx="54" ry="18" />
      </motion.g>

      {/* Main IT Park Left & Right Towers Connected by Skybridge */}
      <rect x="44" y="96" width="165" height="214" rx="6" fill="#F4F9F1" stroke="#3B873E" strokeWidth="2" />
      <rect x="209" y="150" width="68" height="24" fill="#C7DBC0" />
      <rect x="209" y="210" width="68" height="24" fill="#C7DBC0" />
      <rect x="277" y="74" width="218" height="236" rx="6" fill="#F4F9F1" stroke="#3B873E" strokeWidth="2" />

      {/* Animated Solar / Window Shimmer on Active Floor */}
      <motion.rect
        x="295"
        y={activeIdx === 0 ? 110 : 185}
        width="182"
        height="48"
        rx="4"
        fill="#D9A436"
        animate={{ opacity: [0.22, 0.55, 0.22] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Architectural Glass Grids */}
      {[114, 168, 222].map((y) => (
        <g key={y} fill="#3B873E" opacity="0.24">
          <rect x="64" y={y} width="125" height="30" rx="3" />
          <rect x="298" y={y} width="176" height="30" rx="3" />
        </g>
      ))}

      {/* Rooftop Garden & Courtyard Palms */}
      <rect x="290" y="64" width="190" height="10" rx="3" fill="#3B873E" />
      <rect x="0" y="310" width="540" height="50" fill="#3B873E" opacity="0.22" />
      <circle cx="244" cy="292" r="22" fill="#3B873E" opacity="0.85" />
      <rect x="241" y="302" width="6" height="22" fill="#C85A32" />
    </svg>
  );
}
