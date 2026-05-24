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
      const results = await concactServices.addContactServices(
        req.auth.userId,
        userId,
        remarkName,
        verifyMsg
      )
      if (results === 0) throw new Error('操作失败')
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
      const results = await concactServices.delContactServices(
        req.auth.userId,
        userId
      )
      if (results === 0) throw new Error('操作失败')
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
  async confimContactApplyControllers(req, res, next) {
    try {
      const { value, error } = schema.confimApplySchema.validate(req.body)
      if (error) {
        const errMsg = error.details[0].message
        return res.fail(errMsg)
      }
      const results = await concactServices.confimContactApplyServices(
        req.auth.userId,
        value.userId,
        value.isAgree
      )
      if (results === 0) throw new Error('操作失败')
      return res.success(
        {},
        value.isAgree === 1 ? '同意好友申请成功' : '拒绝好友申请成功'
      )
    } catch (err) {
      return next(err)
    }
  }
}
const concactControllers = new ConcactControllers()
module.exports = concactControllers
