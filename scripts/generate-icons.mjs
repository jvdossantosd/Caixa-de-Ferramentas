import sharp from 'sharp';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const svg = await readFile(new URL('../public/favicon.svg', import.meta.url));
for (const size of [192, 512]) {
  const icon = await sharp({ create: { width: size, height: size, channels: 4, background: '#0F1114' } })
    .composite([{ input: await sharp(svg).resize(Math.round(size * 0.72), Math.round(size * 0.72)).png().toBuffer(), gravity: 'centre' }])
    .png().toBuffer();
  await sharp(icon).toFile(fileURLToPath(new URL(`../public/icon-${size}.png`, import.meta.url)));
  if (size === 512) {
    await sharp({ create: { width: size, height: size, channels: 4, background: '#0F1114' } })
      .composite([{ input: await sharp(svg).resize(Math.round(size * 0.60), Math.round(size * 0.60)).png().toBuffer(), gravity: 'centre' }])
      .png().toFile(fileURLToPath(new URL('../public/icon-maskable-512.png', import.meta.url)));
  }
}
