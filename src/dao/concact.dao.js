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
        isDeleted: 'is_deleted',
      })
      .where({
        owner_user_id: userId,
        friend_user_id: contactUserId,
      })
  },
  // 添加联系人（从未添加过）
  add_Contact({ userId, contactUserId, remarkName, verifyMsg }) {
    return knex('contact').insert({
      owner_user_id: userId,
      friend_user_id: contactUserId,
      remark_name: remarkName,
      verify_msg: verifyMsg,
      status: 4,
      is_deleted: 0,
    })
  },
  // 添加联系人（之前删除过/之前拒绝过）
  add_UpdateContact({ userId, contactUserId, remarkName, verifyMsg, now }) {
    return knex('contact')
      .where({
        owner_user_id: userId,
        friend_user_id: contactUserId,
      })
      .update({
        remark_name: remarkName,
        verify_msg: verifyMsg,
        status: 4,
        is_deleted: 0,
        create_time: now,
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
        status: 3,
      })
  },
  // 修改联系人
  updateContact(userId, contactUserId, updateData) {
    return knex('contact')
      .where({
        owner_user_id: userId,
        friend_user_id: contactUserId,
      })
      .update(updateData)
  },
  // 同意好友申请
  confimContactApply(userId, contactUserId) {
    return knex('contact')
      .where({
        owner_user_id: userId,
        friend_user_id: contactUserId,
      })
      .update({
        status: 1,
      })
  },
  // 拒绝好友申请
  refuseContactApply(userId, contactUserId) {
    return knex('contact')
      .where({
        owner_user_id: userId,
        friend_user_id: contactUserId,
      })
      .update({
        status: 5,
      })
  },
}
