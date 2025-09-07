const { Router } = require("express");
const adminRouter = Router();
const { AdminModel, CourseModel } = require("../db");
const { JwT_ADMIN_PASSWORD } = require("../config")
const jwt = require("jsonwebtoken");
const { adminAuth } = require("../middlewares/adminAuth");

adminRouter.post("/signup", async function (req, res) {
    const email = req.body.email;
    const password = req.body.password;
    const firstName = req.body.firstName;
    const lastName = req.body.lastName;
  try {
    await AdminModel.create({
      email: email,
      password: password,
      firstName: firstName,
      lastName: lastName,
    });
  } catch (error) {
    res.json({
      message: "Your signup has failed. Please Try Again!",
      error: error.message,
    });
    return
  }
  res.json({
    message: "Sign Up Succeeded!",
  });
});

adminRouter.post("/login", async function (req, res) {
    const { email, password } = req.body;

  const admin = await AdminModel.findOne({
    email: email,
    password: password
  });

  if(admin) {
  const token = jwt.sign({
    id: admin._id
   }, JwT_ADMIN_PASSWORD);
   res.json({
    token: token
   });
  } else {
    res.status(403).json({
      message: "Incorrect Credentials"
    })
  }
});

adminRouter.post("/course", adminAuth, async function (req, res) {
    const adminId = req.userId;

    const {title, description, imageUrl, price,} = req.body;

   const course = await CourseModel.create({
        title, 
        description,
        price,
        imageUrl,
        creatorId: adminId
    });

    res.json({
        message: "Course has been created",
        courseId: course._id
    })

});

adminRouter.put("/update", adminAuth, async function (req, res) {
      const adminId = req.userId;

    const {title, description, imageUrl, price, courseId} = req.body;

   const course = await CourseModel.updateOne( {

    // change only if both of these are available. 
    _id: courseId,
    creatorId: adminId,

   },{
        title, 
        description,
        price,
        imageUrl,
    });

    res.json({
        message: "Course has been Updated ",
        courseId: course._id
    })
});

adminRouter.get("/preview", adminAuth, async function(req, res) {
    const adminId = req.userId;

   const courses = await CourseModel.find( {
    creatorId: adminId,
   });
    res.json({
        message: "These are your courses! ",
        courses
    })
});
adminRouter.delete("/delete", adminAuth, async function (req, res) {
  const { courseId }  = req.body;
  const adminId = req.userId;

  const deleteCourse = await CourseModel.findOneAndDelete ({
       _id: courseId,
       creatorId: adminId
  });
 if(!deleteCourse) {
        return res.status(404).json({message: "Course not found"});
        
    } 
    res.json({message: "Course Deleted!"});
});

module.exports = {
  adminRouter: adminRouter,
};
