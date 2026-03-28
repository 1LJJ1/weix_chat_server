class UserSocketHandler {
  constructor(io, socket) {
    this.io = io
    this.socket = socket
    this.initEvents()
  }
  initEvents() {
    this.socket.on('disconnect', this.handleDisconnect.bind(this))
    this.socket.on('error', this.handleError.bind(this))
    this.socket.on('test', this.handleLogin.bind(this))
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

  handleLogin() {
    this.socket.emit('test_response', {
      code: 200,
      message: '登录成功',
      data: { userId: this.socket.userInfo.id },
    })
    console.log(this.socket.userSocketMap)
  }
}

module.exports = UserSocketHandler
