const userServices = require('../../services/user/user.services')
class UserControllers {
  async registerControllers(req, res) {
    const { username, password } = req.body
  }
}
const userControllers = new UserControllers()
module.exports = userControllers
