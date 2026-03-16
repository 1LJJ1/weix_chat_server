const { verifySocketToken } = require('../utils/index')

class UserSocketHandler {
  constructor(io, socket, createSocketResponse) {
    this.io = io
    this.socket = socket
    this.send = createSocketResponse
    this.authJwt()
  }
  authJwt() {
    const { valid, decoded, error } = verifySocketToken(this.socket)
    if (!valid) {
      this.socket.emit(
        'error',
        this.send(1, error || '身份验证失败，请重新登录')
      )
      this.socket.disconnect()
    } else {
      console.log(
        `用户端 ${this.socket.id} 验证成功，用户ID：${decoded.userId}`
      )
      this.initEvents()
    }
  }
  initEvents() {
    this.socket.on('disconnect', this.handleDisconnect)
    this.socket.on('test', data => this.handleLogin(data))
  }

  handleDisconnect(socket) {
    console.log(`用户端 ${this.socket.id} 断开连接`)
  }

  handleLogin(data) {
    console.log(`用户端 ${this.socket.id} 发送登录请求，数据：`, data)
    this.socket.emit(
      'test_response',
      this.send(0, '登录成功', { userId: this.socket.id })
    )
  }
}

module.exports = UserSocketHandler
