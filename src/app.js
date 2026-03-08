var path = require('path')
var createError = require('http-errors')
var express = require('express')
const { expressjwt: expressJwt } = require('express-jwt')
const jwt = require('jsonwebtoken')
var cookieParser = require('cookie-parser')
var logger = require('morgan')
const cors = require('cors')
const responseMiddleware = require('./middleware/responseMiddleware')
const routesMiddleware = require('./middleware/routesMiddleware')
const { tokenConfig } = require('./config/index')
var app = express()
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
