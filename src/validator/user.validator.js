const Joi = require('joi')
let commentsSchemaObj = {
  password: Joi.string().required().min(6).max(12).messages({
    'string.base': '密码必须是字符串',
    'string.empty': '密码不能为空',
    'any.required': '密码是必填项',
    'string.min': '密码长度必须至少为6个字符',
    'string.max': '密码长度不能超过12个字符',
  }),
}
const registerSchema = Joi.object({
  username: Joi.string()
    .min(3)
    .max(12)
    .when('registerType', {
      is: 1,
      then: Joi.required().messages({
        'any.required': '用户名是必填项',
        'string.empty': '用户名不能为空',
      }),
      otherwise: Joi.allow(''),
    })
    .messages({
      'string.base': '用户名必须是字符串',
      'string.min': '用户名长度必须至少为3个字符',
      'string.max': '用户名长度不能超过12个字符',
    }),
  password: commentsSchemaObj.password,
  phone: Joi.string()
    .pattern(/^1[3-9]\d{9}$/) // 公共格式校验提至外层
    .when('registerType', {
      is: 2,
      then: Joi.required().messages({
        'any.required': '手机号注册时，手机号为必填项',
        'string.empty': '手机号不能为空',
      }),
      otherwise: Joi.allow(''), // 非必填场景仅允许空值
    })
    .messages({
      'string.base': '手机号必须是字符串',
      'string.pattern.base': '手机号格式不正确',
    }),
  code: Joi.string().when('registerType', {
    is: 2,
    then: Joi.required().messages({
      'any.required': '手机号注册时，验证码为必填项',
      'string.empty': '验证码不能为空',
    }),
    otherwise: Joi.allow(''),
  }),
  registerType: Joi.number().valid(1, 2).required().messages({
    'number.base': '注册类型必须是数字',
    'any.required': '注册类型是必填项',
    'any.only': '注册类型必须是1或2',
  }), // 1:用户名注册 2:手机号注册
})
const loginSchema = Joi.object({
  username: Joi.string()
    .min(3)
    .max(12)
    .when('loginType', {
      is: 1,
      then: Joi.required().messages({
        'any.required': '用户名是必填项',
        'string.empty': '用户名不能为空',
      }),
      otherwise: Joi.allow(''),
    })
    .messages({
      'string.base': '用户名必须是字符串',
      'string.min': '用户名长度必须至少为3个字符',
      'string.max': '用户名长度不能超过12个字符',
    }),
  password: commentsSchemaObj.password,
  phone: Joi.string()
    .pattern(/^1[3-9]\d{9}$/) // 公共格式校验提至外层
    .when('loginType', {
      is: 2,
      then: Joi.required().messages({
        'any.required': '手机号登录时，手机号为必填项',
        'string.empty': '手机号不能为空',
      }),
      otherwise: Joi.allow(''), // 非必填场景仅允许空值
    })
    .messages({
      'string.base': '手机号必须是字符串',
      'string.pattern.base': '手机号格式不正确',
    }),
  code: Joi.string()
    .when('loginType', {
      is: 2,
      then: Joi.required().messages({
        'any.required': '验证码登录时，验证码为必填项',
        'string.empty': '验证码不能为空',
      }),
      otherwise: Joi.allow(''), // 非必填场景仅允许空值
    })
    .messages({
      'string.base': '验证码必须是字符串',
    }),
  loginType: Joi.number().valid(1, 2).required().messages({
    'number.base': '登录类型必须是数字',
    'any.required': '登录类型是必填项',
    'any.only': '登录类型必须是1或2',
  }), // 1:用户名登录 2:手机号登录
})
const getCodeSchema = Joi.object({
  phone: Joi.string()
    .pattern(/^1[3-9]\d{9}$/)
    .required()
    .messages({
      'string.base': '手机号必须是字符串',
      'string.empty': '手机号不能为空',
      'any.required': '手机号是必填项',
      'string.pattern.base': '手机号格式不正确',
    }),
  type: Joi.string().valid('register', 'login').required().messages({
    'string.base': '类型必须是字符串',
    'any.required': '类型是必填项',
    'any.only': '类型必须是register或login',
  }),
})
const phoneSchema = Joi.string()
  .pattern(/^1[3-9]\d{9}$/)
  .required()
  .messages({
    'string.base': '手机号必须是字符串',
    'string.empty': '手机号不能为空',
    'any.required': '手机号是必填项',
    'string.pattern.base': '手机号格式不正确',
  })
const userInfoSchema = Joi.object({
  username: Joi.string().required().min(3).max(12).messages({
    'string.required': '用户名是必填项',
    'string.base': '用户名必须是字符串',
    'string.min': '用户名长度必须至少为3个字符',
    'string.max': '用户名长度不能超过12个字符',
  }),
  age: Joi.number().integer().min(0).max(150).messages({
    'number.base': '年龄必须是数字',
    'number.integer': '年龄必须是整数',
    'number.min': '年龄不能小于0',
    'number.max': '年龄不能大于150',
  }),
  sex: Joi.string().allow('').valid('男', '女', '未知').messages({
    'string.base': '性别必须是字符串',
    'any.only': '性别必须是男、女或未知',
  }),
  address: Joi.string().allow('').max(255).messages({
    'string.base': '地址必须是字符串',
    'string.max': '地址长度不能超过255个字符',
  }),
  avatar: Joi.string().allow('').uri().messages({
    'string.base': '头像必须是字符串',
    'string.uri': '头像必须是有效的URL',
  }),
  introduce: Joi.string().allow('').max(500).messages({
    'string.base': '简介必须是字符串',
    'string.max': '简介长度不能超过500个字符',
  }),
  phone: Joi.string()
    .allow('')
    .pattern(/^1[3-9]\d{9}$/)
    .messages({
      'string.pattern.base': '手机号格式不正确',
    }),
})
const updateUserPwdSchema = Joi.object({
  oldPwd: Joi.string().required().min(6).max(12).messages({
    'string.required': '旧密码是必填项',
    'string.min': '旧密码长度必须在6到12个字符之间',
    'string.max': '旧密码长度必须在6到12个字符之间',
  }),
  newPwd: Joi.string().required().min(6).max(12).messages({
    'string.required': '新密码是必填项',
    'string.min': '新密码长度必须在6到12个字符之间',
    'string.max': '新密码长度必须在6到12个字符之间',
  }),
})
const searchContactsSchema = Joi.object({
  keyword: Joi.string().required().min(1).max(50).messages({
    'string.base': '搜索关键词必须是字符串',
    'string.empty': '搜索关键词不能为空',
    'any.required': '搜索关键词是必填项',
    'string.min': '搜索关键词长度必须至少为1个字符',
    'string.max': '搜索关键词长度不能超过50个字符',
  }),
})

module.exports = {
  registerSchema,
  loginSchema,
  phoneSchema,
  getCodeSchema,
  userInfoSchema,
  updateUserPwdSchema,
  searchContactsSchema,
}
