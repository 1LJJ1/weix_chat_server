const { knex } = require('../db/index')
/**
 * 生成唯一随机用户名（结合数据库去重）
 * @param {number} minLen - 最小长度
 * @param {number} maxLen - 最大长度
 * @param {number} maxRetry - 最大重试次数（避免死循环）
 * @returns {string} 唯一的随机用户名
 */
async function generateUniqueUsername(minLen = 3, maxLen = 12, maxRetry = 10) {
  // 复用基础版生成逻辑
  const generate = () => {
    const charPool = 'abcdefghijkmnpqrstuvwxyz23456789'
    const len = Math.floor(Math.random() * (maxLen - minLen + 1)) + minLen
    let username = ''
    for (let i = 0; i < len; i++) {
      const randomIndex = Math.floor(Math.random() * charPool.length)
      username += charPool[randomIndex]
    }
    if (!/^[a-z]/.test(username)) {
      const letterIndex = Math.floor(Math.random() * 23)
      username = charPool[letterIndex] + username.slice(1)
    }
    // 可选：加固定前缀（比如user_），提升辨识度
    // username = `user_${username}`;
    return username
  }

  // 循环生成+校验唯一性，直到找到未被使用的用户名
  let username
  let retryCount = 0
  while (retryCount < maxRetry) {
    username = generate()
    // 查询数据库，校验用户名是否已存在（结合你的userInfo表）
    const exists = await knex('userInfo').where({ username }).first(['id']) // 只查id，提升性能

    if (!exists) {
      // 不存在则返回
      return username
    }
    retryCount++
  }

  // 重试次数用尽，抛出错误（避免无限循环）
  throw new Error('生成唯一用户名失败，请稍后重试')
}
/**
 * 生成纯数字随机验证码
 * @param {number} length - 验证码位数，默认4位（传6就是6位，传8就是8位）
 * @returns {string} 对应位数的纯数字验证码（允许前导0，如4位：0897、6位：001234）
 */
function generateCode(length = 4) {
  // 生成0到 10^length -1 的随机数，补前导0确保位数
  return Math.floor(Math.random() * 10 ** length)
    .toString()
    .padStart(length, '0')
}
module.exports = {
  generateUniqueUsername,
  generateCode,
}
