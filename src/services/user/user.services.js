const knex = require('../../db/index')
const {
  queryUserInfoUserName,
  queryUserInfoPhone,
} = require('../../dao/user.dao')
class UserServices {
  async registerServices({ username, password, phone, registerType }) {
    try {
      let result = []
      if (registerType === 1) {
        result = await queryUserInfoUserName({
          username,
          password,
          phone,
          registerType,
        })
      } else {
        result = await queryUserInfoPhone({
          username,
          password,
          phone,
          registerType,
        })
      }
      if (result.length > 0) throw new Error('用户已存在')
      return result
    } catch (err) {
      throw err
    }
  }
}

const userServices = new UserServices()
module.exports = userServices
