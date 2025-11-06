const jwt = require("jsonwebtoken");
const {JWT_ADMIN_PASSWORD} = require("./config")


function adminAuthMiddleware(req,res,next){
    const token = req.headers.token ;
    const admin = jwt.verify(token,JWT_ADMIN_PASSWORD);

    if(admin){
        req.userid = admin._id;
        next();
    }else{
        res.status(403).json({
            message: "You are not signed in"
        })
    } 
}

module.exports = {
  adminAuthMiddleware
}