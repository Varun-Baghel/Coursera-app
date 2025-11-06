 const express = require("express");
 const courseRouter = express.Router();

 courseRouter.get("/preview", (req,res)=>{

    res.json({
        message: "Success"
    })

 })

 courseRouter.post("/purchase", (req,res)=>{
    res.json({
        message: "success"
    })
 })
 

 module.exports ={
    courseRouter: courseRouter
 }

