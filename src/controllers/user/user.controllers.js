const userServices = require('../../services/user/user.services')
const schema = require('../../validator/user.validator')
class UserControllers {
  async registerControllers(req, res, next) {
    try {
      const { value, error } = schema.registerSchema.validate(req.body)
      if (error) {
        const errMsg = error.details[0].message // 核心：提取第一个错误
        return res.fail(errMsg)
      }
      await userServices.registerServices(value)
      return res.success({}, '注册成功')
    } catch (err) {
      return next(err)
    }
  }

  async loginControllers(req, res, next) {
    try {
      const { value, error } = schema.loginSchema.validate(req.body)
      if (error) {
        const errMsg = error.details[0].message // 核心：提取第一个错误
        return res.fail(errMsg)
      }
      const token = await userServices.loginServices(value)
      return res.success(token, '登录成功')
    } catch (err) {
      return next(err)
    }
  }
  // 获取验证码
  async getCodeControllers(req, res, next) {
    try {
      const { value, error } = schema.getCodeSchema.validate(req.query)
      if (error) {
        const errMsg = error.details[0].message // 核心：提取第一个错误
        return res.fail(errMsg)
      }
      const code = await userServices.getCodeServices(value)
      return res.success({ code }, '验证码获取成功')
    } catch (err) {
      return next(err)
    }
  }
  // 获取用户详情
  async getUserInfoControllers(req, res, next) {
    try {
      const userInfo = await userServices.getUserInfoServices({
        userId: req.auth.userId,
      })
      return res.success(userInfo, '用户信息获取成功')
    } catch (err) {
      return next(err)
    }
  }
  // 修改用户信息
  async updateUserInfoControllers(req, res, next) {
    try {
      const { value, error } = schema.userInfoSchema.validate(req.body)
      if (error) {
        const errMsg = error.details[0].message
        return res.fail(errMsg)
      }
      if (Object.keys(value).length === 0)
        return res.fail('请至少提供一个要更新的字段')
      await userServices.updateUserInfoServices(req.auth.userId, value)
      return res.success({}, '用户信息更新成功')
    } catch (err) {
      return next(err)
    }
  }
  // 修改密码
  async updateUserPwdControllers(req, res, next) {
    try {
      const { value, error } = schema.updateUserPwdSchema.validate(req.body)
      if (error) {
        const errMsg = error.details[0].message
        return res.fail(errMsg)
      }
      await userServices.updateUserPwdServices({
        userId: req.auth.userId,
        ...value,
      })
      return res.success({}, '密码更新成功')
    } catch (err) {
      return next(err)
    }
  }
  async uploadAvatarControllers(req, res, next) {
    const filename = req.file.filename
    const protocol = req.protocol
    const host = req.headers.host
    const staticPrefix = '/upload/avatar' // 补充子目录
    return res.success(
      {
        filename,
        url: `${protocol}://${host}${staticPrefix}/${filename}`,
      },
      '上传成功'
    )
  }
  // 查询联系人
  async searchContactsControllers(req, res, next) {
    try {
      const { value, error } = schema.searchContactsSchema.validate(req.query)
      if (error) {
        const errMsg = error.details[0].message
        return res.fail(errMsg)
      }
      const user = await userServices.searchContactsServices(
        value.keyword,
        req.auth.userId
      )
      return res.success(user || [], '查询成功')
    } catch (err) {
      return next(err)
    }
  }
}
const userControllers = new UserControllers()
module.exports = userControllers
