const { NOTIFY, NOTIFY_TYPE } = require('./constant')
// 会话更新通知函数
function emitConversationUpdated(socket) {
  socket.emit(NOTIFY, {
    type: NOTIFY_TYPE.CONVERSATION_UPDATED,
  })
}
module.exports = {
  emitConversationUpdated,
}
