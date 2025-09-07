const { Router } = require("express");
const { userAuth } = require("../middlewares/userAuth");
const { PurchaseModel, CourseModel } = require("../db");

const courseRouter = Router();


courseRouter.get("/preview", async function (req, res) {
    const courses = await CourseModel.find({});
    res.json({
        message: "All ur courses!",
        courses
    })
});

courseRouter.post("/purchase", userAuth, async function (req, res) {
    const userId = req.userId;
    const courseId = req.body.courseId;

    await PurchaseModel.create({
        userId,
        courseId
    });
    res.json({
        message: "you have successfully bought the course!"
    })
});

module.exports = {
    courseRouter: courseRouter
}