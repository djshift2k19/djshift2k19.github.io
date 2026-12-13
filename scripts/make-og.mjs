// Renders public/og.png (1200x630) and public/apple-touch-icon.png from inline SVG.
// Run with `npm run og` after changing the name or headline.
import { Resvg } from '@resvg/resvg-js';
import { readFileSync, writeFileSync } from 'node:fs';

const grid = Array.from({ length: 40 }, (_, i) => `<line x1="${i * 32}" y1="0" x2="${i * 32}" y2="630"/>`).join('') +
  Array.from({ length: 20 }, (_, i) => `<line x1="0" y1="${i * 32}" x2="1200" y2="${i * 32}"/>`).join('');

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs><radialGradient id="g" cx="1" cy="0" r="0.9"><stop offset="0" stop-color="#ff6b2c" stop-opacity="0.28"/><stop offset="1" stop-color="#ff6b2c" stop-opacity="0"/></radialGradient></defs>
  <rect width="1200" height="630" fill="#0d0f12"/>
  <g stroke="#ece8df" stroke-opacity="0.05">${grid}</g>
  <rect width="1200" height="630" fill="url(#g)"/>
  <rect x="80" y="80" width="56" height="56" rx="12" fill="#ff6b2c"/>
  <text x="108" y="124" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="40" fill="#0d0f12">S</text>
  <text x="160" y="117" font-family="Menlo" font-size="22" letter-spacing="3" fill="#b0aca2">SHEPHERD · SALESFORCE DEVELOPER · JOHANNESBURG</text>
  <text font-family="Georgia" font-size="76" fill="#ece8df">
    <tspan x="80" y="290">Salesforce developer who</tspan>
    <tspan x="80" y="378">also ships <tspan font-style="italic" fill="#ff6b2c">full-stack</tspan></tspan>
    <tspan x="80" y="466">React + Postgres products.</tspan>
  </text>
  <line x1="80" y1="530" x2="1120" y2="530" stroke="#ece8df" stroke-opacity="0.2"/>
  <text x="80" y="570" font-family="Menlo" font-size="20" fill="#8d8a82">APEX · LWC · FLOW · REACT · TYPESCRIPT · POSTGRES</text>
  <text x="1120" y="570" text-anchor="end" font-family="Menlo" font-size="20" fill="#ff6b2c">djshift2k19.github.io</text>
</svg>`;

const render = (svg, width) =>
  new Resvg(svg, { fitTo: { mode: 'width', value: width }, font: { loadSystemFonts: true, defaultFontFamily: 'Georgia' } }).render().asPng();

writeFileSync('public/og.png', render(og, 1200));
writeFileSync('public/apple-touch-icon.png', render(readFileSync('public/favicon.svg', 'utf8'), 180));
console.log('wrote public/og.png and public/apple-touch-icon.png');
