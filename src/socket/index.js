const { Server } = require('socket.io')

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
    socket.on('message', msg => {
      console.log(`收到来自 ${socket.id} 的消息: ${msg}`)
      socket.emit('message', { id: socket.id, msg })
    })
    // 断开连接
    socket.on('disconnect', () => {
      console.log(`客户端 ${socket.id} 已断开`)
    })
  })
  return io
}

module.exports = initSocket
