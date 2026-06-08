import Joi from 'joi';

export const franchiseSchema = Joi.object({
  ownerName: Joi.string().trim().min(2).max(100).required(),
  orgName:   Joi.string().trim().max(200).required(),
  email:     Joi.string().email().lowercase().required(),
  phone:     Joi.string().pattern(/^[6-9]\d{9}$/).required().messages({
    'string.pattern.base': 'Enter a valid Indian mobile number',
  }),
  altPhone:  Joi.string().allow(''),
  address:   Joi.string().trim().max(300).allow(''),
  district:  Joi.string().trim().required(),
  state:     Joi.string().trim().required(),
  pincode:   Joi.string().pattern(/^\d{6}$/).allow(''),
  message:   Joi.string().trim().max(1000).allow(''),
});
