const router = require('express').Router()
const concactControllers = require('../../controllers/concact/concact.controllers')
// 添加联系人
router.post('/addContact', concactControllers.addContactControllers)
module.exports = router
