import sharp from 'sharp';
import { writeFileSync } from 'fs';
import { join } from 'path';

const OUTPUT_DIR = './public';

// SellerRank brand colors
const BRAND = {
  primary: '#FF9900',      // Amazon Orange
  accent: '#FBBF24',       // Gold/Yellow
  dark: '#232F3E',         // Amazon Dark
  darker: '#131A22',       // Amazon Darker
  background: '#0a0a0a',   // Site background
};

// SVG favicon design - upward trending bars with arrow
function createFaviconSvg(size) {
  const scale = size / 32;
  const rx = Math.round(6 * scale);

  return Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 32 32">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${BRAND.dark}"/>
      <stop offset="100%" style="stop-color:${BRAND.darker}"/>
    </linearGradient>
    <linearGradient id="orangeGrad" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:${BRAND.primary}"/>
      <stop offset="100%" style="stop-color:${BRAND.accent}"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="32" height="32" rx="6" ry="6" fill="url(#bgGrad)"/>
  <rect x="5" y="20" width="5" height="7" rx="1" fill="url(#orangeGrad)" opacity="0.6"/>
  <rect x="13" y="14" width="5" height="13" rx="1" fill="url(#orangeGrad)" opacity="0.8"/>
  <rect x="21" y="7" width="5" height="20" rx="1" fill="url(#orangeGrad)"/>
  <path d="M26 5 L28 8 L26.5 8 L26.5 11 L25.5 11 L25.5 8 L24 8 Z" fill="${BRAND.accent}"/>
</svg>
  `.trim());
}

// Apple touch icon - slightly different padding for iOS
function createAppleTouchIconSvg(size) {
  return Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 180 180">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${BRAND.dark}"/>
      <stop offset="100%" style="stop-color:${BRAND.darker}"/>
    </linearGradient>
    <linearGradient id="orangeGrad" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:${BRAND.primary}"/>
      <stop offset="100%" style="stop-color:${BRAND.accent}"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="180" height="180" rx="36" ry="36" fill="url(#bgGrad)"/>
  <rect x="28" y="112" width="28" height="40" rx="4" fill="url(#orangeGrad)" opacity="0.6"/>
  <rect x="73" y="78" width="28" height="74" rx="4" fill="url(#orangeGrad)" opacity="0.8"/>
  <rect x="118" y="38" width="28" height="114" rx="4" fill="url(#orangeGrad)"/>
  <path d="M146 26 L157 42 L149 42 L149 58 L143 58 L143 42 L135 42 Z" fill="${BRAND.accent}"/>
</svg>
  `.trim());
}

// OG Image - larger with brand name
function createOgImageSvg() {
  return Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#0a0a0a"/>
      <stop offset="50%" style="stop-color:#131A22"/>
      <stop offset="100%" style="stop-color:#0a0a0a"/>
    </linearGradient>
    <linearGradient id="orangeGrad" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:${BRAND.primary}"/>
      <stop offset="100%" style="stop-color:${BRAND.accent}"/>
    </linearGradient>
    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="20" result="coloredBlur"/>
      <feMerge>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>

  <!-- Background -->
  <rect width="1200" height="630" fill="url(#bgGrad)"/>

  <!-- Grid pattern -->
  <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
    <path d="M 60 0 L 0 0 0 60" fill="none" stroke="${BRAND.primary}" stroke-width="0.5" opacity="0.1"/>
  </pattern>
  <rect width="1200" height="630" fill="url(#grid)"/>

  <!-- Glow effect behind icon -->
  <ellipse cx="280" cy="315" rx="120" ry="120" fill="${BRAND.primary}" opacity="0.15" filter="url(#glow)"/>

  <!-- Large favicon icon -->
  <g transform="translate(160, 195)">
    <rect x="0" y="0" width="240" height="240" rx="40" ry="40" fill="${BRAND.dark}"/>
    <rect x="38" y="150" width="38" height="52" rx="6" fill="url(#orangeGrad)" opacity="0.6"/>
    <rect x="98" y="105" width="38" height="97" rx="6" fill="url(#orangeGrad)" opacity="0.8"/>
    <rect x="158" y="52" width="38" height="150" rx="6" fill="url(#orangeGrad)"/>
    <path d="M196 32 L216 55 L203 55 L203 78 L189 78 L189 55 L176 55 Z" fill="${BRAND.accent}"/>
  </g>

  <!-- Brand name -->
  <text x="480" y="280" font-family="system-ui, -apple-system, sans-serif" font-size="96" font-weight="700" fill="white">SellerRank</text>

  <!-- Tagline -->
  <text x="480" y="360" font-family="system-ui, -apple-system, sans-serif" font-size="32" fill="#94A3B8">Elevate Your Marketplace Performance</text>

  <!-- Stats -->
  <g transform="translate(480, 420)">
    <text font-family="system-ui, -apple-system, sans-serif" font-size="48" font-weight="700" fill="${BRAND.primary}">2,500+</text>
    <text x="200" font-family="system-ui, -apple-system, sans-serif" font-size="24" fill="#64748B" dy="8">Active Sellers</text>

    <text x="400" font-family="system-ui, -apple-system, sans-serif" font-size="48" font-weight="700" fill="${BRAND.primary}">47%</text>
    <text x="520" font-family="system-ui, -apple-system, sans-serif" font-size="24" fill="#64748B" dy="8">Avg Revenue Growth</text>
  </g>

  <!-- Bottom border accent -->
  <rect x="0" y="620" width="1200" height="10" fill="url(#orangeGrad)"/>
</svg>
  `.trim());
}

const FAVICON_SIZES = [
  { name: 'favicon-16x16.png', size: 16 },
  { name: 'favicon-32x32.png', size: 32 },
  { name: 'favicon-48x48.png', size: 48 },
  { name: 'android-chrome-192x192.png', size: 192 },
  { name: 'android-chrome-512x512.png', size: 512 },
];

async function generateFavicons() {
  console.log('Generating SellerRank favicons...\n');

  // Generate standard favicon sizes
  for (const { name, size } of FAVICON_SIZES) {
    const svg = createFaviconSvg(size);
    await sharp(svg)
      .resize(size, size)
      .png()
      .toFile(join(OUTPUT_DIR, name));
    console.log(`✓ ${name} (${size}x${size})`);
  }

  // Generate Apple Touch Icon (180x180)
  const appleSvg = createAppleTouchIconSvg(180);
  await sharp(appleSvg)
    .resize(180, 180)
    .png()
    .toFile(join(OUTPUT_DIR, 'apple-touch-icon.png'));
  console.log('✓ apple-touch-icon.png (180x180)');

  // Generate favicon.ico (32x32)
  const icoSvg = createFaviconSvg(32);
  await sharp(icoSvg)
    .resize(32, 32)
    .png()
    .toFile(join(OUTPUT_DIR, 'favicon.ico'));
  console.log('✓ favicon.ico (32x32)');

  // Generate OG Image (1200x630)
  const ogSvg = createOgImageSvg();
  await sharp(ogSvg)
    .resize(1200, 630)
    .png()
    .toFile(join(OUTPUT_DIR, 'og-image.png'));
  console.log('✓ og-image.png (1200x630)');

  console.log('\nAll favicons generated successfully!');
}

generateFavicons().catch(console.error);
