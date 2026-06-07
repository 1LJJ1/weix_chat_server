const concactServices = require('../../services/concact/concact.services')
const schema = require('../../validator/concact.vdlidator')

class ConcactControllers {
  // 发送好友申请
  async addContactApplyControllers(req, res, next) {
    try {
      const { value, error } = schema.addApplyRecordSchema.validate(req.body)
      if (error) {
        const errMsg = error.details[0].message
        return res.fail(errMsg)
      }
      const { userId, apply_remark } = req.body
      const results = await concactServices.addApplyContactServices(
        req.auth.userId,
        userId,
        apply_remark
      )
      if (results === 0) throw new Error('操作失败')
      return res.success({}, '发送好友请求成功')
    } catch (err) {
      return next(err)
    }
  }
  // 查询申请记录
  async queryApplyRecordControllers(req, res, next) {
    try {
      const results = await concactServices.queryApplyRecordServices(
        req.auth.userId
      )
      return res.success(results, '查询申请记录成功')
    } catch (err) {
      return next(err)
    }
  }
  // 确认好友申请
  async confirmApplyRecordControllers(req, res, next) {
    try {
      const { value, error } = schema.confimApplySchema.validate(req.body)
      if (error) {
        const errMsg = error.details[0].message
        return res.fail(errMsg)
      }
      const { applyId, apply_status } = req.body
      await concactServices.confirmApplyRecordServices(
        applyId,
        req.auth.userId,
        apply_status
      )
      return res.success({}, '操作成功')
    } catch (err) {
      return next(err)
    }
  }
  // 删除好友申请记录
  async deleteApplyRecordControllers(req, res, next) {
    try {
      const { value, error } = schema.delApplyRecordSchema.validate(req.body)
      if (error) {
        const errMsg = error.details[0].message
        return res.fail(errMsg)
      }
      const { applyId } = req.body
      await concactServices.deleteApplyRecordServices(applyId, req.auth.userId)
      return res.success({}, '删除好友申请记录成功')
    } catch (err) {
      return next(err)
    }
  }
  // 联系人列表
  async queryContactListControllers(req, res, next) {
    try {
      const results = await concactServices.queryContactListServices(
        req.auth.userId
      )
      return res.success(results, '查询联系人列表成功')
    } catch (err) {
      return next(err)
    }
  }
  // 更新联系人信息
  async updateContactInfoControllers(req, res, next) {
    try {
      const { value, error } = schema.updateContactInfoSchema.validate(req.body)
      if (error) {
        const errMsg = error.details[0].message
        return res.fail(errMsg)
      }
      const { contactId, contactInfo } = req.body
      await concactServices.updateContactInfoServices(
        contactId,
        req.auth.userId,
        contactInfo
      )
      return res.success({}, '更新联系人信息成功')
    } catch (err) {
      return next(err)
    }
  }
}
const concactControllers = new ConcactControllers()
module.exports = concactControllers
