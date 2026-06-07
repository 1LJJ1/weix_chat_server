const Joi = require('joi')
const baseSchema = Joi.object({
  userId: Joi.number().required().messages({
    'any.required': '缺少必要参数userId',
    'number.base': 'userId必须为数字',
  }),
})
const addApplyRecordSchema = baseSchema.append({
  apply_remark: Joi.string().max(100).messages({
    'string.max': 'apply_remark长度不能超过100个字符',
  }),
})
const delApplyRecordSchema = Joi.object({
  applyId: Joi.number().required().messages({
    'any.required': '缺少必要参数applyId',
    'number.base': 'applyId必须为数字',
  }),
})
const confimApplySchema = Joi.object({
  applyId: Joi.number().required().messages({
    'any.required': '缺少必要参数applyId',
    'number.base': 'applyId必须为数字',
  }),
  apply_status: Joi.number().valid(1, 2).required().messages({
    'any.required': '缺少必要参数apply_status',
    'number.base': 'apply_status必须为数字',
    'any.only': 'apply_status只能是1或2',
  }),
})
const updateContactInfoSchema = Joi.object({
  contactId: Joi.number().required().messages({
    'any.required': '缺少必要参数contactId',
    'number.base': 'contactId必须为数字',
  }),
  contactInfo: Joi.object({
    remark_name: Joi.string().max(10).messages({
      'string.max': 'remark_name长度不能超过10个字符',
      'string.empty': 'remark_name不能为空字符串',
    }),
  })
    .min(1)
    .required()
    .messages({
      'object.base': 'contactInfo必须为对象',
      'object.min': 'contactInfo不能为空对象',
      'any.required': 'contactInfo为必填项',
    }),
})

module.exports = {
  baseSchema,
  addApplyRecordSchema,
  delApplyRecordSchema,
  confimApplySchema,
  updateContactInfoSchema,
}
