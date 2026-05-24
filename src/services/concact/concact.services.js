const {
  add_Contact,
  queryIsContact,
  delContact,
  add_UpdateContact,
  updateContact,
} = require('../../dao/concact.dao')
const dayjs = require('dayjs')
class ConcactServices {
  async addContactServices(userId, contactUserId, remarkName, verifyMsg) {
    try {
      const results = await queryIsContact({ userId, contactUserId })
      // 之前未添加过
      if (results.length === 0) {
        return await add_Contact({
          userId,
          contactUserId,
          remarkName,
          verifyMsg,
        })
      }
      switch (results[0]?.isContact) {
        case 1: // 已是联系人了
          throw new Error('已经是联系人了')
        case 2:
          console.log('已拉黑')
          break
        case 3: // 之前删除过
          return await add_UpdateContact({
            userId,
            contactUserId,
            remarkName,
            verifyMsg,
            now: dayjs().format('YYYY-MM-DD HH:mm:ss'),
          })
          break
        case 4:
          throw new Error('好友请求已发送，请勿重复发送')
        default:
          throw new Error('未知错误')
      }
    } catch (err) {
      throw err
    }
  }
  async delContactServices(userId, contactUserId) {
    try {
      const results = await queryIsContact({ userId, contactUserId })
      if (results.length === 0 || results[0]?.isContact !== 1)
        throw new Error('找不到该联系人')
      return await delContact({ userId, contactUserId })
    } catch (err) {
      throw err
    }
  }
  async updateContactServices(userId, contactUserId, updateData) {
    try {
      const results = await queryIsContact({ userId, contactUserId })
      if (results.length === 0 || results[0]?.isContact !== 1)
        throw new Error('不是联系人')
      return await updateContact(userId, contactUserId, updateData)
    } catch (err) {
      throw err
    }
  }
}
const concactServices = new ConcactServices()
module.exports = concactServices
