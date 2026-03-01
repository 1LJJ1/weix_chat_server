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
      return res.success()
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
      return res.success()
    } catch (err) {
      return next(err)
    }
  }
}
const userControllers = new UserControllers()
module.exports = userControllers
