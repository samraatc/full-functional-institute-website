import Joi from 'joi';

export const contactSchema = Joi.object({
  name:    Joi.string().trim().min(2).max(100).required(),
  email:   Joi.string().email().lowercase().required(),
  phone:   Joi.string().pattern(/^[6-9]\d{9}$/).allow('').messages({
    'string.pattern.base': 'Enter a valid Indian mobile number',
  }),
  subject: Joi.string().trim().max(200).allow(''),
  message: Joi.string().trim().min(10).max(2000).required(),
  source:  Joi.string()
              .valid('contact-page', 'sidebar-widget', 'course-page', 'home')
              .default('contact-page'),
});
