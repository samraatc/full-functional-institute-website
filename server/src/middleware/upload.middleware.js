import multer from 'multer';
import path from 'path';

const ALLOWED_MIME  = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
const ALLOWED_EXT   = ['.jpg', '.jpeg', '.png', '.webp', '.pdf'];
const IMAGE_ONLY_MIME = ['image/jpeg', 'image/png', 'image/webp'];
const IMAGE_ONLY_EXT  = ['.jpg', '.jpeg', '.png', '.webp'];

const makeFilter = (mimes, exts) => (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  if (!mimes.includes(file.mimetype) || !exts.includes(ext)) {
    return cb(new Error(`File type not allowed. Accepted: ${exts.join(', ')}`), false);
  }
  cb(null, true);
};

/** Accepts images and PDFs up to 5MB */
export const upload = multer({
  storage: multer.memoryStorage(),
  limits:  { fileSize: 5 * 1024 * 1024 },
  fileFilter: makeFilter(ALLOWED_MIME, ALLOWED_EXT),
});

/** Accepts images only up to 2MB */
export const uploadImage = multer({
  storage: multer.memoryStorage(),
  limits:  { fileSize: 2 * 1024 * 1024 },
  fileFilter: makeFilter(IMAGE_ONLY_MIME, IMAGE_ONLY_EXT),
});
