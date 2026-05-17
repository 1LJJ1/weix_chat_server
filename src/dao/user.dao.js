const { knex } = require('../db/index')
module.exports = {
  // 根据用户名查询用户信息
  async queryUserInfoUserName({ username }) {
    return knex('userInfo')
      .select(['id', 'username'])
      .where({ username, is_deleted: 0 })
  },
  // 根据手机号查询用户信息
  async queryUserInfoPhone({ phone }) {
    return knex('userInfo')
      .select(['id', 'phone'])
      .where({ phone, is_deleted: 0 })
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
      .select(['id', 'username'])
      .where({ username, cryptogram: password })
  },
  // 根据手机号查询用户信息（登录验证）
  async queryUserByPhoneAndCode({ phone }) {
    return knex('userInfo').select(['id', 'phone']).where({ phone })
  },
  // 根据用户ID查询用户信息
  async queryUserById({ userId }) {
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
      .where({ id: userId })
  },
  async updateUserInfo({
    userId,
    username,
    age,
    sex,
    address,
    avatar,
    introduce,
    phone,
  }) {
    return knex('userInfo').where({ id: userId }).update({
      username,
      age,
      sex,
      address,
      avatar,
      introduce,
      phone,
    })
  },
  async updateUserPwd({ userId, password }) {
    return knex('userInfo').where({ id: userId }).update({
      cryptogram: password,
    })
  },
  // 根据id查询密码
  async queryUserPwdById({ userId }) {
    return knex('userInfo').select(['cryptogram']).where({ id: userId })
  },
}
