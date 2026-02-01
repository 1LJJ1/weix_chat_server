const knex = require('../../db/index')
class UserServices {
  async testUser() {
    return await knex('userInfo').select('*')
  }
}

const userServices = new UserServices()
module.exports = userServices
