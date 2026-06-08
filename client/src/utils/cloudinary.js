/**
 * Cloudinary responsive image helpers.
 *
 * Usage:
 *   import { cloudinaryUrl, CloudinaryImage } from '../utils/cloudinary';
 *
 *   // Single URL
 *   const src = cloudinaryUrl(publicId, { width: 800, quality: 'auto' });
 *
 *   // Responsive <img> component
 *   <CloudinaryImage publicId="dccinfotech/courses/dca" alt="DCA Course" />
 */

const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'dccinfotech';
const BASE = `https://res.cloudinary.com/${CLOUD_NAME}/image/upload`;

/**
 * Build a Cloudinary URL with transformation params.
 * @param {string} publicId
 * @param {{ width?: number, height?: number, crop?: string, quality?: string|number, format?: string }} opts
 */
export const cloudinaryUrl = (publicId, opts = {}) => {
  if (!publicId) return '';
  const transforms = [];
  if (opts.width)   transforms.push(`w_${opts.width}`);
  if (opts.height)  transforms.push(`h_${opts.height}`);
  if (opts.crop)    transforms.push(`c_${opts.crop}`);
  transforms.push(`q_${opts.quality ?? 'auto'}`);
  transforms.push(`f_${opts.format ?? 'auto'}`);
  return `${BASE}/${transforms.join(',')}/${publicId}`;
};

/**
 * Responsive <img> with srcSet at 400w / 800w / 1200w.
 * Only use when you have the Cloudinary publicId (not a secure_url).
 */
export const CloudinaryImage = ({
  publicId,
  alt,
  className = '',
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw',
  ...rest
}) => {
  if (!publicId) return null;
  return (
    <img
      src={cloudinaryUrl(publicId, { width: 800 })}
      srcSet={`
        ${cloudinaryUrl(publicId, { width: 400  })} 400w,
        ${cloudinaryUrl(publicId, { width: 800  })} 800w,
        ${cloudinaryUrl(publicId, { width: 1200 })} 1200w
      `}
      sizes={sizes}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={className}
      {...rest}
    />
  );
};
