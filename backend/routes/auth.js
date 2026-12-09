const express = require("express");
const authController = require("../controllers/authController")
const isAuth = require("../middleware/isAuth")
const Router = express.Router();

Router.get("/check", isAuth, authController.checkToken)
Router.post("/logout", isAuth, authController.logoutUser)

module.exports = Router;