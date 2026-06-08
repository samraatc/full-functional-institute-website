import Joi from 'joi';

export const admissionSchema = Joi.object({
  studentName: Joi.string().trim().min(2).max(100).required(),
  fatherName:  Joi.string().trim().max(100).allow(''),
  dob:         Joi.date().iso().max('now').required(),
  gender:      Joi.string().valid('male', 'female', 'other'),
  email:       Joi.string().email().lowercase().required(),
  phone:       Joi.string()
                  .pattern(/^[6-9]\d{9}$/)
                  .required()
                  .messages({ 'string.pattern.base': 'Enter a valid Indian mobile number' }),
  address:     Joi.string().trim().max(300).required(),
  district:    Joi.string().trim().max(100).allow(''),
  state:       Joi.string().trim().max(100).default('Bihar'),
  courseId:    Joi.string().hex().length(24).required(),
});

export const admissionStatusSchema = Joi.object({
  status:  Joi.string().valid('pending', 'enrolled', 'rejected', 'completed').required(),
  remarks: Joi.string().trim().max(500).allow(''),
});
