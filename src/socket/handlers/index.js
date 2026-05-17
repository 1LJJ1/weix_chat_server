const UserSocketHandler = require('./user.handler')
const ConversationSocketHandler = require('./conversation.handle')
const ContactSocketHandler = require('./contact.handler')
function registerHandlers(io, socket) {
  // 用户相关事件处理器
  new UserSocketHandler(io, socket)
  // 会话相关事件处理器
  new ConversationSocketHandler(io, socket)
  // 联系人相关事件处理器
  new ContactSocketHandler(io, socket)
}

module.exports = registerHandlers
