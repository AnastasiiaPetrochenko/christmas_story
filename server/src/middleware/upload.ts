import multer from 'multer';
import { HttpError } from '../utils/http-error.js';

const ALLOWED = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);

export const MAX_POST_IMAGES = 6;

/**
 * Files are buffered in memory (bounded by size/count limits) so their content
 * can be verified by magic bytes before anything touches the disk.
 */
export const imageUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: MAX_POST_IMAGES, fields: 40, fieldSize: 64 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (ALLOWED.has(file.mimetype)) cb(null, true);
    else cb(HttpError.badRequest('Only JPEG, PNG, WebP or GIF images are allowed'));
  },
});
