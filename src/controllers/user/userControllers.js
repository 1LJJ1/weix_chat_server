const userServices = require('../../services/user/userServices')
class UserControllers {
  // 测试接口
  async testUser(req, res) {
    const result = await userServices.testUser()
    console.log(result)
    res.success(result)
  }
}
const userControllers = new UserControllers()
module.exports = userControllers
