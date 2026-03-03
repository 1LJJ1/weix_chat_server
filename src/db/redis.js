const Ioredis = require('ioredis')
const { redisConfig } = require('../config/index')
const ioredis = new Ioredis({
  // 连接redis
  host: redisConfig[process.env.NODE_ENV].host, //ip
  port: redisConfig[process.env.NODE_ENV].port, //端口
})

module.exports = ioredis
