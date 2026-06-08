/**
 * Express middleware to validate req.body against a Joi schema.
 * Strips unknown fields and uses the sanitised value.
 * @param {import('joi').Schema} schema
 */
export const validate = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true,
  });

  if (error) {
    const errors = error.details.map((d) => ({
      field:   d.path[0],
      message: d.message.replace(/['"]/g, ''),
    }));
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors,
    });
  }

  req.body = value;
  next();
};
