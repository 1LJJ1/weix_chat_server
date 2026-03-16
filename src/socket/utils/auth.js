const jwt = require('jsonwebtoken')
const { tokenConfig } = require('../../config/index')
function verifySocketToken(socket) {
  const token = socket.handshake.auth.token || socket.handshake.query.token
  if (!token) {
    return { valid: false, decoded: null, error: '缺少token' }
  }
  try {
    const decoded = jwt.verify(
      token,
      tokenConfig[process.env.NODE_ENV].secretKey
    )
    return { valid: true, decoded }
  } catch (err) {
    return { valid: false, decoded: null, error: 'token无效或已过期' }
  }
}

module.exports = { verifySocketToken }
