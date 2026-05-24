var path = require('path')
var createError = require('http-errors')
var express = require('express')
const { expressjwt: expressJwt } = require('express-jwt')
var cookieParser = require('cookie-parser')
var logger = require('morgan')
const cors = require('cors')
const responseMiddleware = require('./middleware/responseMiddleware')
const routesMiddleware = require('./middleware/routesMiddleware')
const { tokenConfig } = require('./config/index')
const { redisClient1: redisAdapterClient } = require('./db/index')
var app = express()
process.on('uncaughtException', async err => {
  console.error('服务器崩溃：未捕获异常', err)
  process.exit(1)
})
process.on('SIGINT', async () => {
  console.log('CTRL+C服务器关闭')
  try {
    await redisAdapterClient.flushdb()
    process.exit(0)
  } catch (flushErr) {
    console.error('清空 Redis 数据库失败', flushErr)
    process.exit(1)
  }
})
process.on('unhandledRejection', (reason, promise) => {
  console.error('⚠️ 未处理的 Promise 拒绝:', reason)
  process.exit(1)
})
app.use(responseMiddleware) // 统一响应格式
app.use(cors())
app.use(logger('dev'))
app.use(express.json())
app.use(express.urlencoded({ extended: false }))
app.use(cookieParser())
app.use(express.static(path.join(__dirname, 'public')))
app.use(
  expressJwt({
    secret: tokenConfig[process.env.NODE_ENV].secretKey,
    algorithms: ['HS256'],
    requestProperty: 'auth',
  }).unless({
    path: ['/api/login', '/api/register', '/api/getCode'],
  })
)
routesMiddleware(app)
app.use(function (req, res, next) {
  next(createError(404))
})

app.use(function (err, req, res, next) {
  const statusCode = err.status || err.statusCode || 500
  const isDev = req.app.get('env') === 'development'
  if (err.name === 'UnauthorizedError') err.message = '无效的token'
  res.fail(err.message, statusCode, isDev ? { stack: err.stack } : {})
})

module.exports = app
