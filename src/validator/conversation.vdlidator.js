const Joi = require('joi')
const baseSchema = Joi.object({
  userId: Joi.number().required().messages({
    'any.required': '缺少必要参数userId',
    'number.base': 'userId必须为数字',
  }),
})
module.exports = {
  baseSchema,
}
