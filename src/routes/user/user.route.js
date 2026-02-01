// 用户模块
const router = require('express').Router()
const userControllers = require('../../controllers/user/user.controllers')

router.post('/register', userControllers.registerControllers)
module.exports = router
