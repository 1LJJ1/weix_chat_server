const { getIO } = require('../index')
const { redisClient1: redisClient } = require('../../db/index')
const { SOCKET_EVENT, EVENT_TYPE } = require('../constants/index')
const { SocketResponse } = require('../utils/index')
/*
  1.Socket工具类，提供一些常用的socket操作方法，如获取用户socket ID、发送通知等
  2.不关心业务逻辑，只提供基础的socket操作封装，供业务层调用
*/
class SocketUtils {
  io = getIO()
  // 返回用户Socket ID
  static async getUserSocketId(userId) {
    try {
      const socketId = await redisClient.get(`user:socket:${userId}`)
      if (!socketId) throw new Error('用户未连接,无法获取Socket ID')
      return socketId
    } catch (err) {
      throw new Error(err.message || '获取用户Socket ID失败')
    }
  }
  // 通知用户更新联系人列表
  static async notifyContactUpdate(userId) {
    const socketId = await this.getUserSocketId(userId)
    this.io.to(socketId).emit(
      SOCKET_EVENT.CONTACT_SYNC,
      SocketResponse.success({
        type: EVENT_TYPE.CONTACT.UPDATE,
        msg: '联系人列表已更新',
      })
    )
  }
}

module.exports = SocketUtils
