// 用户模块
const router = require('express').Router()
const knex = require('../../db/index')
const userControllers = require('../../controllers/user/userControllers')
router.get('/test', (req, res) => {
  res.success({})
})
router.get('/user', userControllers.testUser)
module.exports = router
