import Joi from 'joi';

const feeSchema = Joi.object({
  lumpsum:     Joi.number().positive().required(),
  instalment:  Joi.string().allow(''),
  description: Joi.string().allow(''),
});

export const courseSchema = Joi.object({
  title:          Joi.string().trim().max(200).required(),
  slug:           Joi.string().trim().lowercase().max(200).required(),
  code:           Joi.string().trim().uppercase().max(20).required(),
  category:       Joi.string().valid('computer', 'university', 'vocational').required(),
  subCategory:    Joi.string().trim().allow(''),
  duration:       Joi.string().trim().required(),
  durationMonths: Joi.number().integer().positive().required(),
  fees:           feeSchema.required(),
  modules:        Joi.array().items(Joi.string().trim()),
  eligibility:    Joi.string().trim().allow(''),
  description:    Joi.string().trim().allow(''),
  thumbnail:      Joi.string().allow(''),
  isFeatured:     Joi.boolean().default(false),
  isActive:       Joi.boolean().default(true),
  displayOrder:   Joi.number().integer().default(0),
  seoMeta:        Joi.object({
    title:       Joi.string().allow(''),
    description: Joi.string().allow(''),
    ogImage:     Joi.string().uri().allow(''),
  }),
});
