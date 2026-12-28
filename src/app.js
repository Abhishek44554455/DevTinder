const express = require("express");
const app = express(); //ye ek express application ka instance create krta hai app ek object hai
// const conectDB = require("./config/database");
const connectDB = require("./config/database");
const User = require("./model/user");

app.use(express.json());
app.post("/signup", async (req, res) => {
  const user = new User(req.body);
  try {
    await user.save();
    res.send("user added successfully");
  } catch (err) {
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
