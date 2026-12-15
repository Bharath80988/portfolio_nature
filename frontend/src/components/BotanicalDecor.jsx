export function BotanicalCorner({ side = 'right', variant = 'rose', className = '' }) {
  const isLeft = side === 'left';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute z-0 opacity-30 md:opacity-40 ${
        isLeft ? 'left-0' : 'right-0'
      } ${className}`}
    >
      <svg
        viewBox="0 0 240 240"
        className={`w-44 h-44 md:w-64 md:h-64 animate-leaf-sway will-change-transform ${
          isLeft ? '' : '-scale-x-100'
        }`}
        fill="none"
      >
        {/* Soft warm sunlit aura behind plant */}
        <circle cx="88" cy="148" r="76" fill="url(#meadowAura)" />

        {/* Meadow stems & fern leaves */}
        <path
          d="M24 232 C38 175, 62 128, 118 72"
          stroke="#2B5E2C"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M16 234 C54 196, 98 168, 156 142"
          stroke="#437742"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M48 182 C26 168, 22 146, 36 132 C50 144, 56 164, 48 182 Z"
          fill="#2B5E2C"
          fillOpacity="0.28"
        />
        <path
          d="M74 148 C54 128, 56 106, 72 94 C86 112, 86 132, 74 148 Z"
          fill="#437742"
          fillOpacity="0.32"
        />
        <path
          d="M96 168 C118 150, 142 152, 154 168 C134 178, 112 178, 96 168 Z"
          fill="#2B5E2C"
          fillOpacity="0.25"
        />
        <path
          d="M116 124 C138 108, 162 112, 174 128 C154 138, 132 136, 116 124 Z"
          fill="#437742"
          fillOpacity="0.25"
        />

        {/* Stylized Rose Blossom */}
        {variant === 'rose' && (
          <g className="animate-rose-bloom" style={{ transformOrigin: '122px 68px' }}>
            <circle cx="122" cy="68" r="26" fill="#FD6C76" fillOpacity="0.24" />
            <path
              d="M122 44 C136 44, 146 56, 144 70 C142 82, 130 90, 118 88 C106 86, 98 74, 102 62 C106 50, 112 44, 122 44 Z"
              fill="#AC303E"
              fillOpacity="0.45"
            />
            <path
              d="M122 52 C131 52, 137 60, 135 69 C133 77, 125 81, 117 79 C110 77, 106 69, 109 61 C111 55, 116 52, 122 52 Z"
              fill="#FD6C76"
              fillOpacity="0.65"
            />
            <circle cx="121" cy="66" r="6" fill="#6D0018" fillOpacity="0.55" />
          </g>
        )}

        {/* Secondary Rosebud */}
        <g className="animate-rose-bloom" style={{ transformOrigin: '158px 140px' }}>
          <path
            d="M158 128 C166 128, 172 135, 170 144 C168 151, 160 155, 153 152 C147 149, 145 141, 148 135 C151 130, 154 128, 158 128 Z"
            fill="#AC303E"
            fillOpacity="0.45"
          />
          <circle cx="158" cy="140" r="4" fill="#FFECC8" fillOpacity="0.7" />
        </g>

        <defs>
          <radialGradient id="meadowAura" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(88 148) rotate(90) scale(76)">
            <stop stopColor="#FFECC8" stopOpacity="0.7" />
            <stop offset="1" stopColor="#FFF8F2" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
}

export function RoseDivider() {
  return (
    <div aria-hidden="true" className="w-full max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-2 flex items-center gap-4 opacity-70">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-light-outline-variant to-light-primary/40" />
      <svg viewBox="0 0 64 24" className="w-16 h-6 shrink-0" fill="none">
        <path d="M4 12 C14 12, 20 8, 26 12 C20 16, 14 12, 4 12 Z" fill="#2B5E2C" fillOpacity="0.45" />
        <path d="M60 12 C50 12, 44 8, 38 12 C44 16, 50 12, 60 12 Z" fill="#2B5E2C" fillOpacity="0.45" />
        <circle cx="32" cy="12" r="5.5" fill="#AC303E" fillOpacity="0.65" />
        <circle cx="32" cy="12" r="2.2" fill="#FFECC8" />
      </svg>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-light-outline-variant to-light-primary/40" />
    </div>
  );
}
