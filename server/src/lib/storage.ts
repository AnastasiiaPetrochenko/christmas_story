import { randomBytes } from 'node:crypto';
import { mkdir, unlink, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { env } from '../config/env.js';
import { HttpError } from '../utils/http-error.js';

export const uploadRoot = path.resolve(env.UPLOAD_DIR);

const SIGNATURES: { mime: string; ext: string; test: (b: Buffer) => boolean }[] = [
  { mime: 'image/jpeg', ext: 'jpg', test: (b) => b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  {
    mime: 'image/png',
    ext: 'png',
    test: (b) => b.length > 8 && b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])),
  },
  {
    mime: 'image/webp',
    ext: 'webp',
    test: (b) => b.length > 12 && b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP',
  },
  { mime: 'image/gif', ext: 'gif', test: (b) => b.length > 6 && /^GIF8[79]a$/.test(b.toString('ascii', 0, 6)) },
];

/** Detects the real image type from file contents (never trusts the client's MIME type or name). */
export function detectImageType(buffer: Buffer) {
  return SIGNATURES.find((s) => s.test(buffer)) ?? null;
}

/**
 * Validates and persists an uploaded image buffer under a random, unguessable
 * file name. Returns the public URL path.
 */
export async function saveImage(file: Express.Multer.File, folder: 'posts' | 'avatars'): Promise<string> {
  const type = detectImageType(file.buffer);
  if (!type) throw HttpError.badRequest(`"${file.originalname}" is not a supported image (JPEG, PNG, WebP or GIF)`);

  const dir = path.join(uploadRoot, folder);
  await mkdir(dir, { recursive: true });
  const name = `${Date.now().toString(36)}-${randomBytes(12).toString('hex')}.${type.ext}`;
  await writeFile(path.join(dir, name), file.buffer, { flag: 'wx' });

  return `${env.PUBLIC_URL.replace(/\/$/, '')}/uploads/${folder}/${name}`;
}

/** Deletes a previously uploaded file if the URL points into our upload folder. */
export async function deleteUploadedFile(url: string | null | undefined) {
  if (!url) return;
  const match = url.match(/\/uploads\/(posts|avatars)\/([a-z0-9-]+\.(?:jpg|png|webp|gif))$/);
  if (!match) return; // external URL (e.g. seeded photo) — nothing to delete
  await unlink(path.join(uploadRoot, match[1], match[2])).catch(() => undefined);
}
