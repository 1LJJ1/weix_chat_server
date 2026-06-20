const conversationService = require('../../services/conversation/conversation.services')
class ConversationController {
  async queryConversationListController(req, res, next) {
    try {
      const conversationList =
        await conversationService.queryConversationListServices(req.auth.userId)
      return res.success(conversationList, '会话列表查询成功')
    } catch (err) {
      return next(err)
    }
  }
}
const conversationController = new ConversationController()
module.exports = conversationController
