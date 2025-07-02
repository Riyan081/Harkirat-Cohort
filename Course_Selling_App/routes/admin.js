const express = require("express");
const adminRouter = express.Router();

const {adminModel} = require("../db");


adminRouter.post("/signup",(req,res)=>{
  res.send("Admin Signup Endpoint");
});

adminRouter.post("/signin",(req,res)=>{

    // Admin Signin Logic
    res.send("Admin Signin Endpoint");
});

adminRouter.post("/course", (req,res)=>{
    // create course
    res.send("Create Course Endpoint");
});


adminRouter.get("/course/bulk", (req,res)=>{
    // Get all courses
    res.send("Get All Courses Endpoint");

});

 
module.exports = adminRouter;