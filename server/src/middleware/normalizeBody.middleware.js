/**
 * When a request is sent as multipart/form-data (e.g. an image upload), all
 * non-file fields arrive as strings. Complex fields (arrays/objects) are sent
 * JSON-encoded by the client; this middleware parses the named fields back
 * into real arrays/objects so downstream Joi validation works as with JSON.
 * Fields that are already objects/arrays (plain JSON requests) are left alone.
 * @param {string[]} fields
 */
export const parseJsonFields = (fields = []) => (req, res, next) => {
  for (const f of fields) {
    if (typeof req.body?.[f] === 'string') {
      const v = req.body[f].trim();
      if (v === '') { delete req.body[f]; continue; }
      try { req.body[f] = JSON.parse(v); } catch { /* leave as-is */ }
    }
  }
  next();
};
