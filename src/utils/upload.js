const multer = require('multer')
const path = require('path')
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../public/upload/avatar'))
  },
  filename: (req, file, cb) => {
    console.log(file)
    const ext = path.extname(file.originalname) // 获取文件后缀（如 .png）
    const fileName = `${Date.now()}_${file.originalname.split('.')[0].substring(0, 6)}${ext}` // 时间戳_原文件名.后缀
    cb(null, fileName)
  },
})
const fileFilter = (req, file, cb) => {
  const allowedMimeTypes = ['image/png', 'image/jpg', 'image/jpeg']
  if (!allowedMimeTypes.includes(file.mimetype))
    return cb(new Error('只允许上传PNG、JPG、JPEG格式的图片'))
  cb(null, true)
}
const limits = {
  fileSize: 100 * 1024, // 100kb
  files: 1,
}
const upload = multer({ storage, fileFilter, limits })
module.exports = {
  uploadAvatar: upload.single('avatar'),
}
