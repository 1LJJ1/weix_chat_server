const jwt = require('jsonwebtoken')
const { generateUniqueUsername, generateCode } = require('../../utils/index')
const {
  queryUserInfoUserName,
  queryUserInfoPhone,
  createUser,
  queryUserByUsernameAndPassword,
  queryUserByPhoneAndCode,
  queryUserById,
  updateUserInfo,
  queryUserPwdById,
  updateUserPwd,
} = require('../../dao/user.dao')
const { queryIsContact } = require('../../dao/concact.dao')
const { redisClient0 } = require('../../db/index')
const { tokenConfig } = require('../../config/index')
class UserServices {
  async registerServices({ username, password, phone, code, registerType }) {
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
        const registerCode = await redisClient0.get(`register:${phone}`)
        if (result.length > 0) throw new Error('手机号已注册')
        if (!registerCode) throw new Error('验证码已过期')
        if (registerCode !== code) throw new Error('验证码错误')
        const randomUsername = await generateUniqueUsername()
        user = await createUser({
          username: randomUsername,
          password: null,
          phone,
        })
      }
      return user
    } catch (err) {
      throw err
    }
  }
  async loginServices({ username, password, phone, code, loginType }) {
    try {
      let token = null
      if (loginType === 1) {
        let result = await queryUserByUsernameAndPassword({
          username,
          password,
        })
        if (result.length === 0) throw new Error('用户名或密码错误')
        token = jwt.sign(
          { userId: result[0].id },
          tokenConfig[process.env.NODE_ENV].secretKey,
          { expiresIn: tokenConfig[process.env.NODE_ENV].expiresIn }
        )
      } else {
        let result = await queryUserByPhoneAndCode({
          phone,
        })
        const loginCode = await redisClient0.get(`login:${phone}`)
        if (result.length === 0) throw new Error('手机号错误')
        if (!loginCode) throw new Error('验证码已过期')
        if (loginCode !== code) throw new Error('验证码错误')
        token = jwt.sign(
          { userId: result[0].id }, //  payload（不建议放敏感信息）
          tokenConfig[process.env.NODE_ENV].secretKey, // 密钥
          { expiresIn: tokenConfig[process.env.NODE_ENV].expiresIn } // 过期时间
        )
      }
      return token
    } catch (err) {
      throw err
    }
  }
  async getCodeServices({ phone, type }) {
    try {
      const code = generateCode(6)
      await redisClient0.setex(`${type}:${phone}`, 300, code)
      return code
    } catch (err) {
      throw err
    }
  }
  async getUserInfoServices({ userId }) {
    try {
      const userInfo = await queryUserById({ userId })
      return userInfo[0]
    } catch (err) {
      throw err
    }
  }
  async updateUserInfoServices({
    userId,
    username,
    age,
    sex,
    address,
    avatar,
    introduce,
    phone,
  }) {
    try {
      const user = await queryUserInfoUserName({ username })
      if (user.length > 0 && user[0].id !== userId)
        throw new Error('用户名已存在')
      const phoneUser = await queryUserInfoPhone({ phone })
      if (phoneUser.length > 0 && phoneUser[0].id !== userId)
        throw new Error('手机号已存在')
      const result = await updateUserInfo({
        userId,
        username,
        age,
        sex,
        address,
        avatar,
        introduce,
        phone,
      })
      return result
    } catch (err) {
      throw err
    }
  }
  async updateUserPwdServices({ userId, oldPwd, newPwd }) {
    try {
      const user = await queryUserPwdById({ userId })
      if (user[0].cryptogram !== oldPwd) throw new Error('旧密码错误')
      const result = await updateUserPwd({ userId, password: newPwd })
      return result
    } catch (err) {
      throw err
    }
  }
  async searchContactsServices(keyword, userId) {
    try {
      let targetUserId = null // 用户Id
      let user = await queryUserInfoUserName({ username: keyword }) // 先根据用户名查询
      targetUserId = user.length > 0 ? user[0].id : null
      if (!targetUserId) {
        const phoneUser = await queryUserInfoPhone({ phone: keyword }) // 再根据手机号查询
        targetUserId = phoneUser.length > 0 ? phoneUser[0].id : null
      }
      if (!targetUserId) return null
      const userInfo = await queryUserById({ userId: targetUserId })
      const isConcat = await queryIsContact({
        userId,
        contactUserId: targetUserId,
      })
      return {
        ...userInfo[0],
        isContact: isConcat.length > 0 ? isConcat[0].isContact : 0,
      }
    } catch (err) {
      throw err
    }
  }
}

const userServices = new UserServices()
module.exports = userServices
