const { createSocketResponse } = require('../utils/index.js')
const { getContactListDao } = require('../dao/contact.dao.js')
class ContactSocketHandler {
  constructor(io, socket) {
    this.io = io
    this.socket = socket
    this.initEvents()
  }
  initEvents() {
    // 获取联系人申请列表
    this.socket.on(
      'getContactApplications',
      this.handleGetContactApplications.bind(this)
    )
  }
  async getContactList() {}
  async handleGetContactApplications(_, callback) {}
}
module.exports = ContactSocketHandler
