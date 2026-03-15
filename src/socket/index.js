const { Server } = require('socket.io')
const createServer = require('../bin/www')
const registerHandlers = require('./handlers')
const io = new Server(createServer, {
  path: '/socket.io',
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
    allowedHeaders: '*', // 允许所有自定义头
  },
})

io.on('connection', socket => {
  console.log(`客户端 ${socket.id} 已连接`)

  registerHandlers(io, socket)

  // 基础断开事件
  socket.on('disconnect', () => {
    console.log(`客户端 ${socket.id} 已断开`)
  })
})

module.exports = io
