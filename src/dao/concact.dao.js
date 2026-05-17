const { knex } = require('../db/index')
module.exports = {
  // 查询是否已是联系人
  queryIsContact({ userId, contactUserId }) {
    return knex('contact')
      .select({
        isContact: 'status',
      })
      .where({
        owner_user_id: userId,
        friend_user_id: contactUserId,
        is_deleted: 0,
      })
  },
  // 添加联系人
  addContact({ userId, contactUserId, remarkName, verifyMsg }) {
    return knex('contact').insert({
      owner_user_id: userId,
      friend_user_id: contactUserId,
      remark_name: remarkName,
      verify_msg: verifyMsg,
      status: 4,
      is_deleted: 0,
    })
  },
}
