const jwt = require("jsonwebtoken");
const {JWT_USER_PASSWORD} = require("./config");

function userAuthMiddleware(req,res,next){
    const token = req.headers.token
    const user =  jwt.verify(token,JWT_USER_PASSWORD)

    if(user){
        req.userid = user._id
        next()
    }else{
        res.send(403).json({
            message: "User not found"
        })
    }
}

module.exports = {
    userAuthMiddleware
}

