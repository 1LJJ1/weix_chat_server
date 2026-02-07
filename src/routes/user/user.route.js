const router = require('express').Router()
const userControllers = require('../../controllers/user/user.controllers')
// 用户注册
router.post('/register', userControllers.registerControllers)
module.exports = router
