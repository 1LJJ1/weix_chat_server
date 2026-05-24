const { RESPONSE_CODE } = require('../constants')

/**
 * 统一 Socket 消息响应体构造工具
 * 企业级标准封装
  event: String; 必选：业务模块+动作（如 contact:sync / msg:receive）
  code: Number; 必选：响应码 0=成功，非0=失败
  msg: String; 必选：响应/提示文案
  type: String; 必选：细分类型（枚举，用于前端区分场景）
  data: Object | Array | null; 可选：业务数据（列表、详情、消息体）
  timestamp: Number; 必选：时间戳（毫秒，用于排序、去重）
  targetId: String | Number | null; 可选：目标ID（联系人ID/会话ID/消息ID）
 */

class SocketResponse {
  /**
   * 生成标准响应体
   * @param {Object} params
   */
  static create(params = {}) {
    return {
      code: params.code || RESPONSE_CODE.SUCCESS,
      msg: params.msg || '操作成功',
      type: params.type || '',
      data: params.data || null,
      targetId: params.targetId || null,
      timestamp: Date.now(),
    }
  }

  static success(params = {}) {
    return this.create({
      code: RESPONSE_CODE.SUCCESS,
      ...params,
    })
  }

  static error(msg = '操作失败', code = RESPONSE_CODE.SERVER_ERROR) {
    return this.create({ code, msg })
  }
}

module.exports = SocketResponse
