const userHandler = require('./user')

function registerHandlers(io, socket) {
  userHandler(io, socket)
}

module.exports = registerHandlers
