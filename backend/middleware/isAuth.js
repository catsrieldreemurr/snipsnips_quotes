const jwt = require("jsonwebtoken");

module.exports = (req,res,next) => {
  const token = req.cookies.token;

  if (!token) return res.status(401).json({ message: 'Not Authenticated '})

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if(err) return res.status(403).json({message: "Token invalid or expired"})
    
    req.user = decoded;
    next();
  })
  
}