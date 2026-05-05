// 数据库
const DEV_DB_CONFIG = {
  MYSQL_HOST: 'localhost',
  MYSQL_PORT: 3306,
  MYSQL_USER: 'root',
  MYSQL_PASSWORD: '88888888',
  MYSQL_DATABASE: 'weix_chat',
}
const PRO_DB_CONFIG = {}
// Token
const DEV_TOKEN_CONFIG = {
  secretKey: 'weix_chat_dev_secret_key',
  expiresIn: '2h',
}
const PRO_TOKEN_CONFIG = {
  secretKey: 'weix_chat_pro_secret_key',
  expiresIn: '2h',
}
// redis
const DEV_REDIS_CONFIG = {
  host: '127.0.0.1',
  port: 6379,
}
const PRO_REDIS_CONFIG = {
  host: '127.0.0.1',
  port: 6379,
}
// 数据库配置
const dbConfig = {
  ['development']: DEV_DB_CONFIG,
  ['production']: PRO_DB_CONFIG,
}
// Token配置
const tokenConfig = {
  ['development']: DEV_TOKEN_CONFIG,
  ['production']: PRO_TOKEN_CONFIG,
}
// redis配置
const redisConfig = {
  ['development']: DEV_REDIS_CONFIG,
  ['production']: PRO_REDIS_CONFIG,
}
module.exports = {
  dbConfig,
  tokenConfig,
  redisConfig,
}
