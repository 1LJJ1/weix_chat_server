const Joi = require('joi')
const registerSchema = Joi.object({
  username: Joi.string()
    .trim() // 去除前后空格
    .alphanum() // 仅允许字母+数字
    .min(3) // 3-8位
    .max(8)
    .required()
    .messages({
      // 用户名中文错误提示
      'string.alphanum': '用户名仅允许字母和数字',
      'string.min': '用户名长度不能小于3位',
      'string.max': '用户名长度不能超过8位',
      'any.required': '用户名不能为空',
      'string.empty': '用户名不能为空',
    }),
  password: Joi.string()
    .pattern(/^(?=.*[a-zA-Z])(?=.*\d)[a-zA-Z\d]{6,12}$/)
    .required()
    .messages({
      // 密码中文错误提示（精准匹配规则）
      'string.pattern.base': '密码必须为6-12位，且同时包含字母和数字',
      'any.required': '密码不能为空',
    }),
})

module.exports = {
  registerSchema,
}
