const { knex } = require('../db/index')

module.exports = {
  // 联系人列表
  async queryContactList(userId) {
    return knex('contact as c')
      .select({
        id: 'c.id',
        owner_user_id: 'c.owner_user_id',
        remark_name: 'c.remark_name',
        status: 'c.status',
        username: 'u.username',
        address: 'u.address',
        avatar: 'u.avatar',
        introduce: 'u.introduce',
        phone: 'u.phone',
        apply_source: 'f.apply_source',
        handle_time: 'f.handle_time',
      })
      .leftJoin('userInfo as u', function () {
        this.on('c.friend_user_id', '=', 'u.id').andOn('u.is_deleted', '=', 0)
      })
      .leftJoin('friend_apply as f', function () {
        this.on('f.applicant_user_id', '=', 'c.owner_user_id')
          .orOn('f.target_user_id', '=', 'c.owner_user_id')
          .andOn('f.is_active', '=', 1)
      })
      .where({
        'c.owner_user_id': userId,
        'c.status': 1,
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
        is_active: 1,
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
        is_active: 1,
      })
      .onConflict(['applicant_user_id', 'target_user_id'])
      .merge({
        apply_status: 1,
        from_del: 0,
        to_del: 0,
        apply_remark,
        apply_time: knex.fn.now(),
        expire_time: knex.raw('DATE_ADD(NOW(), INTERVAL 3 DAY)'),
        is_active: 1,
      })
  },
  // 查询申请记录
  queryApplyRecord(applicant_user_id) {
    return knex('friend_apply as f')
      .select({
        id: 'f.id',
        applicant_user_id: 'f.applicant_user_id',
        target_user_id: 'f.target_user_id',
        apply_remark: 'f.apply_remark',
        apply_source: 'f.apply_source',
        apply_status: 'f.apply_status',
        username: 'u.username',
        address: 'u.address',
        avatar: 'u.avatar',
        introduce: 'u.introduce',
        phone: 'u.phone',
        remark_name: 'c.remark_name',
        apply_time: knex.raw('DATE_FORMAT(f.apply_time, "%Y-%m-%d %H:%i:%s")'),
      })
      .leftJoin('userInfo as u', function () {
        this.on(
          'u.id',
          '=',
          knex.raw(
            `
      CASE
        WHEN f.target_user_id = ? THEN f.applicant_user_id
        WHEN f.applicant_user_id = ? THEN f.target_user_id
      END
    `,
            [applicant_user_id, applicant_user_id]
          )
        )
      })
      .leftJoin('contact as c', function () {
        this.on('c.owner_user_id', '=', applicant_user_id)
          .andOn('c.friend_user_id', '=', 'u.id')
          .andOn('c.status', '!=', 3)
      })
      .where(function () {
        this.where('f.applicant_user_id', applicant_user_id).orWhere(
          'f.target_user_id',
          applicant_user_id
        )
      })
      .andWhere(function () {
        this.where(function () {
          this.where('f.applicant_user_id', applicant_user_id).andWhere(
            'f.from_del',
            0
          )
        }).orWhere(function () {
          this.where('f.target_user_id', applicant_user_id).andWhere(
            'f.to_del',
            0
          )
        })
      })
      .andWhere('f.is_active', 1)
      .orderBy('f.apply_time', 'desc')
  },
  // 重置申请记录(激活状态)
  resetApplyContactActive({ applicant_user_id, target_user_id, is_active }) {
    return knex('friend_apply')
      .where({
        applicant_user_id,
        target_user_id,
      })
      .update({
        is_active,
      })
  },
  // 根据id查询申请记录
  queryApplyRecordById(applyId) {
    return knex('friend_apply')
      .select({
        id: 'id',
        applicant_user_id: 'applicant_user_id',
        target_user_id: 'target_user_id',
        apply_status: 'apply_status',
      })
      .where({
        id: applyId,
        is_active: 1,
      })
  },
  // 删除发出的申请
  deleteMySendApply(applyId, currentUserId) {
    return knex('friend_apply')
      .where({
        id: applyId,
        applicant_user_id: currentUserId,
        is_active: 1,
      })
      .update({ from_del: 1 })
  },
  // 删除收到的申请
  deleteMyReceiveApply(applyId, currentUserId) {
    return knex('friend_apply')
      .where({
        id: applyId,
        target_user_id: currentUserId,
        is_active: 1,
      })
      .update({ to_del: 1 })
  },
  // 确认申请记录
  confirmApplyRecord(applyId, apply_status) {
    return knex('friend_apply')
      .where({
        id: applyId,
        is_active: 1,
      })
      .update({
        apply_status,
        handle_time: knex.fn.now(),
      })
  },
  // 更新联系人信息
  updateContactInfo(contactId, owner_user_id, contactInfo) {
    return knex('contact')
      .where({
        friend_user_id: contactId,
        owner_user_id,
        status: 1,
      })
      .update(contactInfo)
  },
}
