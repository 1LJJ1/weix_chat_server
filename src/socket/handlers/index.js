const UserSocketHandler = require('./user.handler')
const ConversationSocketHandler = require('./conversation.handle')
function registerHandlers(io, socket) {
  // 用户相关事件处理器
  new UserSocketHandler(io, socket)
  // 会话相关事件处理器
  new ConversationSocketHandler(io, socket)
}

module.exports = registerHandlers
