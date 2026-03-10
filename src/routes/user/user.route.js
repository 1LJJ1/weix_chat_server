const router = require('express').Router()
const userControllers = require('../../controllers/user/user.controllers')
const { uploadAvatar } = require('../../utils/upload')
// 用户注册
router.post('/register', userControllers.registerControllers)
// 用户登录
router.post('/login', userControllers.loginControllers)
// 获取验证码
router.get('/getCode', userControllers.getCodeControllers)
// 获取用户信息
router.get('/getUserInfo', userControllers.getUserInfoControllers)
// 修改用户信息
router.post('/updateUserInfo', userControllers.updateUserInfoControllers)
// 修改密码
router.post('/updatePwd', userControllers.updateUserPwdControllers)
// 上传头像
router.post(
  '/uploadAvatar',
  uploadAvatar,
  userControllers.uploadAvatarControllers
)
// 查询联系人
router.get('/searchContacts', userControllers.searchContactsControllers)
module.exports = router
