const DEV_DB_CONFIG = {
  MYSQL_HOST: 'localhost',
  MYSQL_PORT: 3306,
  MYSQL_USER: 'root',
  MYSQL_PASSWORD: '88888888',
  MYSQL_DATABASE: 'weix_chat',
}
const PRO_DB_CONFIG = {}
const dbConfig = {
  ['development']: DEV_DB_CONFIG,
  ['production']: PRO_DB_CONFIG,
}
module.exports = dbConfig
