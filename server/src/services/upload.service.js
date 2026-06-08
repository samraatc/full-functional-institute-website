import { Readable } from 'stream';
import { cloudinary } from '../config/cloudinary.js';

/**
 * Upload a buffer to Cloudinary.
 * @param {Buffer} buffer
 * @param {object} options - Cloudinary upload options
 * @returns {Promise<import('cloudinary').UploadApiResponse>}
 */
export const uploadBuffer = (buffer, options = {}) =>
  new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: 'dccinfotech',
        ...options,
        transformation: [{ quality: 'auto', fetch_format: 'auto' }],
      },
      (err, result) => (err ? reject(err) : resolve(result))
    );
    Readable.from(buffer).pipe(stream);
  });

/**
 * Delete a file from Cloudinary by public_id.
 * @param {string} publicId
 * @param {'image'|'raw'} [resourceType='image']
 */
export const deleteFile = (publicId, resourceType = 'image') =>
  cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
