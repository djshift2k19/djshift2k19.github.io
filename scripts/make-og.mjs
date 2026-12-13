// Renders public/og.png (1200x630) and public/apple-touch-icon.png from inline SVG.
// Run with `npm run og` after changing the name or headline.
import { Resvg } from '@resvg/resvg-js';
import { readFileSync, writeFileSync } from 'node:fs';

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#efe9dd"/>
  <rect x="0" y="470" width="1200" height="160" fill="#2340e0"/>
  <text x="72" y="96" font-family="Menlo" font-size="20" letter-spacing="3" fill="#48453f">SALESFORCE DEVELOPER · JOHANNESBURG</text>
  <text x="60" y="300" font-family="Helvetica Neue" font-weight="800" font-size="196" letter-spacing="-8" fill="#141413">SHEPHERD</text>
  <text x="72" y="388" font-family="Helvetica Neue" font-weight="600" font-size="40" fill="#141413">Mlalazi — builds on Salesforce, ships beyond it.</text>
  <text x="72" y="562" font-family="Helvetica Neue" font-weight="800" font-size="44" fill="#f4f1ea">APEX · LWC · FLOW · REACT · POSTGRES</text>
  <text x="1128" y="562" text-anchor="end" font-family="Menlo" font-size="22" fill="#f4f1ea">djshift2k19.github.io</text>
</svg>`;

const render = (svg, width) =>
  new Resvg(svg, { fitTo: { mode: 'width', value: width }, font: { loadSystemFonts: true, defaultFontFamily: 'Helvetica Neue' } }).render().asPng();

writeFileSync('public/og.png', render(og, 1200));
writeFileSync('public/apple-touch-icon.png', render(readFileSync('public/favicon.svg', 'utf8'), 180));
console.log('wrote public/og.png and public/apple-touch-icon.png');
