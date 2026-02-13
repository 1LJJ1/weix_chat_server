const knex = require('../db/index')
module.exports = {
  // 根据用户名查询用户信息
  async queryUserInfoUserName({ username, password, phone, registerType }) {
    return knex('userInfo')
      .select({
        id: 'id',
        username: 'username',
        age: 'age',
        sex: 'sex',
        address: 'address',
        avatar: 'avatar',
        introduce: 'introduce',
        phone: 'phone',
      })
      .where({ username })
  },
  // 根据手机号查询用户信息
  async queryUserInfoPhone({ username, password, phone, registerType }) {
    return knex('userInfo')
      .select({
        id: 'id',
        username: 'username',
        age: 'age',
        sex: 'sex',
        address: 'address',
        avatar: 'avatar',
        introduce: 'introduce',
        phone: 'phone',
      })
      .where({ phone })
  },
}
