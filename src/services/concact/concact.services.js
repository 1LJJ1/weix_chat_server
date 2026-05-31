const {
  queryIsContact,
  addApplyContactRecord,
  queryIsApplyRecord,
  queryApplyRecord,
} = require('../../dao/concact.dao')
const dayjs = require('dayjs')
const SocketUtils = require('../../socket/handlers/index')
class ConcactServices {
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
      if (results_apply.length > 0 && results_apply[0].apply_status === 1)
        throw new Error('已经发送过好友请求了')
      if (results[0]?.isContact === 1) throw new Error('已经是好友了')
      if (results[0].isContact === 2) throw new Error('你已拉黑对方了')
      if (results_target[0].isContact === 2) throw new Error('对方已拉黑你')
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
}
const concactServices = new ConcactServices()
module.exports = concactServices
