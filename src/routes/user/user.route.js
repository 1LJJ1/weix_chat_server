const router = require('express').Router()
const userControllers = require('../../controllers/user/user.controllers')
// 用户注册
router.post('/register', userControllers.registerControllers)
// 用户登录
router.post('/login', userControllers.loginControllers)
module.exports = router
