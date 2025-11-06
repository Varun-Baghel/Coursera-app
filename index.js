 const express = require("express");
 const app = express();
 const {userRouter} = require("./user")
 const {courseRouter} = require("./course")
 const port = 3000;
 require ('dotenv').config()
 const mongoose = require("mongoose");
 const {userModel,courseModel} = require("./db");
 //const nodemon = require("nodemon");

 app.use(express.json());
 app.use("/api/v1/user", userRouter);
 //app.use("/api/v1/course", courseRouter);


async function main(){
  try {
     await mongoose.connect(process.env.MONGO_URL)
     app.listen(port,()=>{
     console.log(`Sever is running on ${port}`)
   });
    } catch (error) {
     console.log("This is the error :"+ error);
  }
   
}

main();



