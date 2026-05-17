const { Server } = require('socket.io')
const registerHandlers = require('./handlers/index')
const { verifySocketToken, registerResponseMethods } = require('./utils/index')
const { queryUserById } = require('../dao/user.dao')
const { redisClient1: redisAdapterClient } = require('../db/index')

function initSocket(server) {
  const io = new Server(server, {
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
    const [user] = await queryUserById({ userId: decoded.userId })
    await redisAdapterClient.set(
      `${user.username}_${decoded.userId}`,
      socket.id
    ) // 存储映射
    socket.userInfo = user
    // 为当前 socket 实例注册统一响应方法
    registerResponseMethods(io, socket)
    // 全局注册事件处理器
    registerHandlers(io, socket)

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
      console.log('服务端触发错误啦', err)
    })
  })

  return io
}

module.exports = initSocket
