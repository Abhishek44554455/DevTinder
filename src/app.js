const express = require("express");
const app = express(); //ye ek express application ka instance create krta hai app ek object hai
// const conectDB = require("./config/database");
const bcrypt = require("bcrypt");
const connectDB = require("./config/database");
const User = require("./model/user");
const { validateSignUp } = require("./utils/validation");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");
const { userAuth } = require("./middlewares/auth");
app.use(cookieParser());
app.use(express.json());

//SIGNUP API
app.post("/signup", async (req, res) => {
  //validation of data
  try {
    validateSignUp(req);
    //encrypting the password
    const { firstName, lastName, email, password } = req.body;
    const hashPassword = await bcrypt.hash(password, 10);
    //save the user
    const user = new User({
      firstName,
      lastName,
      email,
      password: hashPassword,
    });
    await user.save();
    res.send("user saved successfully");
  } catch (err) {
    res.send("Error" + err.message);
  }
});
//LOGIN API
app.post("/login", async (req, res) => {
  //validate if email exist or not
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: email });
    if (!user) {
      throw new Error("invalid credentials");
    }
    const isAllowed = await bcrypt.compare(password, user.password);
    //create a jwt token
    const token = jwt.sign({ _id: user._id }, "Abhi@123");
    //add the token to the cookie and send the response back to the user
    if (isAllowed) {
      res.cookie("token", token);
      res.send("login successfull");
    } else {
      throw new Error("invalid credentials");
    }
  } catch (err) {
    res.status(400).send("ERROR: " + err.message);
  }
});
app.get("/profile", userAuth, async (req, res) => {
  try {
    //cookie validation
    const cookies = req.cookies;
    const { token } = cookies;
    if (!token) {
      throw new Error("invalid token");
    }
    // const user=token
    const decoded = await jwt.verify(token, "Abhi@123");
    // console.log(decoded);
    // console.log(decoded._id);
    const userId = decoded._id;
    const user = await User.findById(userId);
    if (!user) {
      throw new Error("user not exist");
    }
    res.send(user);
  } catch (err) {
    res.send(err.message);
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
