const concactServices = require('../../services/concact/concact.services')
class ConcactControllers {
  async addContactControllers(req, res, next) {
    try {
      const { userId, contactUserId, remarkName, verifyMsg } = req.body
      if (!userId || !contactUserId) return res.fail('缺少必要参数')
      const results = await concactServices.addContactServices(
        userId,
        contactUserId,
        remarkName,
        verifyMsg
      )
      return res.success({}, '发送好友请求成功')
    } catch (err) {
      return next(err)
    }
  }
}
const concactControllers = new ConcactControllers()
module.exports = concactControllers
