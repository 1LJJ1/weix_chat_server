const {
  addContact,
  queryIsContact,
  delContact,
} = require('../../dao/concact.dao')

class ConcactServices {
  async addContactServices(userId, contactUserId, remarkName, verifyMsg) {
    try {
      const results = await queryIsContact({ userId, contactUserId })
      if (results.length > 0) throw new Error('已经是联系人了')
      return await addContact({ userId, contactUserId, remarkName, verifyMsg })
    } catch (err) {
      throw err
    }
  }
  async delContactServices(userId, contactUserId) {
    try {
      return await delContact({ userId, contactUserId })
    } catch (err) {
      throw err
    }
  }
}
const concactServices = new ConcactServices()
module.exports = concactServices
