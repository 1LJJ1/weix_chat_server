const router = require('express').Router()
const concactControllers = require('../../controllers/concact/concact.controllers')
// 添加联系人申请
router.post('/addApplyContact', concactControllers.addContactApplyControllers)
// 查询申请记录
router.get(
  '/queryApplyContactList',
  concactControllers.queryApplyRecordControllers
)
module.exports = router
