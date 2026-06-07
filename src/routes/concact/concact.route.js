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
module.exports = router
