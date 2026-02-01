// 用户模块
const router = require('express').Router()

router.get('/test', (req, res) => {
  res.success({})
})
module.exports = router
