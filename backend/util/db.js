const Sequelize = require("sequelize");

require("dotenv").config();

const sequelize = new Sequelize({
  dialect: 'mysql', 
  database: process.env.DB_DATABASE,
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT, 
  host: process.env.DB_HOST
})

module.exports = sequelize;