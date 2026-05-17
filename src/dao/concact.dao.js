const { knex } = require('../db/index')
module.exports = {
  // 联系人列表
  async queryContactList({ userId }) {
    return knex('contact as ct')
      .join('userInfo as u', 'u.id', '=', 'ct.friend_user_id')
      .select({
        id: 'u.id',
        username: 'u.username',
        avatar: 'u.avatar',
        remarkName: 'ct.remark_name',
      })
      .where({
        'u.is_deleted': 0,
        'ct.owner_user_id': userId,
        'ct.status': 1,
        'ct.is_deleted': 0,
      })
  },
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
  // 删除联系人
  delContact({ userId, contactUserId }) {
    return knex('contact')
      .where({
        owner_user_id: userId,
        friend_user_id: contactUserId,
      })
      .update({
        is_deleted: 1,
      })
  },
}
