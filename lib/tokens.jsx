// Design tokens from the brief
const DD_TOKENS = {
  bg: '#0A0A0B',
  surface: '#141418',
  surfaceElev: '#1E1E24',
  primary: '#6366F1',
  primaryHover: '#818CF8',
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',
  textPrimary: '#FAFAFA',
  textSecondary: '#A1A1AA',
  textTertiary: '#52525B',
  border: '#27272A',
  radiusCard: 20,
  radiusBtn: 14,
  tapMin: 56,
  padX: 20,
  easeOut: 'cubic-bezier(0.16, 1, 0.3, 1)',
};

// Minimal inline SVG icons (thin-line). Color via currentColor.
const Icon = ({ name, size = 20, stroke = 1.75, style = {} }) => {
  const common = {
    width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
    stroke: 'currentColor', strokeWidth: stroke,
    strokeLinecap: 'round', strokeLinejoin: 'round', style,
  };
  const paths = {
    flame: <><path d="M12 3c2 4-1 5-1 8a4 4 0 008 0c0-4-3-6-4-9-1 2-3 2-3 1z"/><path d="M9 14a3 3 0 006 0"/></>,
    home: <><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></>,
    trophy: <><path d="M6 3h12v4a6 6 0 01-12 0V3z"/><path d="M6 5H3v2a3 3 0 003 3"/><path d="M18 5h3v2a3 3 0 01-3 3"/><path d="M10 15h4v4h-4z"/><path d="M7 22h10"/></>,
    coins: <><circle cx="9" cy="9" r="6"/><path d="M15.5 15.5a6 6 0 10-6-6"/><circle cx="15" cy="15" r="6"/></>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0116 0"/></>,
    share: <><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.5l6.8-4"/><path d="M8.6 13.5l6.8 4"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    chevRight: <><path d="M9 6l6 6-6 6"/></>,
    chevLeft: <><path d="M15 6l-9 6 9 6"/></>,
    x: <><path d="M6 6l12 12M18 6l-12 12"/></>,
    check: <><path d="M5 12l5 5L20 7"/></>,
    copy: <><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 012-2h10"/></>,
    download: <><path d="M12 4v12"/><path d="M7 11l5 5 5-5"/><path d="M4 20h16"/></>,
    gear: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 01-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 010-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 014 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 010 4h-.1a1.7 1.7 0 00-1.5 1z"/></>,
    crown: <><path d="M3 7l4 5 5-7 5 7 4-5-2 12H5z"/></>,
    sparkle: <><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/></>,
    target: <><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></>,
    zap: <><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></>,
    wallet: <><rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18"/><circle cx="16" cy="15" r="1.3" fill="currentColor"/></>,
    dollar: <><path d="M12 2v20"/><path d="M17 6H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></>,
    message: <><path d="M21 12a8 8 0 11-3-6l3-1-1 3a8 8 0 011 4z"/></>,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></>,
    whatsapp: <><path d="M3 21l2-6a8 8 0 113 3l-5 3z"/></>,
    link: <><path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/></>,
    play: <><path d="M6 4l14 8-14 8V4z" fill="currentColor" stroke="none"/></>,
    arrowRight: <><path d="M5 12h14M13 5l7 7-7 7"/></>,
    lock: <><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/></>,
    medal: <><circle cx="12" cy="15" r="6"/><path d="M8 3h8l-2 7h-4z"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    slider: <><path d="M4 6h10M18 6h2"/><circle cx="16" cy="6" r="2"/><path d="M4 12h4M12 12h8"/><circle cx="10" cy="12" r="2"/><path d="M4 18h10M18 18h2"/><circle cx="16" cy="18" r="2"/></>,
  };
  return <svg {...common}>{paths[name]}</svg>;
};

window.DD_TOKENS = DD_TOKENS;
window.Icon = Icon;
