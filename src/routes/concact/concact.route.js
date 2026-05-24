const router = require('express').Router()
const concactControllers = require('../../controllers/concact/concact.controllers')
// 添加联系人
router.post('/addContact', concactControllers.addContactControllers)
// 删除联系人
router.post('/delContact', concactControllers.delContactControllers)
// 修改联系人
router.post('/updateContact', concactControllers.updateContactControllers)
// 确认好友请求
router.post('/confirmContact', concactControllers.confimContactApplyControllers)
module.exports = router
