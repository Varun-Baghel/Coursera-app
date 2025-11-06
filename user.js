 const express = require("express");
 const app = express();
 const jwt = require("jsonwebtoken");
 const userRouter = express.Router();
 const {z} = require("zod");
 const bcrypt = require("bcrypt");
 const {userModel,courseModel, purchaseModel} = require("./db");
 const {JWT_USER_PASSWORD} = require("./config");
const { adminAuthMiddleware } = require("./authMiddleware/adminAuth.js");
 
 app.use(express.json());
 
 userRouter.post("/signup", async (req,res)=>{
   const {email, firstname, lastname,password} = req.body;
   console.log("LOG1")
   console.log(req.body);
   const requiredBody =  z.object({
     email: z.string().min(3).max(25).email(),
     firstname: z.string().min(3).max(20),
     lastname:  z.string().min(3).max(20),         
     password: z.string().min(8,{message: "The password must contain 8 characters"}).max(25,{message: "The password should not contain more than 25 characters"})
    })
    
    const parseData = requiredBody.safeParse(req.body);  
    console.log(parseData);
    if(!parseData.success){
      res.json({
        message: "Invalid details",
        error: parseData.error
      })
      return
    }  
    const hashedpass = await bcrypt.hash(password, 10);
     console.log("LOG3")
     try {
       const response = await userModel.create({
            email: email,
            password: hashedpass,
            firstname: firstname,
            lastname: lastname
          })    
           res.json({
                 message: "User signed up successfully"
               })
     } catch (error) {
         res.json({
          message: `something went wrong + ${error}`
         })
     }

       if(!response){
        res.json({
            message: "Something went wrong"
        })
       }else{
               res.json({
                 message: "User signed up successfully"
               })
       }
 })

 userRouter.post("/signin", async (req,res)=>{
     const email = req.body.email;
     const password= req.body.password;
     console.log(req.body);

     const user = await userModel.findOne({
        email: email
     })

     const pass = bcrypt.compare(password,user.password); 
     console.log(pass)

     if(user.email == email && pass === true){
        const token = jwt.sign({
            id: user._id
        },JWT_USER_PASSWORD)

        res.json({
          token: token
        })
     }else{
         res.json({
            message: "Invalid credentials"
         })
     }

 })

 userRouter.get("/purchase",adminAuthMiddleware, async (req, res)=>{
     const userid = req.userid;

     const purchases = await purchaseModel.find({
      userid
     })
     const courseid = []
     
     for (let index = 0; index < purchases.length; index++) {
        courseid.push(purchases[index].courseid);
      }

      const coursedata = await courseid.find({
        id: {$in: courseid}
      })

      res.json({
       purchases,
       coursedata
      })

 })

 module.exports = {
 userRouter: userRouter
 }