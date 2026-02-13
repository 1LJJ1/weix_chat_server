const Joi = require('joi')
const registerSchema = Joi.object({
  username: Joi.string().allow('').min(3).max(8).messages({
    'string.base': '用户名必须是字符串',
    'string.empty': '用户名不能为空',
    'string.min': '用户名长度必须至少为3个字符',
    'string.max': '用户名长度不能超过8个字符',
  }),
  password: Joi.string().required().min(6).max(12).messages({
    'string.base': '密码必须是字符串',
    'string.empty': '密码不能为空',
    'any.required': '密码是必填项',
    'string.min': '密码长度必须至少为6个字符',
    'string.max': '密码长度不能超过12个字符',
  }),
  phone: Joi.string()
    .when('registerType', {
      is: 2,
      then: Joi.string()
        .pattern(/^1[3-9]\d{9}$/)
        .required() //  必须填
        .messages({
          'string.pattern.base': '手机号格式不正确',
          'any.required': '手机号注册时，手机号为必填项',
          'string.empty': '手机号不能为空',
        }),
      otherwise: Joi.string()
        .pattern(/^1[3-9]\d{9}$/) // 若填了手机号，仍校验格式；不填则允许
        .allow('')
        .messages({
          'string.pattern.base': '手机号格式不正确',
        }),
    })
    .messages({
      'string.base': '手机号必须是字符串',
    }),
  registerType: Joi.number().valid(1, 2).required().messages({
    'number.base': '注册类型必须是数字',
    'any.required': '注册类型是必填项',
    'any.only': '注册类型必须是1或2',
  }), // 1:用户名注册 2:手机号注册
})
module.exports = {
  registerSchema,
}
