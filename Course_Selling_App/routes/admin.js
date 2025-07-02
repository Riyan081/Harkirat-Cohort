const express = require("express");
const Router = express.Router();

const adminRouter = Router();


adminRouter.post("/signup",(req,rews)=>{

});

adminRouter.post("/signin",(req,res)=>{

});

adminRouter.post("/course", (req,res)=>{
    // create course
});


adminRouter.get("/course/bulk", (req,res)=>{

});

 
module.exports = adminRouter;