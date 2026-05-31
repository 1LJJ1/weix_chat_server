const { getIO } = require('../index')
const { redisClient1: redisClient } = require('../../db/index')
const { SOCKET_EVENT, EVENT_TYPE } = require('../constants/index')
const { SocketResponse } = require('../utils/index')
/*
  1.Socket工具类，提供一些常用的socket操作方法，如获取用户socket ID、发送通知等
  2.不关心业务逻辑，只提供基础的socket操作封装，供业务层调用
*/
class SocketUtils {
  // 返回用户Socket ID
  static async getUserSocketId(userId) {
    try {
      const socketId = await redisClient.get(`user:socket:${userId}`)
      return socketId || null
    } catch (err) {
      throw new Error(err.message || '获取用户Socket ID失败')
    }
  }
  // 发送联系人相关通知
  static async sendContactNotify(userId, type, msg) {
    try {
      const socketId = await this.getUserSocketId(userId)
      if (!socketId) return
      getIO()
        .to(socketId)
        .emit(SOCKET_EVENT.CONTACT_SYNC, SocketResponse.success({ type, msg }))
    } catch (err) {
      console.error('联系人通知失败:', err)
    }
  }
  // 通知用户：新增联系人申请
  static async notifyContactApply(userId) {
    try {
      SocketUtils.sendContactNotify(
        userId,
        EVENT_TYPE.CONTACT.ADD,
        '新的好友申请'
      )
    } catch (err) {
      console.error('新联系人申请通知失败:', err.message || err)
    }
  }
  // 通知用户：联系人列表更新
  static async notifyContactListUpdate(userId) {
    try {
      SocketUtils.sendContactNotify(
        userId,
        EVENT_TYPE.CONTACT.UPDATE_LIST,
        '联系人列表已更新'
      )
    } catch (err) {
      console.error('联系人列表更新通知失败:', err.message || err)
    }
  }
}

module.exports = SocketUtils
