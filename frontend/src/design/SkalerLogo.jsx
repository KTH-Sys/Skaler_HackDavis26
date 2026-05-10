import { SKYLIGHT } from './tokens.js';

export default function SkalerLogo({ size = 22, color = SKYLIGHT.accent }) {
  const iconHeight = Math.round(size * 0.9);
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: Math.round(size * 0.08),
        fontFamily: "'Inter', sans-serif",
        fontSize: size,
        fontWeight: 700,
        color,
        letterSpacing: -0.6,
        lineHeight: 1,
      }}
    >
      <span>Skaler</span>
      <svg
        width={iconHeight * 1.4}
        height={iconHeight}
        viewBox="0 0 64 48"
        fill="none"
        stroke={color}
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        style={{ marginBottom: Math.round(size * 0.05) }}
      >
        <path d="M 6 42 L 22 42 L 22 26 L 38 26 L 38 10 L 58 10" />
      </svg>
    </span>
  );
}
