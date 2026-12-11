const express = require("express");
const app = express(); //ye ek express application ka instance create krta hai app ek object hai
// const conectDB = require("./config/database");
const connectDB = require("./config/database");
const User = require("./model/user");

app.post("/signup", async (req, res) => {
  //creating an instance of the User model
  const user = new User({
    firstName: "Abhishek",
    lastName: "Anand",
    email: "Abhishek@anand",
    password: "abhi@123",
  });
  await user.save();
  res.send("user added successfully");
});

connectDB()
  .then(() => {
    console.log("connection established successfullly");
    app.listen(3000, () => {
      console.log("server is listening at port 3000");
    });
  })
  .catch((err) => {
    console.log("connection is not established successfully");
  });
