// Renders public/og.png (1200x630) and public/apple-touch-icon.png from inline SVG.
// Run with `npm run og` after changing the name or headline.
import { Resvg } from '@resvg/resvg-js';
import { readFileSync, writeFileSync } from 'node:fs';

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#fafaf9"/>
  <text x="96" y="150" font-family="Helvetica Neue" font-weight="600" font-size="64" letter-spacing="-2" fill="#1c1b19">Shepherd</text>
  <text x="96" y="206" font-family="Helvetica Neue" font-weight="500" font-size="30" fill="#1c1b19">Salesforce Developer · Full-stack</text>
  <text font-family="Helvetica Neue" font-size="40" fill="#57534e">
    <tspan x="96" y="330">Salesforce developer who also ships</tspan>
    <tspan x="96" y="384">full-stack React + Postgres products.</tspan>
  </text>
  <line x1="96" y1="500" x2="1104" y2="500" stroke="#d6d3d1"/>
  <text x="96" y="548" font-family="Menlo" font-size="20" letter-spacing="2" fill="#736d68">APEX · LWC · FLOW · REACT · TYPESCRIPT · POSTGRES</text>
  <text x="1104" y="548" text-anchor="end" font-family="Menlo" font-size="20" fill="#1c1b19">djshift2k19.github.io</text>
</svg>`;

const render = (svg, width) =>
  new Resvg(svg, { fitTo: { mode: 'width', value: width }, font: { loadSystemFonts: true, defaultFontFamily: 'Helvetica Neue' } }).render().asPng();

writeFileSync('public/og.png', render(og, 1200));
writeFileSync('public/apple-touch-icon.png', render(readFileSync('public/favicon.svg', 'utf8'), 180));
console.log('wrote public/og.png and public/apple-touch-icon.png');
