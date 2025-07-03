
const jwt = require("jsonwebtoken");
const { JWT_ADMIN_PASSWORD } = require("../config");

function adminMiddleware(req,res,next){
  const token = req.headers.token;
    if(!token){
        return res.status(401).send("Access denied. No token provided.");
    }
 
    const decoded = jwt.verify(token,JWT_ADMIN_PASSWORD);
    if(!decoded){
        return res.status(400).send("Invalid token");
    }

    req.userId = decoded.id; 
    next();
}

module.exports = adminMiddleware;