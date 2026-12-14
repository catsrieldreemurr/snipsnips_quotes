const express = require("express");
const userController = require("../controllers/userController")

const router = express.Router();
const isAuth = require("../middleware/isAuth")

const { body } = require("express-validator");

router.post("/postCreateUser", [
  body('username')
    .isLength({ min: 3, max: 20 })
    .withMessage("Username must be between 3 and 20 Characters long.")
    .isAlphanumeric()
    .withMessage("Username must be Alphanumeric Characters only. (A-Z + 0-9)"),
  body("password")
    .isLength({min: 3})
    .withMessage("Password must be atleast 3 Characters long.")
], userController.postCreateUser)

router.post("/postLogin", [
   body('username')
    .isLength({ min: 3, max: 20 })
    .withMessage("Username must be between 3 and 20 Characters long.")
    .isAlphanumeric()
    .withMessage("Username must be Alphanumeric Characters only. (A-Z + 0-9)"),
  body("password")
    .isLength({min: 3})
    .withMessage("Password must be atleast 3 Characters long.") 
], userController.postLoginUser)

router.post("/delete", [
  body('username')
    .isLength({ min: 3, max: 20 })
    .withMessage("Username must be between 3 and 20 Characters long.")
    .isAlphanumeric()
    .withMessage("Username must be Alphanumeric Characters only. (A-Z + 0-9)"),
  body("password")
    .isLength({min: 3})
    .withMessage("Password must be atleast 3 Characters long.") 
],isAuth , userController.deleteUser)

module.exports = router;