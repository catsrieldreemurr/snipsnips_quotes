const bcrypt = require("bcryptjs");
const userModel = require("../models/user");
const jwt = require("jsonwebtoken");

const { validationResult } = require("express-validator");

//--------------------------------------------
// Register User
//--------------------------------------------

exports.postCreateUser = async (req, res, next) => {
  const result = validationResult(req);

  if (!result.isEmpty()) {
    return res.status(400).json({
      failed: true,
      errorMessage: result.array()[0].msg,
    });
  }
  try {
    const pass = req.body.password;
    const name = req.body.username;

    if (name.length > 20) {
      console.log(`Name is too long: ${name} (Length: ${name.length})`);
      return res.status(422).json({
        failed: true,
        errorMessage: "Usernames must be 20 Characters or Less.",
      });
    }

    const userExists = await userModel.findOne({
      where: {
        userName: name,
      },
    });

    if (userExists === null) {
      const salted = await bcrypt.hash(pass, 10);
      const user = await userModel.create({
        userName: name,
        passwordHash: salted,
        role: "unverified",
      });
      await user.save();
      res.status(201).json({
        success: `Succesfully created the user!`,
      });
    } else {
      console.log("Existing User Found.");

      res.status(409).json({
        failed: true,
        errorMessage: "This Username Already Exists. Please try again",
      });
    }
  } catch (err) {
    res.status(500).json({
      failed: true,
      errorMessage: err.message,
    });
  }
};

//--------------------------------------------
// Login User (Authenticate)
//--------------------------------------------

exports.postLoginUser = async (req, res, next) => {
  const result = validationResult(req);

  if (!result.isEmpty()) {
    return res.status(400).json({
      failed: true,
      errorMessage: result.array()[0].msg,
    });
  }

  try{
    const username = req.body.username;
    const passRaw = req.body.password;

      const user = await userModel.findOne({ where: { userName: username } });

      if (user === null) {
        return res.status(401).json({
          failed: true,
          errorMessage: "Incorrect Username or Password.",
        });
      } else {
        const match = await bcrypt.compare(passRaw, user.passwordHash);
        if (!match) {
          return res.status(401).json({
            failed: true,
            errorMessage: "Incorrect Username or Password.",
          });
        }
      }

      const token = jwt.sign(
        {
          username: user.userName,
          role: user.role,
        },
        process.env.JWT_SECRET,
        { expiresIn: "7d" },
      );

      res.cookie("token", token, {
        httpOnly: true,
        path: "/",
        maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days in milliseconds
        sameSite: "strict",
        secure: process.env.NODE_ENV === "production",
      });

      return res.status(200).json({
        success: "Successfully logged in.",
        user: user.userName,
        role: user.role
      });

  } catch (err) {
    res.status(500).json({
      failed: true,
      errorMessage: err.message,
    });
  }
};


//--------------------------------------------
// Delete User
//--------------------------------------------

exports.deleteUser = async (req, res, next) => {
  const result = validationResult(req);

  if (!result.isEmpty()) {
    return res.status(400).json({
      failed: true,
      errorMessage: result.array()[0].msg,
    });
  }

  try{
    console.log(req.body);
    console.log(req.user)

    if(req.user.username !== req.body.username){
      return res.status(400).json({
        failed: true,
        errorMessage: "Incorrect Username or Password.", 
      });
    }

    const userSQL = await userModel.findOne({where: {userName: req.body.username}});

    const userName = userSQL.userName;
    const matches = await bcrypt.compare(req.body.password, userSQL.passwordHash)

    if(!matches){
      return res.status(401).json({
        failed: true,
        errorMessage: "Incorrect Username or Password.",     
      })
    }

    await userSQL.destroy();
    console.log("User " + req.body.username + " Has been successfully deleted.");

    res.status(200).clearCookie("token").json({
      success: "User " + req.body.username + " Has been successfully deleted."
    })
  }
  catch(err){
    res.status(500).json({
      failed: true, 
      errorMessage: "Something went wrong. Try again later."
    })
  }


}