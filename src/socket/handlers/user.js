function userHandler(io, socket) {
  socket.on('user-login', userId => {
    socket.userId = userId
    io.emit('user-online', { userId, online: true })
    console.log(`用户 ${userId} 上线，socket.id: ${socket.id}`)
  })
}

module.exports = userHandler
