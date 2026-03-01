const { generateUniqueUsername } = require('../../utils/index')
const {
  queryUserInfoUserName,
  queryUserInfoPhone,
  createUser,
} = require('../../dao/user.dao')
class UserServices {
  async registerServices({ username, password, phone, registerType }) {
    try {
      let user = null
      if (registerType === 1) {
        let result = await queryUserInfoUserName({
          username,
        })
        if (result.length > 0) throw new Error('用户已存在')
        user = await createUser({ username, password })
      } else {
        let result = await queryUserInfoPhone({
          phone,
        })
        if (result.length > 0) throw new Error('手机号已存在')
        const randomUsername = await generateUniqueUsername()
        user = await createUser({ username: randomUsername, password, phone })
      }
      return user
    } catch (err) {
      throw err
    }
  }
  async loginServices() {
    return null
  }
}

const userServices = new UserServices()
module.exports = userServices
