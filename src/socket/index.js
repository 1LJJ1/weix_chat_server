const { Server } = require('socket.io')
const registerHandlers = require('./handlers/index')
const { verifySocketToken, createSocketResponse } = require('./utils/index')
function initSocket(server) {
  const io = new Server(server, {
    path: '/socket.io',
    cors: {
      origin: '*',
      methods: ['GET', 'POST'],
      allowedHeaders: '*', // 允许所有自定义头
    },
  })
  // 全局中间件，验证连接的合法性
  io.use((socket, next) => {
    const { valid } = verifySocketToken(socket)
    if (!valid) {
      const err = new Error('token无效')
      err.code = 401
      return next(err)
    }
    next()
  })
  io.on('connection', socket => {
    socket.use(([event, ...args], next) => {
      const { valid } = verifySocketToken(socket)
      if (!valid) {
        const err = new Error('token无效')
        err.code = 401
        return next(err)
      }
      next()
    })
    socket.on('error', err => {
      if (err && err.code === 401) {
        socket.disconnect()
      }
    })
    // 全局emit发送拦截，统一处理出站事件格式
    socket.onAnyOutgoing((event, ...arg) => {
      const ignoreEvents = [
        'connect',
        'disconnect',
        'disconnecting',
        'error',
        'connect_error',
        'connect_timeout',
        'reconnect',
        'reconnect_attempt',
        'reconnecting',
        'reconnect_error',
        'reconnect_failed',
      ]
      // 内置事件直接跳过，不做任何处理
      if (ignoreEvents.includes(event)) return
      const [{ message, code, data }] = arg
      const response = createSocketResponse(message, code, data)
      arg[0] = response
    })
    // 统一注册模块事件处理器
    registerHandlers(io, socket)
  })

  return io
}

module.exports = initSocket
