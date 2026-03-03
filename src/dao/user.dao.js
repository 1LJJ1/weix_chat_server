const knex = require('../db/index')
module.exports = {
  // 根据用户名查询用户信息
  async queryUserInfoUserName({ username }) {
    return knex('userInfo')
      .select([
        'id',
        'username',
        'age',
        'sex',
        'address',
        'avatar',
        'introduce',
        'phone',
      ])
      .where({ username })
  },
  // 根据手机号查询用户信息
  async queryUserInfoPhone({ phone }) {
    return knex('userInfo')
      .select([
        'id',
        'username',
        'age',
        'sex',
        'address',
        'avatar',
        'introduce',
        'phone',
      ])
      .where({ phone })
  },
  // 创建用户
  async createUser({ username, password, phone }) {
    return knex('userInfo').insert({
      username,
      cryptogram: password,
      phone,
    })
  },
  // 根据用户名和密码查询用户信息（登录验证）
  async queryUserByUsernameAndPassword({ username, password }) {
    return knex('userInfo')
      .select([
        'id',
        'username',
        'age',
        'sex',
        'address',
        'avatar',
        'introduce',
        'phone',
      ])
      .where({ username, cryptogram: password })
  },
  // 根据手机号查询用户信息（登录验证）
  async queryUserByPhoneAndCode({ phone }) {
    return knex('userInfo')
      .select([
        'id',
        'username',
        'age',
        'sex',
        'address',
        'avatar',
        'introduce',
        'phone',
      ])
      .where({ phone })
  },
}
