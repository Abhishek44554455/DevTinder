const express = require("express");
const app = express(); //ye ek express application ka instance create krta hai app ek object hai
// const conectDB = require("./config/database");
const connectDB = require("./config/database");
const User = require("./model/user");

app.use(express.json());
app.post("/signup", async (req, res) => {
  //   _id: ObjectId('6b335a12640409f0792b408a')
  // firstName: "shubhman"
  // lastName: "gill"
  // email: "shubhman@gmail.com"
  // password: "shubhman@123"
  // gender: "male"
  // photoURL: "https://imgs.search.brave.com/FK8kfYRB0bZAuQU1PvdKzZCmemlJvAN0yPMdjf4mexg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZS5zaHV0dGVyc3Rv/Y2suY29tL2ltYWdl/LXBob3RvL3ZpZXct/bGEtbWVpamUtb25l/LW1vc3QtMjYwbnct/MjcxMzY4OTMyOS5q/cGc"

  // skills: Array (4)
  try {
    const {
      firstName,
      lastName,
      password,
      email,
      age,
      gender,
      photoURL,
      skills,
    } = req.body;
    if (!firstName || firstName.length < 4) {
      throw new Error(
        "first name should be mandatory and length should be greater than 4",
      );
    }
    if (!lastName) {
      throw new Error("last name should be required");
    }
    if (typeof age !== "number" || age < 18 || age > 100) {
      throw new Error("age should be between 18 and 100");
    }
    if (password.length < 8) {
      throw new Error("password should be more than 8 characters");
    }

    const user = new User(req.body);
    await user.save();
    res.send("user created successfully");
  } catch (err) {
    // const user = new User(req.body);
    // try {
    //   await user.save();
    //   res.send("user added successfully");
    res.status(404).send(err.message);
  }
});
//API get user by email
app.get("/user", async (req, res) => {
  const userEmail = req.body.email;
  const user = await User.findOne({ email: userEmail });
  try {
    if (user === 0) {
      res.send("user not found");
    } else {
      res.send(user.skills);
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
    // res.send(err.message);

    res.send("some error occurs");
  }
});
//DELETE API
app.delete("/user", async (req, res) => {
  const userId = req.body.userId;
  const user = await User.findByIdAndDelete(userId);
  try {
    res.send(user);
  } catch (err) {
    res.send(err);
  }
});
//UPDATE API
app.patch("/user/:userId", async (req, res) => {
  const userId = req.body.userId;
  const data = req.body;
  try {
    const allowedUpdate = [
      "userId",
      "age",
      "password",
      "gender",
      "skills",
      "photoURL",
    ];
    const isAllowedUpdate = Object.keys(data).every((k) => {
      return allowedUpdate.includes(k);
    });
    if (!isAllowedUpdate) {
      // res.status(400).send("failed to update");
      throw new Error("failed to update");
    }
    const user = await User.findByIdAndUpdate(userId, data, {
      runValidators: true,
      new: true,
    });
    res.send("user updated successfully");
  } catch (err) {
    res.send(err.message);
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
