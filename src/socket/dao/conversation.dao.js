const fs = require('fs')
const path = require('path')
const { knex } = require('../../db/index')
module.exports = {
  // 获取会话列表
  async getConversationsListDao(userId) {
    try {
      const conversationsSqlPath = path.join(
        __dirname,
        '../../sql/conversation.sql'
      )
      const conversationsSql = fs.readFileSync(conversationsSqlPath, 'utf-8')
      const [conversations] = await knex.raw(conversationsSql, {
        userId,
      })
      return conversations
    } catch (error) {
      throw error
    }
  },
}
