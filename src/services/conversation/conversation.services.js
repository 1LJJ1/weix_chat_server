class ConversationService {
  // 查询会话列表
  async queryConversationListServices(userId) {
    console.log('查询会话列表', userId)
  }
}
const conversationService = new ConversationService()
module.exports = conversationService
