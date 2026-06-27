import sharp from 'sharp';
import { writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outPath = join(__dirname, '../public/og-image.png');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#070b14"/>
      <stop offset="50%" stop-color="#0d1220"/>
      <stop offset="100%" stop-color="#121a2e"/>
    </linearGradient>
    <linearGradient id="aurora1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#9b6dff" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#9b6dff" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="aurora2" x1="100%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#3dd9c8" stop-opacity="0.25"/>
      <stop offset="100%" stop-color="#3dd9c8" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="accent" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#9b6dff"/>
      <stop offset="100%" stop-color="#3dd9c8"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <ellipse cx="300" cy="150" rx="400" ry="200" fill="url(#aurora1)"/>
  <ellipse cx="900" cy="200" rx="350" ry="180" fill="url(#aurora2)"/>
  <circle cx="150" cy="80" r="2" fill="#fff" opacity="0.7"/>
  <circle cx="400" cy="120" r="1.5" fill="#fff" opacity="0.5"/>
  <circle cx="700" cy="60" r="2" fill="#fff" opacity="0.6"/>
  <circle cx="950" cy="100" r="1" fill="#fff" opacity="0.4"/>
  <circle cx="1100" cy="180" r="1.5" fill="#fff" opacity="0.5"/>
  <circle cx="250" cy="250" r="1" fill="#fff" opacity="0.3"/>
  <circle cx="850" cy="300" r="1" fill="#fff" opacity="0.35"/>
  <rect x="80" y="520" width="200" height="4" rx="2" fill="url(#accent)" opacity="0.8"/>
  <text x="80" y="280" font-family="system-ui, Segoe UI, sans-serif" font-size="52" font-weight="700" fill="#e8eaf0">Where to Watch</text>
  <text x="80" y="350" font-family="system-ui, Segoe UI, sans-serif" font-size="52" font-weight="700" fill="url(#accent)">Paranormal Shows</text>
  <text x="80" y="410" font-family="system-ui, Segoe UI, sans-serif" font-size="28" fill="#9aa3b8">Ghost · Hauntings · UFO · Spiritual — 2026 Guide</text>
  <text x="80" y="480" font-family="system-ui, Segoe UI, sans-serif" font-size="22" fill="#3dd9c8">watchparanormalshows.com</text>
</svg>`;

const png = await sharp(Buffer.from(svg)).png().toBuffer();
writeFileSync(outPath, png);
console.log(`Generated ${outPath} (${png.length} bytes)`);
