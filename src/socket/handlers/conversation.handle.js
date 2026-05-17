const { getConversationsListDao } = require('../dao/conversation.dao.js')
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
  }
  async getConversationList() {
    try {
      const conversations = await getConversationsListDao(
        this.socket.userInfo.id
      )
      conversations.forEach(conversation => {
        conversation.last_time = dayjs(conversation.last_time).format(
          'YYYY-MM-DD HH:mm:ss'
        )
      })
      return conversations
    } catch (error) {
      throw error
    }
  }
  async handleGetConversations(_, callback) {
    const isCallbackValid = typeof callback === 'function'
    const reply = payload => {
      if (isCallbackValid) callback(createSocketResponse(payload))
    }
    try {
      const conversations = await this.getConversationList()
      reply({
        message: '获取会话列表成功',
        data: conversations,
      })
    } catch (error) {
      console.error('获取会话列表失败:', error)
      reply({
        message: error?.message || '获取会话列表失败',
        code: 500,
        data: [],
      })
    }
  }
}
module.exports = ConversationSocketHandler
