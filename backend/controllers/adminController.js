const UserModel = require("../models/user")

exports.GetUserList = async (req, res, next) => {
  const userRole = req.user.role

  if(userRole === "admin"){
    const users = await UserModel.findAll({
      order: [
      ["user_id", "ASC"]
      ], 
      attributes: [
        "user_id", "userName", "role"
      ]
  })

    console.log(users)

    return res.status(200).json({
      users: users
    })
  } 
  else {
    return res.status(401).json({
      failed: true,
      errorMessage: "Missing Permissions.", 
    });
  }
  
}