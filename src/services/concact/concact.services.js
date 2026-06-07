const {
  queryIsContact,
  addApplyContactRecord,
  queryIsApplyRecord,
  queryApplyRecord,
  deleteMySendApply,
  deleteMyReceiveApply,
  resetApplyContactActive,
  queryApplyRecordById,
  confirmApplyRecord,
  queryContactList,
  updateContactInfo,
} = require('../../dao/concact.dao')
const SocketUtils = require('../../socket/handlers/index')
class ConcactServices {
  // 发送好友申请
  async addApplyContactServices(
    applicant_user_id,
    target_user_id,
    apply_remark
  ) {
    try {
      const results = await queryIsContact({
        userId: applicant_user_id,
        contactUserId: target_user_id,
      })
      const results_target = await queryIsContact({
        userId: target_user_id,
        contactUserId: applicant_user_id,
      })
      const results_apply = await queryIsApplyRecord({
        applicant_user_id,
        target_user_id,
      })
      if (results_apply.length > 0 && results_apply[0].apply_status === 1) {
        throw new Error('已经发送过好友请求了')
      }
      if (results[0]?.isContact === 1) throw new Error('已经是好友了')
      if (results[0]?.isContact === 2) throw new Error('你已拉黑对方了')
      if (results_target[0]?.isContact === 2) throw new Error('对方已拉黑你')
      // 重置双向申请记录状态，只留一个有效的记录
      await resetApplyContactActive({
        target_user_id: applicant_user_id,
        applicant_user_id: target_user_id,
        is_active: 0,
      })
      const rows = await addApplyContactRecord({
        applicant_user_id,
        target_user_id,
        apply_remark,
      })
      return Promise.resolve(rows)
    } catch (err) {
      throw err
    }
  }
  // 查询申请记录
  async queryApplyRecordServices(applicant_user_id) {
    try {
      const results = await queryApplyRecord(applicant_user_id)
      return results
    } catch (err) {
      throw err
    }
  }
  // 确认好友申请
  async confirmApplyRecordServices(applyId, applicant_user_id, apply_status) {
    try {
      console.log(applyId, applicant_user_id, apply_status)
      const applyRecord = await queryApplyRecordById(applyId)
      if (applyRecord.length === 0) throw new Error('好友申请记录不存在')
      if (applyRecord[0].is_active === 0) throw new Error('好友申请记录已失效')
      if (applyRecord[0].target_user_id !== applicant_user_id)
        throw new Error('没有权限操作')
      await confirmApplyRecord(applyId, apply_status)
    } catch (err) {
      throw err
    }
  }
  // 删除好友申请记录
  async deleteApplyRecordServices(applyId, applicant_user_id) {
    try {
      const applyRecord = await queryApplyRecordById(applyId)
      if (applyRecord.length === 0) throw new Error('好友申请记录不存在')
      if (applyRecord[0].is_active === 0) throw new Error('好友申请记录已失效')
      if (applyRecord[0].applicant_user_id === applicant_user_id) {
        // 申请人是我
        await deleteMySendApply(applyId, applicant_user_id)
      } else {
        // 被申请人是我
        await deleteMyReceiveApply(applyId, applicant_user_id)
      }
    } catch (err) {
      throw err
    }
  }
  // 联系人列表
  async queryContactListServices(userId) {
    try {
      const results = await queryContactList(userId)
      return results
    } catch (err) {
      throw err
    }
  }
  // 更新联系人信息
  async updateContactInfoServices(contactId, owner_user_id, contactInfo) {
    try {
      const row = await queryIsContact({
        userId: owner_user_id,
        contactUserId: contactId,
      })
      if (row.length === 0 || row[0].isContact !== 1) {
        throw new Error('联系人不存在')
      }
      console.log(contactId, owner_user_id, contactInfo)
      await updateContactInfo(contactId, owner_user_id, contactInfo)
    } catch (err) {
      throw err
    }
  }
}
const concactServices = new ConcactServices()
module.exports = concactServices
