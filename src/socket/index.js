const { Server } = require('socket.io')
const { verifySocketToken } = require('./utils/index')
const { redisClient1: redisAdapterClient } = require('../db/index')
let io = null
function initSocket(server) {
  io = new Server(server, {
    path: '/socket.io',
    cors: {
      origin: '*',
      methods: ['GET', 'POST'],
      allowedHeaders: '*',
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
  io.on('connection', async socket => {
    const { decoded } = verifySocketToken(socket)
    await redisAdapterClient.set(`user:socket:${decoded.userId}`, socket.id)
    // 客户端完全断开后触发（socket 已离开所有房间，socket.rooms 仅保留自身 ID）
    socket.on('disconnect', async () => {
      await redisAdapterClient.del(`user:socket:${decoded.userId}`)
    })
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
      console.log('socket.use抛出错误', err)
    })
  })

  return io
}

module.exports = {
  initSocket,
  getIO() {
    if (!io) {
      console.error('获取 io 实例失败：未初始化')
      return null
    }
    return io
  },
}
