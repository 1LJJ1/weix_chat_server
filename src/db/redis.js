const Ioredis = require('ioredis')
const ioredis = new Ioredis({
  // 连接redis
  host: '127.0.0.1', //ip
  port: 6379, //端口
})

module.exports = ioredis
