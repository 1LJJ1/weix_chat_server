class ConversationSocketHandler {
  constructor(io, socket) {
    this.io = io
    this.socket = socket
    this.initEvents()
  }
  initEvents() {
    // 获取会话列表
    this.socket.on(
      'getConversationsList',
      this.handleGetConversations.bind(this)
    )
    // 更新会话列表
    this.socket.on(
      'update_conversations',
      this.handleUpdateConversations.bind(this)
    )
  }
  handleGetConversations() {}
  handleUpdateConversations() {}
}
module.exports = ConversationSocketHandler
