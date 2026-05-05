const { getConversationsList } = require('../dao/conversation.dao.js')
const { createSocketResponse } = require('../utils/index.js')
const dayjs = require('dayjs')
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
  async handleGetConversations(userId, callback) {
    const isCallbackValid = typeof callback === 'function'
    const reply = payload => {
      if (isCallbackValid) {
        callback(createSocketResponse(payload))
      }
    }
    if (userId === undefined || userId === null || userId === '') {
      return reply({
        message: '获取会话列表失败：缺少 userId 参数',
        code: 500,
      })
    }

    try {
      const conversations = await getConversationsList(userId)
      conversations.forEach(conversation => {
        conversation.last_time = dayjs(conversation.last_time).format(
          'YYYY-MM-DD HH:mm:ss'
        )
      })
      reply({
        message: '获取会话列表成功',
        data: conversations,
      })
    } catch (error) {
      reply({
        message: error?.message || '获取会话列表失败',
        code: 500,
      })
    }
  }
  handleUpdateConversations() {}
}
module.exports = ConversationSocketHandler
