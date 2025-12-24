"use strict";

const Joi = require("joi");

const contactSchema = Joi.object({
  name: Joi.string().min(2).max(80).required(),
  email: Joi.string().email().required(),
  phone: Joi.string()
    .pattern(/^[0-9]{10,15}$/)
    .allow("", null),
  message: Joi.string().min(10).max(1000).required(),
});

const validateContact = (payload) => contactSchema.validate(payload, { abortEarly: false });

module.exports = { validateContact };


