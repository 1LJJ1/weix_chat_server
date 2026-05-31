const { knex } = require('../db/index')
const dayjs = require('dayjs')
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
      })
  },
  // 查询是否已存在申请记录
  queryIsApplyRecord({ applicant_user_id, target_user_id }) {
    return knex('friend_apply')
      .select({
        apply_status: 'apply_status',
      })
      .where({
        applicant_user_id,
        target_user_id,
      })
  },
  // 添加申请记录
  addApplyContactRecord({ applicant_user_id, target_user_id, apply_remark }) {
    return knex('friend_apply')
      .insert({
        applicant_user_id,
        target_user_id,
        apply_remark,
        apply_status: 1, // 待处理
        apply_time: knex.fn.now(),
        expire_time: knex.raw('DATE_ADD(NOW(), INTERVAL 3 DAY)'),
      })
      .onConflict(['applicant_user_id', 'target_user_id'])
      .merge({
        apply_status: 1,
        is_deleted: 0,
        apply_remark,
        apply_time: knex.fn.now(),
        expire_time: knex.raw('DATE_ADD(NOW(), INTERVAL 3 DAY)'),
      })
  },
  // 查询申请记录
  queryApplyRecord(applicant_user_id) {
    return (
      knex('friend_apply')
        .select({
          apply_status: 'apply_status',
          apply_remark: 'apply_remark',
          apply_time: 'apply_time',
          apply_source: 'apply_source',
        })
        // 分组：(我收到的 OR 我发出的)
        .where(function () {
          this.where({ target_user_id: applicant_user_id }).orWhere({
            applicant_user_id,
          })
        })
        // 统一追加：未删除
        .andWhere({ is_deleted: 0 })
    )
  },
}
