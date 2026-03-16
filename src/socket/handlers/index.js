const UserSocketHandler = require('./user.handler')
const { createSocketResponse } = require('../utils/index')

function registerHandlers(io, socket) {
  new UserSocketHandler(io, socket, createSocketResponse)
}

module.exports = registerHandlers
