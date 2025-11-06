const express = require('express');
const adminRouter = express.Router();
const {z} = require("zod");
const bcrypt = require("bcrypt");
const { adminModel, courseModel } = require('./db');
require ('dotenv').config()
const jwt = require("jsonwebtoken");
const {JWT_ADMIN_PASSWORD} = require("./config");
const {adminAuthMiddleware} = require("./authMiddleware");



adminRouter.post('/signup',(req,res)=>{
    const {email,password,firstname,lastname} = req.body
     
    const requiredBody = z.object({
        email: z.string().min(3).max(30).email(),
        password: z.string().min(3).max(30),
        firstname: z.string().min(3).max(30),
        lastname: z.string().mix(3).max(30)
    })

    const safeBody = requiredBody.safeParse(req.body)

    if(!safeBody.success){
        res.json({
            message: "Something went wrong!",
            error: `ERROR: ${safeBody.error}`
        })
        return
    }

    const passhashed = bcrypt.hash(password,process.env.SALT);
    
    try {
        const response = adminModel.create({
            email: email,
            password: passhashed,
            firsname: firstname,
            lastname: lastname
        })
    } catch (error) {
        confirm.log(`Error while parsing data ${error}`);
    }

    if(response){
        res.json({
            message: "You are signed up successfully"
        })
    }else{
        res.json({
            message:"Invalid credentails"
        })
    }
     
})

adminRouter.post('/signin',async (req,res)=>{
   const {email, password} = req.body;
   try {
       const user = await adminModel.findOne({
           email,
       })
   } catch (error) {
       console.log(`Error:error`)
   }

   const pass = bcrypt.compare(password, user.password)

   if(user && pass ){  
       const token = jwt.sign({
        id: user._id
       }, JWT_ADMIN_PASSWORD)

       res.json({
         token: token
       })
   }else{
     res.json("Invalid credentials")
   } 
})

adminRouter.post('/create/course',adminAuthMiddleware, async (req,res)=>{
    const adminId = req.userid;

    const {tittle,discription,price,createrid,image} = req.body;
    
    const requiredBody = z.object({
        tittle: z.string().min(3).max(50),
        discription: z.string().min(3).max(100),
        price: z.number(),
        createrid: z.string(),
        image: z.url()
    })

    const safeBody = requiredBody.safeParse(req.body)

    if(!safeBody.success){
        res.json({
            message: "Something went wrong!",
            error: `ERROR: ${safeBody.error}`
        })
        return
    }
    try {
        const course = await adminModel.create({
            tittle: tittle,
            discription:  discription,
            price: price,
            createrid: createrid,
            image: image
        })
        
    } catch (error) {
        res.status(403).json({
            message: `Course not created -> ERROR: ${error}`
        })
    }
    
    res.json({
        message: "course created successfully"
    })
    
})

adminRouter.put('/update/course',adminAuthMiddleware, async (req,res)=>{
   const adminId = req.userid;
   const {tittle,discription,price,createrid,image} = req.body

   try {
     const course = courseModel.updateOne({
        adminId,
        createrid
     },{tittle,
        discription,
        price,
        createrid,
        image} )

        res.json({
            message: "Course Updated successfully",
            courseid: course._id
        })
   } catch (error) {
         res.send(403).json({
            message: `Error: ${error}`
         })
   }
})


adminRouter.get('/my/courses', adminAuthMiddleware, async (req,res)=>{
  const adminId = req.userid;

  try {
   const user= courseModel.find({
      createrid: adminId
   })

    res.json({
        message: "Course updated",
        courses
    })
  } catch (error) {
    res.json({
        message: error
    })
  }  

})