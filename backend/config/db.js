const { Sequelize } = require('sequelize')

const sequelize = new Sequelize('myapp', 'postgres', '249', {
host: 'localhost',
  dialect: 'postgres',
})

module.exports = sequelize