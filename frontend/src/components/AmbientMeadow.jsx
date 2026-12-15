import { useMemo } from 'react';

const PETAL_COLORS = ['#AC303E', '#FD6C76', '#F37F94', '#CD4954'];

function MeadowBee({ flip = false }) {
  return (
    <svg
      viewBox="0 0 36 28"
      className={`w-6 h-5 md:w-7 md:h-6 drop-shadow-sm ${flip ? '-scale-x-100' : ''}`}
      fill="none"
    >
      {/* Golden pollen glow */}
      <circle cx="18" cy="16" r="11" fill="#FFECC8" fillOpacity="0.35" />
      {/* Fluttering translucent wings */}
      <ellipse
        cx="16"
        cy="8"
        rx="6"
        ry="4.5"
        fill="#FFF8F2"
        fillOpacity="0.82"
        stroke="#C1C9BC"
        strokeWidth="0.7"
        className="animate-wing"
      />
      <ellipse
        cx="21"
        cy="9"
        rx="5"
        ry="3.8"
        fill="#FFF8F2"
        fillOpacity="0.75"
        stroke="#C1C9BC"
        strokeWidth="0.7"
        className="animate-wing"
      />
      {/* Bee body */}
      <ellipse cx="18" cy="16" rx="8" ry="5.5" fill="#DAC75A" />
      {/* Stripes */}
      <path d="M14 11.2 V20.8" stroke="#251A00" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M19 10.6 V21.4" stroke="#251A00" strokeWidth="2.2" strokeLinecap="round" />
      {/* Head */}
      <circle cx="26" cy="15.5" r="3.2" fill="#251A00" />
      {/* Delicate antennae */}
      <path d="M27.5 13 C29 10.5, 31 10, 32 10.5" stroke="#251A00" strokeWidth="1" strokeLinecap="round" />
      <path d="M26 12.5 C27 10, 28.5 9.5, 29.5 10" stroke="#251A00" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

const BEES = [
  { id: 'bee-1', left: '14%', top: '26%', duration: '22s', delay: '-2s', variant: 'a', flip: false },
  { id: 'bee-2', left: '72%', top: '38%', duration: '26s', delay: '-9s', variant: 'b', flip: true },
  { id: 'bee-3', left: '28%', top: '68%', duration: '24s', delay: '-14s', variant: 'a', flip: false },
  { id: 'bee-4', left: '82%', top: '76%', duration: '28s', delay: '-5s', variant: 'b', flip: true },
];

export default function AmbientMeadow({
  petalCount = 14,
  includeMotes = true,
  includeBees = true,
  className = 'absolute inset-0',
}) {
  const petals = useMemo(
    () =>
      Array.from({ length: petalCount }, (_, i) => ({
        id: i,
        left: `${(i * 8.5 + (i % 3) * 4) % 94}%`,
        duration: `${13 + (i % 5) * 2.5}s`,
        delay: `${-(i * 1.6)}s`,
        size: 10 + (i % 4) * 3,
        color: PETAL_COLORS[i % PETAL_COLORS.length],
      })),
    [petalCount]
  );

  const motes = useMemo(
    () =>
      includeMotes
        ? Array.from({ length: 18 }, (_, j) => ({
            id: j,
            left: `${5 + ((j * 6.8) % 90)}%`,
            top: `${12 + ((j * 11.3) % 78)}%`,
            duration: `${5 + (j % 4) * 1.5}s`,
            delay: `${-(j * 0.8)}s`,
            size: 4 + (j % 3) * 2,
          }))
        : [],
    [includeMotes]
  );

  return (
    <div className={`${className} overflow-hidden pointer-events-none z-0`} aria-hidden="true">
      {/* Subtle cinematic warm film vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(255,248,242,0) 58%, rgba(248,224,174,0.22) 100%)',
        }}
      />

      {/* Soft cinematic bokeh orbs */}
      <div
        className="animate-glow-pulse absolute top-1/4 left-12 w-72 h-72 rounded-full blur-3xl opacity-30"
        style={{ background: 'radial-gradient(circle, #FFECC8 0%, transparent 70%)' }}
      />
      <div
        className="animate-glow-pulse absolute bottom-1/4 right-16 w-80 h-80 rounded-full blur-3xl opacity-25"
        style={{ animationDelay: '-4s', background: 'radial-gradient(circle, #FD6C76 0%, transparent 72%)' }}
      />

      {/* Floating Rose Petals */}
      {petals.map((p) => (
        <span
          key={`petal-${p.id}`}
          className="animate-petal absolute top-0 rounded-tl-full rounded-br-full pointer-events-none will-change-transform"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${Math.round(p.size * 0.72)}px`,
            backgroundColor: p.color,
            opacity: 0.72,
            '--petal-duration': p.duration,
            '--petal-delay': p.delay,
          }}
        />
      ))}

      {/* Sunlit Golden Motes */}
      {motes.map((m) => (
        <span
          key={`mote-${m.id}`}
          className="animate-mote absolute rounded-full pointer-events-none will-change-transform"
          style={{
            left: m.left,
            top: m.top,
            width: `${m.size}px`,
            height: `${m.size}px`,
            backgroundColor: '#FFECC8',
            boxShadow: '0 0 12px 3px rgba(255, 236, 200, 0.85)',
            '--mote-duration': m.duration,
            '--mote-delay': m.delay,
          }}
        />
      ))}

      {/* Gentle Meadow Bees */}
      {includeBees &&
        BEES.map((bee) => (
          <div
            key={bee.id}
            className={`${
              bee.variant === 'a' ? 'animate-bee-a' : 'animate-bee-b'
            } absolute pointer-events-none will-change-transform`}
            style={{
              left: bee.left,
              top: bee.top,
              '--bee-duration': bee.duration,
              '--bee-delay': bee.delay,
            }}
          >
            <MeadowBee flip={bee.flip} />
          </div>
        ))}
    </div>
  );
}
