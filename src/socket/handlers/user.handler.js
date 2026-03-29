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
    console.log(`用户端 ${this.socket.userId} 断开连接`)
    userSocketMap.delete(
      `${this.socket.userInfo.username}_${this.socket.userInfo.id}`
    )
  }
  handleError(err) {
    console.error(`用户端 ${this.socket.userId} 发生错误:`, err)
    userSocketMap.delete(
      `${this.socket.userInfo.username}_${this.socket.userInfo.id}`
    )
  }
  handleOnLine() {
    this.socket.emit('online_response', {
      code: 200,
      message: '上线成功',
    })
  }
}

module.exports = UserSocketHandler
