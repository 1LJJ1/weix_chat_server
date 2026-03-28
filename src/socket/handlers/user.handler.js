class UserSocketHandler {
  constructor(io, socket) {
    this.io = io
    this.socket = socket
    this.initEvents()
  }
  initEvents() {
    this.socket.on('disconnect', this.handleDisconnect.bind(this))
    this.socket.on('test', this.handleLogin.bind(this))
  }

  handleDisconnect() {
    console.log(`用户端 ${this.socket.id} 断开连接`)
  }

  handleLogin() {
    this.socket.emit('test_response', {
      code: 200,
      message: '登录成功',
      data: { userId: this.socket.id },
    })
  }
}

module.exports = UserSocketHandler
