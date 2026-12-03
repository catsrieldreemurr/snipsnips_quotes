const express = require("express");
const userController = require("../controllers/userController")

const router = express.Router();

router.post("/postCreateUser", userController.postCreateUser)
router.post("/postLogin", userController.postLoginUser)

module.exports = router;