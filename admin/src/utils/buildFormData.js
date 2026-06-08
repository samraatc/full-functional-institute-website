/**
 * Build a FormData payload from a values object plus optional File fields.
 * Arrays/objects are JSON-encoded (the server parses them back via
 * parseJsonFields); Dates become ISO strings. Undefined/null are skipped.
 * @param {Record<string, any>} values
 * @param {Record<string, File|undefined>} files  e.g. { photo: file }
 */
export function buildFormData(values = {}, files = {}) {
  const fd = new FormData();
  Object.entries(values).forEach(([key, val]) => {
    if (val === undefined || val === null) return;
    if (val instanceof Date) fd.append(key, val.toISOString());
    else if (Array.isArray(val) || typeof val === 'object') fd.append(key, JSON.stringify(val));
    else fd.append(key, val);
  });
  Object.entries(files).forEach(([field, file]) => {
    if (file) fd.append(field, file);
  });
  return fd;
}
