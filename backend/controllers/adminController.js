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

exports.VerifyUser = async (req, res, next) => {
  const userID = req.body.userId;
  const userRole = req.user.role

  if(userRole !== "admin"){
    res.status(401).json({
      failed: true,
      errorMessage: "Missing Permissions.",       
    })
  }  

  const user = await UserModel.findOne({where: {
    user_id: userID
  }})

  if(user.role === "unverified"){
    user.role = "member";
    await user.save();

    return res.status(200).json({
      "success": "Successfully Verified " + user.userName,
    });
  }
  else 
  {
    user.role = "unverified";
    await user.save();

    return res.status(200).json({
      "success": "Successfully unverified " + user.userName,
    });
  }

}

exports.PromoteUser = async (req, res, next) => {
  const userID = req.body.userId;
  const userRole = req.user.role

  if(userRole !== "admin"){
    res.status(401).json({
      failed: true,
      errorMessage: "Missing Permissions.",       
    })
  }  

  const user = await UserModel.findOne({where: {
    user_id: userID
  }})

  if(user.role !== "admin"){
    user.role = "admin";
    await user.save();

    return res.status(200).json({
      "success": "Successfully Promoted " + user.userName,
    });
  }
  else 
  {
    if(user.userName !== req.user.username){
      user.role = "unverified";
      await user.save();

      return res.status(200).json({
        "success": "Successfully Demoted " + user.userName,
      });
    } else {
      return res.status(400).json({
        failed: true,
        errorMessage: "You can not Demote yourself.", 
      })
    }
  }
}

exports.deleteUser = async (req,res, next) => {
  const userID = req.body.userId;
  const userRole = req.user.role

  if(userRole !== "admin"){
    res.status(401).json({
      failed: true,
      errorMessage: "Missing Permissions.",       
    })
  }  

  const user = await UserModel.findOne({where: {
    user_id: userID
  }})

  if(user.userName !== req.user.username){
    await user.destroy()
    user.save()

    return res.status(200).json({
      "success": "Successfully Deleted " + user.userName,
    });
  } else {
    return res.status(401).json({
      failed: true,
      errorMessage: "You may not delete yourself. If you want to, Do it through the My Account page."      
    })
  }
}

exports.getLatestUser = async (req, res, next) => {
  const userRole = req.user.role

  if(userRole !== "admin"){
    return res.status.json({
      failed: true, 
      errorMessage: "Missing Permissions."
    })
  }

  try{
    const latestUser = await UserModel.findOne({
      order: [['createdAt', 'DESC']], 
      attributes: [
        "user_id", "userName", "role", "createdAt"
      ]
    })

    console.log(latestUser)

    return res.status(200).json({
      success: "Successfully fetched latest User.", 
      latestUser: latestUser
    })
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      failed: true,
      errorMessage: "Something went wrong."
    })
  }

}