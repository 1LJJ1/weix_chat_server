class UserSocketHandler {
  constructor(io, socket) {
    this.io = io
    this.socket = socket
    this.initEvents()
  }
  initEvents() {
    this.socket.on('disconnect', this.handleDisconnect.bind(this))
    this.socket.on('error', this.handleError.bind(this))
    // 业务事件
    this.socket.on('online', this.handleOnLine.bind(this))
  }

  handleDisconnect() {
    console.log(
      `用户${this.socket.userInfo.username}_${this.socket.userInfo.id} 断开连接`
    )
    this.socket.userSocketMap.delete(
      `${this.socket.userInfo.username}_${this.socket.userInfo.id}`
    )
  }
  handleError(err) {
    console.error(
      `用户${this.socket.userInfo.username}_${this.socket.userInfo.id} 发生错误:`,
      err
    )
    this.socket.userSocketMap.delete(
      `${this.socket.userInfo.username}_${this.socket.userInfo.id}`
    )
  }
  handleOnLine() {
    this.socket.customReply('online_response', {
      code: 200,
      message: `用户：${this.socket.userInfo.username}上线成功`,
    })
  }
}

module.exports = UserSocketHandler
