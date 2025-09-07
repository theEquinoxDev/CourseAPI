/*
Create a course selling app
Initialize a new Node.js project
Add Express, jsonwebtoken, mongoose to it as a dependency
Create index.js
Add route skeleton for user signup, login, purchase a course, sees all course, see the purchased course
Add routes for admin login, admin signup, create a course, delete a course, add course content.
Add middlewares for user and admin auth
Add a database (mongodb), use dotenv to store the database connection string
Define the schema for User, Admin, Course, Purchase
Complete the routes for user login, signup, purchase a course, see course
*/

const express = require("express");
const app = express(); // created an instance of express. 
const mongoose = require("mongoose");
const { userRouter } = require("./routes/user");
const { courseRouter } = require("./routes/course");
const { adminRouter } = require("./routes/admin");
require("dotenv").config(); // Load variables from .env



app.use(express.json());

app.use("/user", userRouter); // any request which will come to /user, it will go to the userRouter. eg: /user/login, /user/purchases, etc...
app.use("/course", courseRouter);
app.use("/admin", adminRouter);



async function main() {
   try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    app.listen(3000, () => {
      console.log("Server listening on port 3000");
    });
  } catch (err) {
    console.error("Failed to connect to MongoDB", err);
  }
};

main();