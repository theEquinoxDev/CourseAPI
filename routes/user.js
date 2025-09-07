// const express = require("express");
// const Router = express.Router;
// can also be written like this:
const { Router } = require("express");
const userRouter = Router();
const jwt = require("jsonwebtoken");
const { JWT_USER_PASSWORD } = require("../config");
const { UserModel, PurchaseModel, CourseModel } = require("../db");
const { userAuth } = require("../middlewares/userAuth");

userRouter.post("/signup", async function (req, res) {
  const email = req.body.email;
  const password = req.body.password;
  const firstName = req.body.firstName;
  const lastName = req.body.lastName;

  // const { email, password, firstName, lastName } = req.body -> can be written as well. we are destructuring this way!

  try {
    await UserModel.create({
      email: email,
      password: password,
      firstName: firstName,
      lastName: lastName,
    });
  } catch (error) {
    res.json({
      message: "Your signup has failed. Please Try Again!",
      error: console.log(error),
    });
  }

  res.json({
    message: "Sign Up Succeeded!",
  });
});

userRouter.post("/login", async function (req, res) {
  const { email, password } = req.body;

  const user = await UserModel.findOne({
    email: email,
    password: password,
  });

  if (user) {
    const token = jwt.sign(
      {
        id: user._id,
      },
      JWT_USER_PASSWORD
    );
    res.json({
      token: token,
    });
  } else {
    res.status(403).json({
      message: "Incorrect Credentials",
    });
  }
});

userRouter.get("/purchases", userAuth, async function (req, res) {
  const userId = req.userId;

  const purchases = await PurchaseModel.find({
    userId
  });

  const courseData = await CourseModel.find({
    _id: { $in: purchases.map(x => x.courseId)}
  })

  res.json({
    purchases,
    courseData
  })
});

module.exports = {
  userRouter: userRouter,
};
