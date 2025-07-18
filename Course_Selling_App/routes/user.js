const express = require("express");
const { UserModel ,PurchaseModel,CourseModel} = require("../db");
const userRouter = express.Router();
const bcrypt = require("bcrypt");
const z = require("zod");
const jwt = require("jsonwebtoken");
const { JWT_USER_PASSWORD } = require("../config");
const userMiddleware = require("../middleware/user");


userRouter.post("/signup", async (req, res) => {
  const requireBody = z.object({
    email: z.string().email().max(50),
    password: z.string().min(6).max(50),
    firstName: z.string().min(1).max(50),
    lastName: z.string().min(1).max(50), //if it is optional  lastName: z.string().min(1).max(50).optional(),
  });

  const parseDataWithSucess = requireBody.safeParse(req.body);
  if (!parseDataWithSucess.success) {
    return res.status(400).json({
      message: "Invalid input",
      errors: parseDataWithSucess.error.errors,
    });
  }
  try {
    const { email, password, firstName, lastName } = req.body;
   

    const users = await UserModel.findOne({ email });
    if (users) {
      return res.status(400).send("User already exists");
    }
    const hashedpassword = await bcrypt.hash(password, 5);

    const user = await UserModel.create({
      email,
      password: hashedpassword,
      firstName,
      lastName,
    });

    if (!user) {
      return res.status(500).send("Error creating user");
    }

    res.json({
      message: "User created successfully",
      user: user,
    });
  } catch (error) {
    console.error("Error creating user:", error);
    res.status(500).send("Internal Server Error");
  }
});

userRouter.post("/signin", async (req, res) => {
    try{
    const {email, password} = req.body;
   
    const user = await UserModel.findOne({email: email});
    if(!user){
        return res.status(400).send("Invalid email or password");
    }

    const ispasswordValid = await bcrypt.compare(password, user.password);
    if(!ispasswordValid){
        return res.status(400).send("Invalid email or password");
    }

    const token = jwt.sign({
        id:user._id,
    },JWT_USER_PASSWORD);

    res.json({
        message:"User sign in successfully",
        token: token,
    })
} catch (error) {
    console.error("Error during user signin:", error);
    res.status(500).send("Internal Server Error");
  }
  
});

userRouter.get("/purchases",userMiddleware, async (req, res) => {
 const userId = req.userId;
  if (!userId) {
    return res.status(400).json({
      message: "User ID is required",
    });
  }

  const purchased = await PurchaseModel.find({
    userId: userId
  })


  if(!purchased || purchased.length===0){
    return res.status(400).json({
        message: "No courses purchased",
    })
  }

  

  courseData = await CourseModel.find({
   _id:{$in: purchased.map(p => p.courseId)}
  })

  res.json({
    message: "Purchased courses fetched successfully",
    purchased: purchased,
    courses: courseData,
  })
   
});

module.exports = userRouter;
