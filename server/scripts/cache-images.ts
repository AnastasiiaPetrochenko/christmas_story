/**
 * Downloads every photo referenced by the seed data into ./seed-images so the
 * app serves them itself (no hotlinking, no third-party rate limits, works offline).
 *
 *   npm run images:cache
 *
 * Idempotent: already-downloaded files are skipped. Writes seed-images/manifest.json
 * mapping each original URL to its local file name; the seed uses that manifest.
 */
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import type { SeedCountryProfile, SeedImage } from '../prisma/seed-data/types.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'seed-images');
const manifestPath = path.join(outDir, 'manifest.json');
const USER_AGENT = 'ChristmasAroundTheWorld/1.0 (open-source demo app; one-time seed image cache)';

/** upload.wikimedia.org rate-limits aggressively; the thumb host serves identical paths. */
export function normalizeImageUrl(url: string) {
  return url.replace('://upload.wikimedia.org/', '://thumb.wikimedia.org/');
}

export function localImageName(url: string) {
  const clean = normalizeImageUrl(url);
  const ext = (clean.split('?')[0].match(/\.(jpe?g|png|webp|gif)$/i)?.[1] ?? 'jpg').toLowerCase().replace('jpeg', 'jpg');
  return `${createHash('sha1').update(clean).digest('hex').slice(0, 16)}.${ext}`;
}

function isImage(b: Buffer) {
  return (
    (b[0] === 0xff && b[1] === 0xd8) || // jpeg
    b.subarray(0, 4).toString('hex') === '89504e47' || // png
    (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') ||
    b.toString('ascii', 0, 3) === 'GIF'
  );
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Wikimedia only serves standard thumbnail widths; try those when a custom width is rejected. */
function candidateUrls(url: string) {
  const base = normalizeImageUrl(url);
  const m = base.match(/\/(\d+)px-[^/]+$/);
  if (!m) return [base];
  return [base, ...[1280, 960, 500].filter((w) => String(w) !== m[1]).map((w) => base.replace(`/${m[1]}px-`, `/${w}px-`))];
}

async function download(url: string, dest: string) {
  let lastError: Error | null = null;
  for (const candidate of candidateUrls(url)) {
    try {
      return await downloadOne(candidate, dest);
    } catch (err) {
      lastError = err as Error;
      if (!/HTTP 4\d\d/.test(lastError.message)) throw lastError;
    }
  }
  throw lastError ?? new Error('no candidate URL');
}

async function downloadOne(url: string, dest: string) {
  for (let attempt = 1; attempt <= 5; attempt++) {
    const res = await fetch(url, { headers: { 'User-Agent': USER_AGENT } });
    if (res.status === 429 || res.status >= 500) {
      const wait = Number(res.headers.get('retry-after')) * 1000 || attempt * 4000;
      console.warn(`  … ${res.status}, retrying in ${wait / 1000}s`);
      await sleep(wait);
      continue;
    }
    if (res.status === 429) continue;
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    if (!isImage(buf)) throw new Error('response is not an image');
    await writeFile(dest, buf);
    return buf.length;
  }
  throw new Error('gave up after retries');
}

async function collectUrls() {
  const dir = path.join(root, 'prisma', 'seed-data', 'countries');
  const urls = new Set<string>();
  const add = (img?: SeedImage | null) => {
    if (img?.url && /^https?:\/\//.test(img.url)) urls.add(img.url);
  };
  for (const file of (await readdir(dir)).filter((f) => f.endsWith('.ts')).sort()) {
    const p = ((await import(pathToFileURL(path.join(dir, file)).href)) as { default: SeedCountryProfile }).default;
    add(p.cover);
    p.traditions.forEach((t) => add(t.image));
    p.dishes.forEach((d) => add(d.image));
    p.communityPosts.forEach((post) => post.images.forEach(add));
  }
  return [...urls];
}

async function main() {
  await mkdir(outDir, { recursive: true });
  const manifest: Record<string, string> = existsSync(manifestPath) ? JSON.parse(await readFile(manifestPath, 'utf8')) : {};
  const urls = await collectUrls();
  console.log(`📷 ${urls.length} seed images referenced`);

  let downloaded = 0;
  const failed: string[] = [];
  for (const url of urls) {
    const name = localImageName(url);
    const dest = path.join(outDir, name);
    if (existsSync(dest)) {
      manifest[url] = name;
      continue;
    }
    try {
      const bytes = await download(url, dest);
      manifest[url] = name;
      downloaded++;
      console.log(`  ✓ ${name} (${Math.round(bytes / 1024)} KB)`);
      await sleep(400); // be polite to Wikimedia
    } catch (err) {
      failed.push(url);
      console.warn(`  ✗ ${url}: ${(err as Error).message}`);
    }
  }

  await writeFile(manifestPath, JSON.stringify(manifest, null, 2));
  console.log(`✨ ${downloaded} downloaded, ${urls.length - downloaded - failed.length} already cached, ${failed.length} failed`);
  if (failed.length) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
