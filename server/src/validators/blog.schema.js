import Joi from 'joi';

export const blogSchema = Joi.object({
  title:       Joi.string().trim().max(200).required(),
  slug:        Joi.string().trim().lowercase().max(200).required(),
  content:     Joi.string().required(),
  excerpt:     Joi.string().trim().max(300).allow(''),
  author:      Joi.string().trim().default('DCC Infotech'),
  category:    Joi.string().trim().required(),
  tags:        Joi.array().items(Joi.string().trim().lowercase()),
  isPublished: Joi.boolean().default(false),
  seoMeta:     Joi.object({
    title:       Joi.string().allow(''),
    description: Joi.string().allow(''),
    ogImage:     Joi.string().uri().allow(''),
  }),
});
