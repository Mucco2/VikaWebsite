// Genererer public/og-image.png (delingsbillede til Facebook, LinkedIn m.fl.) ud fra logoet og oplysningerne i src/config/site.ts.
// Kør: npm run og
import fs from 'node:fs';
import sharp from 'sharp';
import { site } from '../src/config/site.ts';

const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const W = 1200;
const H = 630;
const font = "'Source Sans 3', 'Segoe UI', Helvetica, Arial, sans-serif";

const background = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="bg" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="#edf4ea"/>
      <stop offset="1" stop-color="#ffffff"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <ellipse cx="1210" cy="315" rx="300" ry="420" fill="none" stroke="#b2d086" stroke-width="22"/>
  <ellipse cx="1210" cy="315" rx="270" ry="390" fill="#e4efdb"/>
  <rect x="0" y="${H - 96}" width="${W}" height="96" fill="#053b3d"/>
  <text x="80" y="398" font-family="${font}" font-size="46" font-weight="700" fill="#10292c">Faglige vikarer til social- og sundhedsområdet</text>
  <text x="80" y="452" font-family="${font}" font-size="30" fill="#4b5b59">Fleksibel og stabil bemanding – døgnet rundt</text>
  <text x="80" y="${H - 38}" font-family="${font}" font-size="30" font-weight="600" fill="#ffffff">${escape(site.phones.join('  ·  '))}   ·   ${escape(site.email)}</text>
</svg>`;

const logo = await sharp(fs.readFileSync('public/logo-tagline.svg'), { density: 300 }).resize({ width: 720 }).png().toBuffer();

await sharp(Buffer.from(background))
  .composite([{ input: logo, left: 72, top: 90 }])
  .png()
  .toFile('public/og-image.png');
console.log('public/og-image.png genereret');
