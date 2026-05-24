const Joi = require('joi')
const baseSchema = Joi.object({
  userId: Joi.number().required().messages({
    'any.required': '缺少必要参数userId',
    'number.base': 'userId必须为数字',
  }),
})
const addBaseSchema = baseSchema.append({
  remarkName: Joi.string().max(8).messages({
    'string.max': 'remarkName长度不能超过8个字符',
  }),
  verifyMsg: Joi.string().max(100).messages({
    'string.max': 'verifyMsg长度不能超过100个字符',
  }),
})
const updateBaseSchema = baseSchema.append({
  remarkName: Joi.string().max(8).messages({
    'string.max': 'remarkName长度不能超过8个字符',
  }),
  is_top: Joi.number().valid(0, 1).messages({
    'number.base': 'is_top必须为数字',
    'any.only': 'is_top只能是0或1',
  }),
  is_mute: Joi.number().valid(0, 1).messages({
    'number.base': 'is_mute必须为数字',
    'any.only': 'is_mute只能是0或1',
  }),
})
const confimApplySchema = baseSchema.append({
  isAgree: Joi.number().valid(0, 1).required().messages({
    'number.base': 'isAgree必须为数字',
    'any.only': 'isAgree只能是0或1',
  }),
})
module.exports = {
  baseSchema,
  addBaseSchema,
  updateBaseSchema,
  confimApplySchema,
}
