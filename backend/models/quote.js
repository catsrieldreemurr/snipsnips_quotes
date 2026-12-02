const Sequelize = require("sequelize");

const sequelize = require("../util/db");

const Quote = sequelize.define("quote", {
  quoteid: {
    type: Sequelize.INTEGER,
    autoIncrement: true, 
    allowNull: false, 
    primaryKey: true
  }, 
  quoteText: {
    type: Sequelize.TEXT,
  }, 
  publishDate: {
    type: Sequelize.DATE
  },
  userId: {
    type: Sequelize.TEXT
  },
  submitterUsername: {
    type: Sequelize.TEXT
  },
  quotedUsername: {
    type: Sequelize.TEXT
  }
})

module.exports = Quote;