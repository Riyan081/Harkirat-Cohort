const express = require("express");
const courseRouter = express.Router();



courseRouter.post("/purchase", (req, res) => {
    // Logic to handle course purchase
    res.send("Course purchase endpoint");
});

courseRouter.get("/preview", (req, res) => {
    // Logic to handle course preview
    res.send("Course preview endpoint");
});

module.exports = courseRouter;
