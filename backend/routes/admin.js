const express = require("express");
const adminController = require("../controllers/adminController")
const Router = express.Router();
const isAuth = require("../middleware/isAuth")

Router.get("/userList", isAuth, adminController.GetUserList)

module.exports = Router;