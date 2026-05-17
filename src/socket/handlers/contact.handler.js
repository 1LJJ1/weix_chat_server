const { createSocketResponse } = require('../utils/index.js')
const { getContactListDao } = require('../dao/contact.dao.js')
class ContactSocketHandler {
  constructor(io, socket) {
    this.io = io
    this.socket = socket
    this.initEvents()
  }
  initEvents() {
    // 获取联系人列表
    this.socket.on('getContacts', this.handleGetContacts.bind(this))
  }
  async getContactList() {
    try {
      const contactList = await getContactListDao(this.socket.userInfo.id)
      return contactList
    } catch (error) {
      throw error
    }
  }
  async handleGetContacts(_, callback) {
    const isCallbackValid = typeof callback === 'function'
    const reply = payload => {
      if (isCallbackValid) callback(createSocketResponse(payload))
    }
    try {
      const contactList = await this.getContactList()
      reply({
        message: '获取联系人列表成功',
        data: contactList,
      })
    } catch (error) {
      console.error('获取联系人列表失败:', error)
      reply({
        message: error?.message || '获取联系人列表失败',
        code: 500,
        data: [],
      })
    }
  }
}
module.exports = ContactSocketHandler
