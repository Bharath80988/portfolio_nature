export default function CampusMotifSvg({ variant = 'college' }) {
  return (
    <svg
      viewBox="0 0 400 220"
      className="w-full h-full object-cover bg-light-surface-container-low"
      aria-hidden="true"
    >
      {variant === 'college' ? (
        <g>
          <rect x="0" y="0" width="400" height="220" fill="#FFF2DD" />
          <circle cx="320" cy="48" r="28" fill="#FFECC8" opacity="0.85" />
          <rect
            x="48"
            y="72"
            width="304"
            height="106"
            rx="8"
            fill="#FFF8F2"
            stroke="#2B5E2C"
            strokeWidth="1.8"
          />
          <polygon points="38,72 200,32 362,72" fill="#AC303E" opacity="0.88" />
          {[80, 128, 176, 224, 272].map((x) => (
            <path
              key={x}
              d={`M${x} 178 V116 Q${x + 16} 96 ${x + 32} 116 V178 Z`}
              fill="#2B5E2C"
              opacity="0.2"
            />
          ))}
          <rect x="0" y="178" width="400" height="42" fill="#2B5E2C" opacity="0.18" />
          <circle cx="34" cy="158" r="16" fill="#437742" opacity="0.7" />
          <circle cx="366" cy="158" r="16" fill="#437742" opacity="0.7" />
        </g>
      ) : (
        <g>
          <rect x="0" y="0" width="400" height="220" fill="#FFF2DD" />
          <rect
            x="76"
            y="76"
            width="248"
            height="100"
            rx="8"
            fill="#FFF8F2"
            stroke="#2B5E2C"
            strokeWidth="1.8"
          />
          <polygon points="64,76 200,42 336,76" fill="#BDAC42" opacity="0.75" />
          <circle cx="52" cy="134" r="24" fill="#2B5E2C" opacity="0.75" />
          <circle cx="348" cy="134" r="24" fill="#2B5E2C" opacity="0.75" />
          <rect x="0" y="176" width="400" height="44" fill="#2B5E2C" opacity="0.2" />
        </g>
      )}
    </svg>
  );
}
