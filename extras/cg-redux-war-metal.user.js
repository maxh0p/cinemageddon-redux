// ==UserScript==
// @name         Cinemageddon Redux: War Metal theme
// @namespace    cg-redux
// @description  Adds a War Metal colour scheme to Cinemageddon Redux: blood red on black, inverted pentagram, photocopied category icons
// @version      0.1.0
// @author       maxh0p
// @license      MIT
// @homepageURL  https://github.com/maxh0p/cinemageddon-redux
// @downloadURL  https://raw.githubusercontent.com/maxh0p/cinemageddon-redux/main/extras/cg-redux-war-metal.user.js
// @updateURL    https://raw.githubusercontent.com/maxh0p/cinemageddon-redux/main/extras/cg-redux-war-metal.user.js
// @match        https://cinemageddon.net/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  const BONE = '#ddd6c6';
  const TILE = '#151212';
  const BLOOD = '#c8161f';

  const red = (d) => `<path fill="${BLOOD}" d="${d}"/>`;
  const cut = (d) => `<path fill="${TILE}" d="${d}"/>`;
  const ring = (cx, cy, r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0z`;
  const tile = (body) =>
    `<svg viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" fill="${TILE}"/>` +
    `<g filter="url(#cgxwm-grit)" fill="${BONE}">${body}</g></svg>`;

  const xGlyph = (x) => `M${x} 17h4l2 4 2-4h4l-4 7 4 7h-4l-2-4-2 4h-4l4-7z`;

  const CATS = {
    Action: tile(
      '<path d="M6 15h30v-2h4v2h2v6H22l-1 3h-4l-3 12H8l3-12H6z"/>' + red('M42 16l5-3-2 5 3 1-4 1 2 4-4-3z')
    ),
    Adventure: tile('<path d="M3 41L17 15l7 12 5-7 16 21z"/>' + red(ring(34, 12, 5))),
    Comedy: tile(
      `<path fill-rule="evenodd" d="M8 8h32v14c0 10-7 18-16 18S8 32 8 22z M13 17l7-2v4l-6 1z M35 17l-7-2v4l6 1z M15 27c3 6 15 6 18 0c-4 2-14 2-18 0z"/>`
    ),
    Documentary: tile(
      `<path d="${ring(16, 13, 6)} ${ring(31, 13, 6)} M8 20h24v16H8z M32 24l10-5v18l-10-5z"/>` + red(ring(13, 25, 2))
    ),
    Drama: tile('<path d="M20 10l4-6 4 6v20h-8z M14 30h20v4H14z M22 34h4v7h-4z"/>' + red(`M24 4l4 6h-8z ${ring(24, 43.5, 2.5)}`)),
    Ebooks: tile(
      '<path d="M10 9a3 3 0 0 1 3-3h26v34H13a3 3 0 0 0-3 3z M10 43a3 3 0 0 1 3-3h26v4H13a3 3 0 0 1-3-1z"/>' +
        red('M23 11h3v15h5v3h-5v7h-3v-7h-5v-3h5z')
    ),
    Exploitation: tile(
      `<g fill="none" stroke="${BONE}" stroke-width="4"><ellipse cx="11" cy="24" rx="7" ry="5"/><ellipse cx="24" cy="24" rx="5" ry="8"/><ellipse cx="37" cy="24" rx="7" ry="5"/></g>`
    ),
    Family: tile('<path d="M5 24L24 7l19 17h-5v17H10V24z"/>' + red('M20 26h8v8h-8z') + cut('M23 34h2v7h-2z')),
    Gore: tile(
      `<path fill-rule="evenodd" d="M6 10h26v18c-6 0-12 2-18 4H6z ${ring(11, 15, 2)} M32 14h11v6H32z"/>` +
        red('M12 31c0 4-2 6-2 8a2 2 0 0 0 4 0c0-2-2-4-2-8z M21 29c0 3-1.5 4.5-1.5 6a1.5 1.5 0 0 0 3 0c0-1.5-1.5-3-1.5-6z')
    ),
    'Hidden Gems': tile(
      red('M12 8h24l8 10-20 24L4 18z') +
        `<path fill="none" stroke="${BONE}" stroke-width="1.6" d="M4 18h40M12 8l6 10 6-10 6 10 6-10M18 18l6 24 6-24"/>`
    ),
    Horror: tile(
      `<path fill-rule="evenodd" d="M24 6C14 6 8 13 8 21c0 5 2 8 5 10v6h22v-6c3-2 5-5 5-10 0-8-6-15-16-15z ${ring(17, 21, 4.5)} ${ring(31, 21, 4.5)} M24 26l-2.5 4.5h5z M18.5 33h1.6v4h-1.6z M23.2 33h1.6v4h-1.6z M27.9 33h1.6v4h-1.6z"/>` +
        red(`${ring(17, 21, 2.2)} ${ring(31, 21, 2.2)}`)
    ),
    'Martial Arts': tile(
      '<path d="M7 31l6-3 9 15-6 3z M33 3l6 3-9 15-6-3z"/>' +
        `<path fill="none" stroke="${BLOOD}" stroke-width="2" stroke-dasharray="2.4 1.4" d="M11 29c1-9 9-14 17-11"/>`
    ),
    OST: tile(
      `<path d="${ring(24, 24, 19)}"/><g fill="none" stroke="${TILE}" stroke-width="1"><circle cx="24" cy="24" r="15"/><circle cx="24" cy="24" r="11.5"/></g>` +
        red(ring(24, 24, 7)) +
        cut(ring(24, 24, 1.6))
    ),
    Other: tile('<path d="M21 5h6v24h9v6h-9v8h-6v-8h-9v-6h9z"/>'),
    'Sci-Fi': tile(
      `<path fill-opacity="0.85" fill="${BLOOD}" d="M18 25h12l7 18H11z"/><path d="M16 19a8 7 0 0 1 16 0z"/><ellipse cx="24" cy="21" rx="19" ry="5"/>` +
        cut(`${ring(13, 21.5, 1.4)} ${ring(24, 23, 1.4)} ${ring(35, 21.5, 1.4)}`)
    ),
    Softcore: tile(
      red(
        'M4 24c4-6 9-10 14-8 3 1 4 2 6 2s3-1 6-2c5-2 10 2 14 8-6 1-14 1-20 1S10 25 4 24z M4 24c6 1 14 2 20 2s14-1 20-2c-4 8-12 12-20 12S8 32 4 24z'
      ) + `<path fill="none" stroke="${TILE}" stroke-width="1.5" d="M8 24.6c6 1.2 26 1.2 32 0"/>`
    ),
    Thriller: tile(
      '<path d="M3 24C10 13 38 13 45 24 38 35 10 35 3 24z"/>' + red(ring(24, 24, 7)) + cut('M24 18c-1.6 3-1.6 9 0 12 1.6-3 1.6-9 0-12z')
    ),
    'Tinfoil Hat': tile(
      `<path d="M24 5L44 41H4z"/><path fill="none" stroke="${TILE}" stroke-width="1.5" d="M12 28h24M8 35h32M18 28v7M30 28v7M24 35v6"/>` +
        red('M16 19c4-4.5 12-4.5 16 0-4 4.5-12 4.5-16 0z') +
        cut(ring(24, 19, 1.8))
    ),
    Trailers: tile(
      `<path d="M6 21h36v20H6z"/>` +
        red('M6 13.5l34-6 1.4 6.5-34 6z') +
        '<path d="M13 12.3l4.6-.8-2.3 5.4-4.6.8z M23 10.5l4.6-.8-2.3 5.4-4.6.8z M33 8.8l4.6-.8-2.3 5.4-4.6.8z"/>'
    ),
    Western: tile(
      `<path fill-rule="evenodd" d="M4 9c2 7 7 10 14 10l2 3v8l2 7h4l2-7v-8l2-3c7 0 12-3 14-10-4 3-9 4-14 3H18c-5 1-10 0-14-3z ${ring(19, 25, 2.2)} ${ring(29, 25, 2.2)}"/>` +
        red('M22.5 33h3l-1.5 3z')
    ),
    XXX: tile(red(`${xGlyph(3)} ${xGlyph(18)} ${xGlyph(33)}`)),
  };

  const MARK =
    '<g fill="none" stroke="currentColor" stroke-width="7" stroke-linejoin="miter">' +
    '<circle cx="50" cy="50" r="44"/><path d="M50 94L24.1 14.4L91.85 63.6H8.15L75.9 14.4Z"/></g>';

  const svgUrl = (svg) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

  const NOISE = svgUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/>` +
      `<feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1.4 -0.55"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>`
  );

  const WIRE = svgUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 14"><g fill="none" stroke="#5e5752" stroke-width="1.3" stroke-linecap="round">` +
      `<path d="M0 7c8-4 16 4 24 0s16 4 24 0M0 7c8 4 16-4 24 0s16-4 24 0"/><path d="M20 2.5l8 9M28 2.5l-8 9" stroke-width="1.6"/></g></svg>`
  );

  const GRIT =
    '<svg width="0" height="0" style="position:absolute"><filter id="cgxwm-grit" x="-10%" y="-10%" width="120%" height="120%">' +
    '<feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="7" result="n"/>' +
    '<feDisplacementMap in="SourceGraphic" in2="n" scale="2.4" xChannelSelector="R" yChannelSelector="G" result="d"/>' +
    '<feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="1" seed="3" result="s"/>' +
    '<feColorMatrix in="s" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -4 0 0 0 3.05" result="holes"/>' +
    '<feComposite in="d" in2="holes" operator="in"/></filter></svg>';

  const CSS = `
      .cgx-brand { font-family: 'Pirata One', serif; font-weight: 400; text-transform: lowercase; letter-spacing: 0.5px; font-size: 27px; line-height: 1; }
      .cgx-brand:hover .cgx-rad svg { transform: rotate(72deg); }
      .cgx-page-title { font-family: 'Pirata One', serif; font-weight: 400; font-size: 30px; letter-spacing: 0.5px; }
      .cgx-topbar::after { content: ''; position: absolute; left: 10px; right: 10px; bottom: -8px; height: 14px; pointer-events: none; background: ${WIRE} repeat-x center / 48px 14px; }
      .cgx-cat-svg { outline: 1px solid var(--line-strong); outline-offset: -1px; }
      .cgx-card:hover, .cgx-panel:hover { border-color: rgba(var(--accent-rgb), 0.4); }
      .cgx-theme-layer .grain { position: absolute; inset: 0; background: ${NOISE}; opacity: 0.05; }
  `;

  const HTML =
    '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Pirata+One&display=swap">' +
    GRIT +
    '<div class="grain"></div>';

  const THEME = {
    key: 'warmetal',
    label: 'War Metal',
    scheme: 'dark',
    bg: '#0b0a0a', panel: '#161414', panel2: '#1d1a1a',
    text: '#e4dfd3', muted: '#9a948a', faint: '#76706a',
    accent: '#d01c24', accentRgb: '208, 28, 36', accent2: '#ff4a4f', onAccent: '#f2ede4',
    green: '#8fa866', greenRgb: '143, 168, 102', red: '#ff6b3d', redRgb: '255, 107, 61',
    lineSoft: '#211e1e', line: '#2a2626', lineStrong: '#3d3636', lineHard: '#000',
    hover: '#252121',
    hair: 'rgba(255, 255, 255, 0.05)', hairStrong: 'rgba(255, 255, 255, 0.09)', wash: 'rgba(255, 255, 255, 0.02)',
    sink: 'rgba(0, 0, 0, 0.32)', backdrop: 'rgba(5, 4, 4, 0.9)',
    shadow: '0 1px 2px rgba(0, 0, 0, 0.5), 0 8px 22px rgba(0, 0, 0, 0.3)',
    shadowLg: '0 18px 44px rgba(0, 0, 0, 0.7)',
    sbThumb: '#3d3636', sbTrack: '#100e0e',
    tile: 'grayscale(1) contrast(1.6) brightness(0.3)',
    radius: '0',
    mark: MARK,
    cats: CATS,
    css: CSS,
    html: HTML,
  };

  try {
    localStorage.setItem('cgx:theme-ext', JSON.stringify(THEME));
  } catch {}
})();
