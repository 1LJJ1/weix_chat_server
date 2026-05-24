const concactServices = require('../../services/concact/concact.services')
const schema = require('../../validator/concact.vdlidator')
class ConcactControllers {
  async addContactControllers(req, res, next) {
    try {
      const { value, error } = schema.addBaseSchema.validate(req.body)
      if (error) {
        const errMsg = error.details[0].message
        return res.fail(errMsg)
      }
      const { userId, remarkName, verifyMsg } = req.body
      await concactServices.addContactServices(
        req.auth.userId,
        userId,
        remarkName,
        verifyMsg
      )
      return res.success({}, '发送好友请求成功')
    } catch (err) {
      return next(err)
    }
  }
  async delContactControllers(req, res, next) {
    try {
      const { value, error } = schema.baseSchema.validate(req.body)
      if (error) {
        const errMsg = error.details[0].message
        return res.fail(errMsg)
      }
      const { userId } = req.body
      await concactServices.delContactServices(req.auth.userId, userId)
      return res.success({}, '删除好友成功')
    } catch (err) {
      return next(err)
    }
  }
  async updateContactControllers(req, res, next) {
    try {
      const { value, error } = schema.updateBaseSchema.validate(req.body)
      if (error) {
        const errMsg = error.details[0].message
        return res.fail(errMsg)
      }
      const { userId, remarkName, is_top, is_mute } = req.body
      const updateData = {}
      if (remarkName) updateData.remark_name = remarkName
      if (is_top !== undefined) updateData.is_top = is_top
      if (is_mute !== undefined) updateData.is_mute = is_mute
      if (Object.keys(updateData).length === 0)
        return res.fail('没有要修改的数据')
      const results = await concactServices.updateContactServices(
        req.auth.userId,
        userId,
        updateData
      )
      return res.success({}, '修改好友成功')
    } catch (err) {
      return next(err)
    }
  }
}
const concactControllers = new ConcactControllers()
module.exports = concactControllers
