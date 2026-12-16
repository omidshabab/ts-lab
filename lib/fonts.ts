// @font-face rules have to point at the real file URL, and a plain
// `url("/fonts/...")` in CSS ignores Next's basePath. Building the rules in
// code lets the GitHub Pages prefix be baked in at build time while local dev
// and other hosts keep the bare root path.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const fontFaceCss = `
/* Pally: Latin letters and punctuation (no ASCII digits, so digits fall through to Estedad-FD) */
@font-face {
  font-family: "Pally";
  src: url("${basePath}/fonts/Pally-Regular.woff2") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
  unicode-range: U+0021-002F, U+003A-0040, U+0041-005A, U+005B-0060, U+0061-007A,
    U+007B-007E, U+00A0-00FF, U+2000-200B, U+200E-2027, U+202A-206F, U+20A0-20CF,
    U+2100-214F, U+2190-21FF, U+2200-22FF;
}

/* Same file, full Latin range: used by code, where digits must stay Latin */
@font-face {
  font-family: "PallyMono";
  src: url("${basePath}/fonts/Pally-Regular.woff2") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

/* Estedad-FD: Persian letters + digits (renders 0-9 as ۰-۹) */
@font-face {
  font-family: "Estedad";
  src: url("${basePath}/fonts/Estedad-FD-Regular.woff2") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
  unicode-range: U+0030-0039, U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF,
    U+FE70-FEFF, U+200C-200D;
}
`;
