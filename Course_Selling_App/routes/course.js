const express = require("express");
const userMiddleware = require("../middleware/user");
const { PurchaseModel ,CourseModel} = require("../db");
const courseRouter = express.Router();



courseRouter.post("/purchase",userMiddleware,async (req, res) => {
    const userId = req.userId;
    const courseId = req.body.courseId;
    if (!userId || !courseId) {
        return res.status(400).json({
            message: "User ID and Course ID are required",
        });
    }

    // Check if the course is already purchased by the user
    const existingPurchase = await PurchaseModel.findOne({
        userId: userId,
        courseId: courseId,
    });

    if (existingPurchase) {
        return res.status(400).json({
            message: "Course already purchased",
        });
    }

    await PurchaseModel.create({
        userId: userId,
        courseId: courseId,
    });

    res.json({
        message: "Course purchased successfully",
        userId: userId,
        courseId: courseId,
    });
});

courseRouter.get("/preview", userMiddleware,async (req, res) => {
    const userId = req.userId;


    const courses = await CourseModel.find({
     
    });

    if (!courses || courses.length === 0) {
        return res.status(404).json({
            message: "No courses available",
        });
    }
    res.json({
        message: "Courses fetched successfully",
        courses: courses,
    });
});

module.exports = courseRouter;
