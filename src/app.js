const express = require("express");
const app = express(); //ye ek express application ka instance create krta hai app ek object hai
// const conectDB = require("./config/database");
const connectDB = require("./config/database");
const User = require("./model/user");

app.use(express.json());
app.post("/signup", async (req, res) => {
<<<<<<< HEAD
=======
  //creating a new instance of the User model
  // const user = new User({
  //   firstName: "Abhishek",
  //   lastName: "Anand",
  //   email: "Abhishek@anand",
  //   password: "abhi@123",
  // });
>>>>>>> 2f70b03bd7e9170c5247f99eb4d6d341e2fa7015
  const user = new User(req.body);
  try {
    await user.save();
    res.send("user added successfully");
  } catch (err) {
<<<<<<< HEAD
    res.status(404).send(err);
  }
});
//API get user by email
app.get("/user", async (req, res) => {
  const userEmail = req.body.email;
  const user = await User.find({ email: userEmail });
  try {
    if (user === 0) {
      res.send("user not found");
    } else {
      res.send(user);
    }
  } catch (err) {
    res.send(err);
  }
});
//API feed
app.get("/feed", async (req, res) => {
  const user = await User.find({});
  try {
    res.send(user);
  } catch (err) {
    res.send(err);
=======
    res.send("some error occurs");
>>>>>>> 2f70b03bd7e9170c5247f99eb4d6d341e2fa7015
  }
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
