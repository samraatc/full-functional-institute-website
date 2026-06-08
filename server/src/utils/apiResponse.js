/**
 * Standard success response envelope.
 * @param {string} message
 * @param {*} data
 * @param {object} [pagination]
 */
export const successResponse = (message, data = null, pagination = null) => {
  const response = { success: true, message };
  if (data !== null) response.data = data;
  if (pagination !== null) response.pagination = pagination;
  return response;
};

/**
 * Build pagination meta from query params + total count.
 */
export const buildPagination = (page, limit, total) => ({
  page: Number(page),
  limit: Number(limit),
  total,
  pages: Math.ceil(total / limit),
});
