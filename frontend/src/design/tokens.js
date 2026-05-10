export const SKYLIGHT = {
  pageBg: "#E8F4FF",
  card: "#FFFFFF",
  fieldBg: "#EEF6FF",
  accentGlow: "#E6F1FB",
  accent: "#1AA0E8",
  accentMid: "#1488C7",
  accentLight: "#4DB6EE",
  accentXlight: "#A5DBF5",
  textPrimary: "#051626",
  textBody: "#0A1E35",
  textMid: "#2A4E6E",
  textMuted: "#3A6080",
  borderDefault: "#A8CFEE",
  borderField: "#90BDE0",
};

export const SHARED_CSS = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: ${SKYLIGHT.pageBg}; font-family: 'Inter', sans-serif; color: ${SKYLIGHT.textBody}; -webkit-font-smoothing: antialiased; }

  .page-shell {
    min-height: 100dvh;
    max-width: 390px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    position: relative;
    background: ${SKYLIGHT.pageBg};
    overflow: hidden;
  }

  .circle-deco {
    position: absolute;
    top: -60px;
    right: -60px;
    width: 220px;
    height: 220px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(55,138,221,0.18) 0%, rgba(232,244,255,0) 70%);
    pointer-events: none;
    z-index: 0;
  }

  .top-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 20px 12px;
    position: relative;
    z-index: 2;
  }

  .logo {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-family: 'Inter', sans-serif;
    font-size: 22px;
    font-weight: 700;
    color: ${SKYLIGHT.accent};
    letter-spacing: -0.4px;
    line-height: 1;
  }
  .logo svg { display: block; height: 18px; width: auto; }

  .bottom-card {
    background: ${SKYLIGHT.card};
    border-radius: 24px 24px 0 0;
    border-top: 1.5px solid ${SKYLIGHT.borderDefault};
    box-shadow: 0 -4px 32px rgba(26,160,232,0.10);
    padding: 28px 24px 40px;
    flex: 1;
    overflow-y: auto;
    position: relative;
    z-index: 2;
  }

  .field-label {
    font-size: 12px;
    font-weight: 600;
    color: ${SKYLIGHT.textMid};
    letter-spacing: 0.4px;
    text-transform: uppercase;
    margin-bottom: 6px;
  }

  .field-input {
    width: 100%;
    background: ${SKYLIGHT.fieldBg};
    border: 1.5px solid ${SKYLIGHT.borderField};
    border-radius: 12px;
    padding: 13px 16px;
    font-family: 'Inter', sans-serif;
    font-size: 15px;
    color: ${SKYLIGHT.textBody};
    outline: none;
    transition: border-color 0.2s;
  }
  .field-input:focus { border-color: ${SKYLIGHT.accent}; }
  .field-input::placeholder { color: ${SKYLIGHT.accentXlight}; }

  .btn-primary {
    width: 100%;
    background: ${SKYLIGHT.accent};
    color: #fff;
    border: none;
    border-radius: 14px;
    padding: 15px;
    font-family: 'Inter', sans-serif;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    transition: opacity 0.2s, transform 0.1s;
  }
  .btn-primary:disabled { opacity: 0.4; cursor: not-allowed; }
  .btn-primary:not(:disabled):active { transform: scale(0.98); }

  .btn-outline {
    width: 100%;
    background: transparent;
    color: ${SKYLIGHT.accent};
    border: 1.5px solid ${SKYLIGHT.borderDefault};
    border-radius: 14px;
    padding: 14px;
    font-family: 'Inter', sans-serif;
    font-size: 15px;
    font-weight: 500;
    cursor: pointer;
    transition: background 0.2s;
  }
  .btn-outline:hover { background: ${SKYLIGHT.accentGlow}; }

  .divider-row {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 20px 0;
  }
  .divider-line { flex: 1; height: 1px; background: ${SKYLIGHT.borderDefault}; }
  .divider-text { font-size: 12px; color: ${SKYLIGHT.textMuted}; font-weight: 500; }

  .social-grid {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 10px;
  }
  .social-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    background: ${SKYLIGHT.fieldBg};
    border: 1.5px solid ${SKYLIGHT.borderDefault};
    border-radius: 12px;
    padding: 12px 8px;
    cursor: pointer;
    transition: background 0.2s;
    font-family: 'Inter', sans-serif;
  }
  .social-btn:hover { background: ${SKYLIGHT.accentGlow}; }
  .social-btn i { font-size: 20px; color: ${SKYLIGHT.textMid}; }
  .social-btn span { font-size: 11px; color: ${SKYLIGHT.textMuted}; font-weight: 500; }

  .step-dots {
    display: flex;
    justify-content: center;
    gap: 8px;
    margin-top: 24px;
  }
  .dot {
    width: 8px; height: 8px;
    border-radius: 50%;
    background: ${SKYLIGHT.borderDefault};
    transition: background 0.2s, width 0.2s;
  }
  .dot.active {
    background: ${SKYLIGHT.accent};
    width: 20px;
    border-radius: 4px;
  }

  @keyframes riseIn {
    from { opacity: 0; transform: translateY(22px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .a0 { animation: riseIn 0.5s ease both 0.05s; }
  .a1 { animation: riseIn 0.5s ease both 0.15s; }
  .a2 { animation: riseIn 0.5s ease both 0.25s; }
  .a3 { animation: riseIn 0.5s ease both 0.35s; }
  .a4 { animation: riseIn 0.5s ease both 0.45s; }
  .a5 { animation: riseIn 0.5s ease both 0.55s; }
  .a6 { animation: riseIn 0.5s ease both 0.65s; }

  .link-text {
    color: ${SKYLIGHT.accent};
    font-weight: 600;
    cursor: pointer;
    text-decoration: none;
  }

  .tag-chip {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    background: ${SKYLIGHT.accentGlow};
    color: ${SKYLIGHT.accent};
    border: 1px solid ${SKYLIGHT.borderDefault};
    border-radius: 20px;
    padding: 4px 12px;
    font-size: 12px;
    font-weight: 500;
  }
`;
