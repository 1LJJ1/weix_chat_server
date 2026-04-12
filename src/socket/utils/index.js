const { registerResponseMethods } = require('./registerSocketResponse')
const { verifySocketToken } = require('./auth')

module.exports = {
  registerResponseMethods,
  verifySocketToken,
}
