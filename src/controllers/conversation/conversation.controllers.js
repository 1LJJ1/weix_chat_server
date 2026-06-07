const conversationService = require('../../services/conversation/conversation.services')
class ConversationController {
  async queryConversationListController(req, res) {
    await conversationService.queryConversationListServices()
  }
}
const conversationController = new ConversationController()
module.exports = conversationController
