const { Server } = require('socket.io')
const registerHandlers = require('./handlers/index')
function initSocket(server) {
  const io = new Server(server, {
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
  })
  return io
}

module.exports = initSocket
