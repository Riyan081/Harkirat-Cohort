const express = require("express");
const adminRouter = express.Router();
const bcrypt = require("bcrypt");
const z = require("zod");
const {adminModel, AdminModel, CourseModel} = require("../db");
const jwt = require("jsonwebtoken");

const { JWT_ADMIN_PASSWORD } = require("../config");
const adminMiddleware = require("../middleware/admin");


adminRouter.post("/signup", async(req,res)=>{
    const requireBody = z.object({
        email:z.string().email().max(50),
        password:z.string().min(6).max(50),
        firstName:z.string().min(1).max(50),
        lastName:z.string().min(1).max(50),

    })

    const parseDataWithSuccess = requireBody.safeParse(req.body);
    if(!parseDataWithSuccess.success){
        return res.status(400).json({
            message:"Invalid input",
            errors:parseDataWithSuccess.error.errors,
        });
    }

    try {
        const { email, password, firstName, lastName } = req.body;
       
    
        const admins = await AdminModel.findOne({ email });
        if (admins) {
          return res.status(400).send("User already exists");
        }
        const hashedpassword = await bcrypt.hash(password, 5);
    
        const admin = await AdminModel.create({
          email,
          password: hashedpassword,
          firstName,
          lastName,
        });
    
        if (!admin) {
          return res.status(500).send("Error creating admin");
        }
    
        res.json({
          message: "User created successfully",
          admin: admin,
        });
      } catch (error) {
        console.error("Error creating Admin:", error);
        res.status(500).send("Internal Server Error");
      }

});

adminRouter.post("/signin", async(req,res)=>{
     try{
        const {email, password} = req.body;
       
        const admin = await AdminModel.findOne({email: email});
        if(!admin){
            return res.status(400).send("Invalid email or password");
        }
    
        const ispasswordValid = await bcrypt.compare(password, admin.password);
        if(!ispasswordValid){
            return res.status(400).send("Invalid email or password");
        }
    
        const token = jwt.sign({
            id:admin._id,
        },JWT_ADMIN_PASSWORD);
    
        res.json({
            message:"User sign in successfully",
            token: token,
        })
    } catch (error) {
        console.error("Error during admin signin:", error);
        res.status(500).send("Internal Server Error");
      }

});

adminRouter.post("/course", adminMiddleware, async (req,res)=>{
    const adminId= req.userId;

    const{title, description, price, imageUrl } = req.body;

    const c = await CourseModel.create({
        title,
        description,
        price,
        imageUrl,
        creatorId: adminId,
    })
   
    if(!c){
        return res.status(500).send("Error creating course");
    }

    res.json({
        message:"Course created successfully",
        course: c,
    });
});


adminRouter.get("/course/bulk", adminMiddleware, async(req,res)=>{
    const adminId = req.userId;

    const courses = await CourseModel.find({
        creatorId: adminId,
    });

    res.json({
        message:"Courses fetched successfully",
        courses: courses,
    })

 

});

adminRouter.put("/course", adminMiddleware, async (req,res)=>{
    const adminId = req.userId;
    const{courseId,title, description, price, imageUrl,creatorId} = req.body;

if(creatorId !== adminId){
    return res.status(403).send("You are not authorized to update this course");
}
     
    const u = await CourseModel.updateOne({
       _id: courseId,
       creatorId: adminId,
    },{
        title,
        description,
        price,
        imageUrl,
    })

    res.json({
        message:"Course updated successfully",
        course: u,
    })



});

 
module.exports = adminRouter;