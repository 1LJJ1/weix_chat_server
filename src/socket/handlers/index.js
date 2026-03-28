const UserSocketHandler = require('./user.handler')

function registerHandlers(io, socket) {
  new UserSocketHandler(io, socket)
}

module.exports = registerHandlers
