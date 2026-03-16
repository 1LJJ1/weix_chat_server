/**
 * 核心函数：生成标准化响应体
 * @param {number} code - 状态码（200表示成功，其他值表示不同类型的错误）
 * @param {string} message - 提示文本（前端可直接展示）
 * @param {object|array} [data={}] - 业务数据（可选）
 * @param {string} [requestId=''] - 请求唯一标识（可选，用于问题排查）
 * @returns {object} 标准化响应体
 */
function createSocketResponse(message, code = 200, data = {}, requestId = '') {
  return {
    code,
    message,
    data,
    requestId:
      requestId ||
      `req_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`, // 自动生成requestId
    timestamp: Date.now(),
  }
}
module.exports = { createSocketResponse }
