const { knex } = require('../../db/index')
module.exports = {
  // 获取联系人申请列表
  async handleGetContactApplicationsDao(userId) {
    try {
      return await knex('contact as ct')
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
    } catch (error) {
      throw error
    }
  },
}
