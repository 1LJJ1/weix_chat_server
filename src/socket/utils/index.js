/**
 * 核心函数：生成标准化响应体
 * @param {number} code - 状态码（200=成功，1xxx=客户端错误，2xxx=服务端错误）
 * @param {string} msg - 提示文本（前端可直接展示）
 * @param {object|array} [data={}] - 业务数据（可选）
 * @param {string} [requestId=''] - 请求唯一标识（可选，用于问题排查）
 * @returns {object} 标准化响应体
 */
function createSocketResponse(code, msg, data = {}, requestId = '') {
  return {
    code,
    msg,
    data,
    requestId:
      requestId ||
      `req_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`, // 自动生成requestId
    timestamp: Date.now(),
  }
}
module.exports = { createSocketResponse }
