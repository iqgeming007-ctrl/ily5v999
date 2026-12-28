/* =========================================================
   Miftah — inline icon set (stroke icons, no dependencies)
   ========================================================= */
const ICONS = {
  home: '<path d="M3 10.8 12 3.2l9 7.6"/><path d="M5.4 9.6V20.5h13.2V9.6"/><path d="M9.6 20.5v-6.2h4.8v6.2"/>',
  servo: '<rect x="4" y="7.5" width="16" height="12" rx="3.5"/><path d="M12 7.5V4.2"/><circle cx="12" cy="3.2" r="1.4"/><circle cx="12" cy="13.5" r="2.2"/><path d="M4.5 17.2h3M16.5 17.2h3"/>',
  motor: '<rect x="5.5" y="5.5" width="13" height="13" rx="3"/><rect x="9" y="9" width="6" height="6" rx="1.2"/><path d="M9 2v3.5M15 2v3.5M9 18.5V22M15 18.5V22M2 9h3.5M2 15h3.5M18.5 9H22M18.5 15H22"/>',
  projects: '<rect x="3.5" y="7" width="17" height="13" rx="2.5"/><path d="M8.5 7V4.5h7V7"/><path d="M3.5 12.5h17"/><path d="M10 12.5v2.2h4v-2.2"/>',
  quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.2 9.1a2.9 2.9 0 1 1 4.6 2.4c-1.1.7-1.8 1.2-1.8 2.3"/><circle cx="12" cy="17.1" r=".9" fill="currentColor" stroke="none"/>',
  glossary: '<path d="M4.2 5.6A2.6 2.6 0 0 1 6.8 3H20v15.5H6.8a2.6 2.6 0 0 0-2.6 2.6z"/><path d="M4.2 5.6v15.5"/><path d="M8.3 7.3h7.6M8.3 11h5.8"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/>',
  moon: '<path d="M20.2 14.2A8.4 8.4 0 0 1 9.8 3.8a8.4 8.4 0 1 0 10.4 10.4Z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.4 4 5.5 4 9s-1.4 6.6-4 9c-2.6-2.4-4-5.5-4-9s1.4-6.6 4-9Z"/>',
  arrowRight: '<path d="M4.5 12h15M13.5 6l6 6-6 6"/>',
  arrowLeft: '<path d="M19.5 12h-15M10.5 6l-6 6 6 6"/>',
  arrowUp: '<path d="M12 19.5v-15M6 10.5l6-6 6 6"/>',
  arrowDown: '<path d="M12 4.5v15M6 13.5l6 6 6-6"/>',
  check: '<path d="m4.8 12.6 4.7 4.7L19.4 7.4"/>',
  checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m8 12.3 2.7 2.7 5.3-5.5"/>',
  play: '<path d="M8 5.2v13.6L19 12Z" fill="currentColor" stroke="none"/>',
  stop: '<rect x="6.5" y="6.5" width="11" height="11" rx="2" fill="currentColor" stroke="none"/>',
  pause: '<rect x="7" y="5" width="3.4" height="14" rx="1.2" fill="currentColor" stroke="none"/><rect x="13.6" y="5" width="3.4" height="14" rx="1.2" fill="currentColor" stroke="none"/>',
  skipBack: '<path d="M19 6.5v11l-9-5.5Z" fill="currentColor" stroke="none"/><path d="M6.5 6v12"/>',
  skipForward: '<path d="M5 6.5v11l9-5.5Z" fill="currentColor" stroke="none"/><path d="M17.5 6v12"/>',
  copy: '<rect x="8.5" y="8.5" width="11" height="11" rx="2.5"/><path d="M15.5 8.5V6.8a2.3 2.3 0 0 0-2.3-2.3H6.8a2.3 2.3 0 0 0-2.3 2.3v6.4a2.3 2.3 0 0 0 2.3 2.3h1.7"/>',
  sparkles: '<path d="m12 3 1.7 4.6L18 9.3l-4.3 1.7L12 15.6l-1.7-4.6L6 9.3l4.3-1.7Z"/><path d="m19 14 .9 2.2L22 17.1l-2.1.9L19 20.2l-.9-2.2-2.1-.9 2.1-.9Z"/><path d="m5.2 14.8.7 1.7 1.6.7-1.6.7-.7 1.7-.7-1.7-1.6-.7 1.6-.7Z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5.2l3.4 2"/>',
  gauge: '<path d="M4.2 17.5a8.5 8.5 0 1 1 15.6 0"/><path d="m12 13 3.8-4.3"/><circle cx="12" cy="13" r="1.6"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5Z"/><path d="m3.5 12.2 8.5 4.7 8.5-4.7"/><path d="m3.5 16.2 8.5 4.7 8.5-4.7"/>',
  lightbulb: '<path d="M9 18h6M10 21h4"/><path d="M8.4 14.5a6 6 0 1 1 7.2 0c-.9.7-1.4 1.4-1.4 2.3h-4.4c0-.9-.5-1.6-1.4-2.3Z"/>',
  wrench: '<path d="M15.4 6.2a4.5 4.5 0 0 0-6 5.9L4 17.5 6.5 20l5.4-5.4a4.5 4.5 0 0 0 5.9-6l-2.9 2.9-2.5-.6-.6-2.5Z"/>',
  code: '<path d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5M13.6 4.5l-3.2 15"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><circle cx="12" cy="7.8" r=".9" fill="currentColor" stroke="none"/>',
  alert: '<path d="M12 3.8 21 19.5H3Z"/><path d="M12 9.5v4.3"/><circle cx="12" cy="16.5" r=".9" fill="currentColor" stroke="none"/>',
  rotate: '<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 3.8v4.6h-4.6"/>',
  chevronDown: '<path d="m6 9.5 6 6 6-6"/>',
  book: '<path d="M4.5 5.5A2.5 2.5 0 0 1 7 3h12.5v15.5H7a2.5 2.5 0 0 0-2.5 2.5Z"/><path d="M7 18.5a2.5 2.5 0 0 1 2.5-2.5H19.5"/>',
  trophy: '<path d="M8 4h8v4.5a4 4 0 0 1-8 0Z"/><path d="M8 5.5H4.8v1.8A2.8 2.8 0 0 0 7.6 10M16 5.5h3.2v1.8A2.8 2.8 0 0 1 16.4 10"/><path d="M12 12.5V17M8.2 20.5h7.6M9.5 17h5"/>',
  rocket: '<path d="M12.5 15.5c4-2.5 6.3-5.7 6.7-10.4-4.7.4-7.9 2.7-10.4 6.7"/><path d="m8.8 11.8-3.3 1 1.7 3.1c.4 1 .9 1.8 2 2.9 1.1 1.1 1.9 1.6 2.9 2l3.1 1.7 1-3.3"/><circle cx="14.7" cy="9.3" r="1.5"/><path d="M7.5 16.5 4 20"/>',
  cpu: '<rect x="6" y="6" width="12" height="12" rx="2.5"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9.5 2.5V6M14.5 2.5V6M9.5 18v3.5M14.5 18v3.5M2.5 9.5H6M2.5 14.5H6M18 9.5h3.5M18 14.5h3.5"/>',
  bolt: '<path d="M13.2 2.5 5.5 13.4h6L10.8 21.5l7.7-10.9h-6Z"/>',
  sliders: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h7M15 18h5"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="13" cy="18" r="2"/>',
  search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/>',
  trash: '<path d="M4.5 7h15M9.5 7V4.2h5V7M6.5 7l.9 13h9.2l.9-13M10 11v5.5M14 11v5.5"/>',
  external: '<path d="M13.5 4.5H19.5V10.5M19.5 4.5l-8 8M18 13.5V19.5H4.5V6h6"/>',
  mouse: '<path d="m5 3.5 5.2 16.2 2.9-6.4 6.4-2.9Z"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.2 10.5V7.8a3.8 3.8 0 0 1 7.6 0v2.7"/><circle cx="12" cy="15.5" r="1.1" fill="currentColor" stroke="none"/>',
  shield: '<path d="M12 3 19.5 6v5.7c0 4.3-3 7.4-7.5 9.3-4.5-1.9-7.5-5-7.5-9.3V6Z"/><path d="m8.6 12 2.4 2.4 4.5-4.7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  flag: '<path d="M6 21V3.5M6 4.5h11.5l-2.2 4 2.2 4H6"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5Z"/>',
  grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.8"/>',
  signal: '<path d="M4.5 19v-3M9.5 19v-6.5M14.5 19V9.5M19.5 19V5"/>',
  settings: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.1M12 19.1v2.1M4.9 4.9l1.5 1.5M17.6 17.6l1.5 1.5M2.8 12h2.1M19.1 12h2.1M4.9 19.1l1.5-1.5M17.6 6.4l1.5-1.5"/><circle cx="12" cy="12" r="7.2" stroke-dasharray="2.6 2.9"/>',
  fullscreen: '<path d="M4 9V5.5A1.5 1.5 0 0 1 5.5 4H9M15 4h3.5A1.5 1.5 0 0 1 20 5.5V9M20 15v3.5a1.5 1.5 0 0 1-1.5 1.5H15M9 20H5.5A1.5 1.5 0 0 1 4 18.5V15"/>',
  exitFullscreen: '<path d="M9 4v3.5A1.5 1.5 0 0 1 7.5 9H4M20 9h-3.5A1.5 1.5 0 0 1 15 7.5V4M15 20v-3.5a1.5 1.5 0 0 1 1.5-1.5H20M4 15h3.5A1.5 1.5 0 0 1 9 16.5V20"/>',
  download: '<path d="M12 4v11.5M7.5 11.5 12 16l4.5-4.5"/><path d="M4.5 19.5h15"/>',
  upload: '<path d="M12 16V4.5M7.5 8.5 12 4l4.5 4.5"/><path d="M4.5 19.5h15"/>',
  volumeOn: '<path d="M11 5.5 6.8 9H4v6h2.8L11 18.5Z"/><path d="M15.2 9.2a4 4 0 0 1 0 5.6M18 6.5a8 8 0 0 1 0 11"/>',
  volumeOff: '<path d="M11 5.5 6.8 9H4v6h2.8L11 18.5Z"/><path d="m15.5 9.5 5 5M20.5 9.5l-5 5"/>',
  type: '<path d="M5 6.5V4.5h14v2M12 4.5v15M9 19.5h6"/>',
  printer: '<path d="M7 8.5V4h10v4.5"/><rect x="4" y="8.5" width="16" height="8" rx="2"/><path d="M7 14h10v6H7Z"/><circle cx="17" cy="11.5" r=".7" fill="currentColor" stroke="none"/>',
  note: '<path d="M5.5 4h10L19 7.5V19a1.5 1.5 0 0 1-1.5 1.5h-12A1.5 1.5 0 0 1 4 19V5.5A1.5 1.5 0 0 1 5.5 4Z"/><path d="M8.5 10.5h7M8.5 14h7M8.5 17.2h4"/>',
  keyboard: '<rect x="3" y="6" width="18" height="12" rx="2.5"/><path d="M7 10h1M10.5 10h1M14 10h1M17 10h.5M7 13.5h1M10.5 13.5h3M16.5 13.5h1"/>',
  palette: '<path d="M12 3a9 9 0 0 0 0 18h1.5a2.2 2.2 0 0 0 1.6-3.7 1.8 1.8 0 0 1 1.3-3h1.8A3.8 3.8 0 0 0 21 10.5C21 6.2 17 3 12 3Z"/><circle cx="7.8" cy="11.2" r="1.1" fill="currentColor" stroke="none"/><circle cx="10.2" cy="7.5" r="1.1" fill="currentColor" stroke="none"/><circle cx="14.5" cy="7.8" r="1.1" fill="currentColor" stroke="none"/>',
  eye: '<path d="M2.8 12S6.5 6 12 6s9.2 6 9.2 6-3.7 6-9.2 6-9.2-6-9.2-6Z"/><circle cx="12" cy="12" r="2.8"/>',
  eyeOff: '<path d="M3.5 3.5 20.5 20.5"/><path d="M10.6 6.2A9.8 9.8 0 0 1 12 6c5.5 0 9.2 6 9.2 6a16.5 16.5 0 0 1-3 3.7M6.3 7.5A16 16 0 0 0 2.8 12S6.5 18 12 18c1.5 0 2.9-.4 4.1-1"/>',
  zap: '<path d="M13.2 2.5 5.5 13.4h6L10.8 21.5l7.7-10.9h-6Z"/>',
  instagram: '<rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5"/><circle cx="12" cy="12" r="4.1"/><circle cx="17.1" cy="6.9" r="1.1" fill="currentColor" stroke="none"/>'
};

function I(name, cls = '') {
  return `<svg class="ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name] || ''}</svg>`;
}

function logoSvg(size = 42) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 44 44" fill="none" aria-hidden="true">
    <rect width="44" height="44" rx="13" fill="#F46B3C"/>
    <path d="M10 23h7l3.2-8 4.8 15 3-7H34" stroke="#102A2B" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="34" cy="23" r="2.6" fill="#FFF7E8"/>
  </svg>`;
}
