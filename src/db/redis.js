const Ioredis = require('ioredis')
const { redisConfig } = require('../config/index')
// 验证码
const redisClient0 = new Ioredis({
  host: redisConfig[process.env.NODE_ENV].host, //ip
  port: redisConfig[process.env.NODE_ENV].port, //端口
  db: 0,
})
// 在线用户列表
const redisClient1 = new Ioredis({
  host: redisConfig[process.env.NODE_ENV].host, //ip
  port: redisConfig[process.env.NODE_ENV].port, //端口
  db: 1,
})
module.exports = {
  redisClient0,
  redisClient1,
}
