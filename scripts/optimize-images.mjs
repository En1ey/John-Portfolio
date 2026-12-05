/**
 * Image pipeline.
 *
 * Reads the untouched originals in assets/originals/ and writes web-ready
 * AVIF + WebP renditions to public/images/, plus a manifest that the
 * <Picture> component uses for srcset / intrinsic sizing.
 *
 * - Never upscales: renditions are only produced at widths <= the original.
 *   (Upscaling with a resampling filter adds no real detail; it only adds bytes.)
 * - Transparent cut-outs are trimmed to their content so they sit tightly in layouts.
 * - A light sharpen is applied only when an image is downscaled, to keep
 *   UI text in screenshots crisp.
 *
 * Run: npm run images
 */
import sharp from 'sharp';
import { readdir, mkdir, writeFile, stat } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const SRC = path.join(ROOT, 'assets/originals');
const OUT = path.join(ROOT, 'public/images');
const MANIFEST = path.join(ROOT, 'src/data/images.generated.json');

const TARGET_WIDTHS = [480, 800, 1200, 1600, 2400];
const TRIM = /^(apparel-|aguasol-|portrait-hero\.|portrait-headshot)/;

await mkdir(OUT, { recursive: true });
const files = (await readdir(SRC)).filter((f) => /\.(png|jpe?g)$/i.test(f)).sort();
const manifest = {};

for (const file of files) {
  const name = file.replace(/\.(png|jpe?g)$/i, '');
  let pipeline = sharp(path.join(SRC, file)).rotate();
  const meta = await pipeline.metadata();

  if (TRIM.test(file) && meta.hasAlpha) {
    const { data, info } = await pipeline.trim({ threshold: 1 }).png().toBuffer({ resolveWithObject: true });
    pipeline = sharp(data);
    meta.width = info.width;
    meta.height = info.height;
  }

  const base = await pipeline.toBuffer();
  const widths = TARGET_WIDTHS.filter((w) => w < meta.width);
  if (meta.width <= 2400) widths.push(meta.width); // native width (largest, un-resampled)

  for (const w of widths) {
    const downscaled = w < meta.width;
    let img = sharp(base).resize({ width: w, withoutEnlargement: true });
    if (downscaled) img = img.sharpen({ sigma: 0.5 });
    const buf = await img.toBuffer();
    await sharp(buf).avif({ quality: 62, effort: 5 }).toFile(path.join(OUT, `${name}-${w}.avif`));
    await sharp(buf).webp({ quality: 84, effort: 5, alphaQuality: 90 }).toFile(path.join(OUT, `${name}-${w}.webp`));
  }

  manifest[name] = { w: meta.width, h: meta.height, widths, alpha: Boolean(meta.hasAlpha) };
  const kb = Math.round((await stat(path.join(OUT, `${name}-${widths.at(-1)}.webp`))).size / 1024);
  console.log(`${name.padEnd(32)} ${meta.width}x${meta.height}  [${widths.join(', ')}]  largest webp ${kb} KB`);
}

await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');

// Social preview image (1200x630) built from the real hero portrait.
const portrait = await sharp(path.join(SRC, 'portrait-hero.png')).trim({ threshold: 1 }).resize({ height: 600 }).png().toBuffer();
const pm = await sharp(portrait).metadata();
const text = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <text x="72" y="250" font-family="Impact, 'League Gothic', 'Arial Narrow', sans-serif" font-size="118" fill="#ebdcc4" letter-spacing="2">JOHN HENLEY</text>
  <text x="72" y="370" font-family="Impact, 'League Gothic', 'Arial Narrow', sans-serif" font-size="118" fill="#ebdcc4" letter-spacing="2">LLAMOS</text>
  <text x="76" y="440" font-family="Arial, sans-serif" font-size="28" fill="#1d2a20">Business Development · Web Design · UI/UX</text>
  <text x="76" y="482" font-family="Arial, sans-serif" font-size="28" fill="#1d2a20">Graphic &amp; Merchandise Design</text>
</svg>`);
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#6d9773' } })
  .composite([{ input: text }, { input: portrait, left: 1200 - pm.width - 20, top: 630 - pm.height }])
  .jpeg({ quality: 86 })
  .toFile(path.join(ROOT, 'public/og-image.jpg'));

console.log(`\n${files.length} images processed → public/images, manifest → src/data/images.generated.json`);
