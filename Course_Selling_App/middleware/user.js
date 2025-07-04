const { JWT_USER_PASSWORD } = require("../config");
const jwt = require("jsonwebtoken");

function userMiddleware(req,res,next){
  const token = req.headers.token;
    if(!token){
        return res.status(401).send("Access denied. No token provided.");
    }

    const decoded = jwt.verify(token,JWT_USER_PASSWORD);
    if(!decoded){
        return res.status(400).send("Invalid token");
    }

    req.userId = decoded.id;
    next();
}

module.exports = userMiddleware;