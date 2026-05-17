const router = require('express').Router()
const concactControllers = require('../../controllers/concact/concact.controllers')
// 添加联系人
router.post('/addContact', concactControllers.addContactControllers)
// 删除联系人
router.post('/delContact', concactControllers.delContactControllers)
module.exports = router
