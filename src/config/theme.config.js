// JS-side mirror of the design tokens defined in tailwind.config.js and
// src/index.css. Tailwind classes should still be the default way to
// style components — reach for this file only when a value is needed as
// a plain JS value (inline SVG fills/gradients, chart color arrays,
// canvas drawing, etc. — see UnionSeam.jsx and StylizedMap.jsx for
// existing examples of this need).
//
// Keep this in sync by hand if the Tailwind palette changes; there are
// intentionally few enough values here that duplication is cheaper than
// a build-time sync step.

export const colorTokens = {
  union: '#0A2E4D',
  unionDark: '#061F38',
  zanzibar: '#0E6E6B',
  kilimanjaro: '#E3A83B',
  clay: '#B4472A',
  success: '#2F8F5B',
  error: '#B4472A',
};

export const chartPalette = [
  colorTokens.zanzibar,
  colorTokens.kilimanjaro,
  colorTokens.union,
  colorTokens.clay,
  colorTokens.success,
];

export const typographyTokens = {
  display: '"Fraunces", Georgia, serif',
  body: '"Manrope", system-ui, sans-serif',
  mono: '"IBM Plex Mono", ui-monospace, monospace',
};

export const animationTokens = {
  easeSignature: [0.16, 1, 0.3, 1],
  durationFast: 0.3,
  durationBase: 0.5,
  durationSlow: 0.8,
};
