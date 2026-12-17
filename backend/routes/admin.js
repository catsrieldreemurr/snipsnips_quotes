const express = require("express");
const adminController = require("../controllers/adminController")
const Router = express.Router();
const isAuth = require("../middleware/isAuth")

Router.get("/userList", isAuth, adminController.GetUserList)
Router.post("/verifyUser", isAuth, adminController.VerifyUser)
Router.post("/promoteUser", isAuth, adminController.PromoteUser)

Router.post("/deleteUser", isAuth, adminController.deleteUser)
Router.get("/latestUser", isAuth, adminController.getLatestUser)

module.exports = Router;