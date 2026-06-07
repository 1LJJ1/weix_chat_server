const router = require('express').Router()
const concactControllers = require('../../controllers/concact/concact.controllers')
// 添加联系人申请
router.post('/addApplyContact', concactControllers.addContactApplyControllers)
// 查询申请记录
router.get(
  '/queryApplyContactList',
  concactControllers.queryApplyRecordControllers
)
// 删除申请记录
router.post(
  '/deleteApplyContact',
  concactControllers.deleteApplyRecordControllers
)
// 确认好友申请
router.post(
  '/confirmApplyContact',
  concactControllers.confirmApplyRecordControllers
)
// 获取联系人列表
router.get('/contactList', concactControllers.queryContactListControllers)
// 修改联系人信息
router.post(
  '/updateContactInfo',
  concactControllers.updateContactInfoControllers
)
module.exports = router
