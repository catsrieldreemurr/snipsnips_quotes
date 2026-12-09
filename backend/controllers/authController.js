exports.checkToken = (req, res, next) => {
  res.json({
    username: req.user.username,
    role: req.user.role
  })
}

exports.logoutUser = (req, res, next) => {
  res.clearCookie("token");
  res.status(200).json({
    success: "Successfully logged out."
  })
};