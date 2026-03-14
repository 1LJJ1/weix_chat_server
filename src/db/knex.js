const { dbConfig } = require('../config/index')

const knex = require('knex')({
  client: 'mysql2',
  connection: {
    host: dbConfig[process.env.NODE_ENV || 'development'].MYSQL_HOST,
    port: dbConfig[process.env.NODE_ENV || 'development'].MYSQL_PORT,
    user: dbConfig[process.env.NODE_ENV || 'development'].MYSQL_USER,
    password: dbConfig[process.env.NODE_ENV || 'development'].MYSQL_PASSWORD,
    database: dbConfig[process.env.NODE_ENV || 'development'].MYSQL_DATABASE,
  },
})

module.exports = knex
