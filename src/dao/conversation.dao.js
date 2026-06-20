const { knex } = require('../db/index')
module.exports = {
  // 查询会话列表
  async queryConversationList(userId) {
    return await knex('conversation')
  },
}
