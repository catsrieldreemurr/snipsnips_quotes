exports.checkToken = (req, res, next) => {
  res.json({
    username: req.user.userName,
    role: req.user.role,
  })
}