export default function SkyIllustration() {
  return (
    <svg width="220" height="140" viewBox="0 0 220 140" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="110" cy="130" rx="90" ry="12" fill="rgba(26,160,232,0.07)" />
      <circle cx="150" cy="48" r="32" fill="#FFF9E6" />
      <circle cx="150" cy="48" r="32" fill="url(#sunGrad)" />
      <defs>
        <radialGradient id="sunGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE066" />
          <stop offset="100%" stopColor="#FFB830" />
        </radialGradient>
      </defs>
      <g>
        <rect x="20" y="68" width="90" height="36" rx="18" fill="white" opacity="0.95" />
        <rect x="36" y="56" width="60" height="28" rx="14" fill="white" opacity="0.9" />
      </g>
      <g>
        <rect x="110" y="78" width="80" height="30" rx="15" fill="white" opacity="0.85" />
        <rect x="120" y="66" width="50" height="24" rx="12" fill="white" opacity="0.8" />
      </g>
      <g transform="translate(70, 55)">
        <rect x="0" y="20" width="60" height="50" rx="6" fill="#1AA0E8" />
        <rect x="8" y="28" width="16" height="16" rx="3" fill="#90BDE0" />
        <rect x="36" y="28" width="16" height="16" rx="3" fill="#90BDE0" />
        <rect x="16" y="52" width="28" height="18" rx="4" fill="#378ADD" />
        <rect x="-4" y="36" width="8" height="24" rx="4" fill="#1AA0E8" />
        <rect x="56" y="36" width="8" height="24" rx="4" fill="#1AA0E8" />
        <circle cx="30" cy="14" r="12" fill="#EEF6FF" stroke="#A8CFEE" strokeWidth="1.5" />
        <circle cx="30" cy="12" r="7" fill="#90BDE0" />
        <ellipse cx="30" cy="26" rx="10" ry="6" fill="#EEF6FF" />
      </g>
      <g transform="translate(10, 60)">
        <circle cx="20" cy="20" r="14" fill="#E6F1FB" stroke="#A8CFEE" strokeWidth="1" />
        <path d="M13 20 Q20 10 27 20 Q20 30 13 20Z" fill="#378ADD" opacity="0.6" />
        <circle cx="20" cy="20" r="5" fill="#1AA0E8" opacity="0.5" />
      </g>
      <path d="M170 90 Q175 78 185 82 Q190 72 200 76 Q205 66 215 70 L215 100 L170 100Z" fill="white" opacity="0.7" />
    </svg>
  );
}
