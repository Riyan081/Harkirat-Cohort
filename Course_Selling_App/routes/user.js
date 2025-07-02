
const express = require("express");
const userRouter = express.Router();






userRouter.post("/signup", (req,res)=>{

    // User Signup Logic
    res.send("User Signup Endpoint");
});



userRouter.post("/signin",(req,res)=>{
    // User Signin Logic
    res.send("User Signin Endpoint");

});


userRouter.get("/purchases",(req,res)=>{

    // Get User Purchases Logic
    res.send("Get User Purchases Endpoint");
 
});

module.exports = userRouter;