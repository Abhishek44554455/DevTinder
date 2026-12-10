const express = require("express");
const app = express(); //ye ek express application ka instance create krta hai app ek object hai

// app.get("/user", (req, res) => {
//   res.send({ firstName: "Abhishek", lastName: "Anand" });
// });

// app.post("/user", (req, res) => {
//   console.log(req.body);
//   res.send("data is saved successfully saved to the database");
// });

// app.delete("/user", (req, res) => {
//   res.send("deleted sucessfully");
// });

// app.get(
//   "/user",
//   (req, res, next) => {
//     console.log("Request handler1");
//     next();
//     // res.send("requestHandler 1");
//   },
//   (req, res) => {
//     console.log("handler2");
//     res.send("rquest Handler2");
//     // next();
//   },
// );
const { authAdmin, userAuth } = require("./middlewares/auth");
app.use("/admin", authAdmin);
app.get("/admin/getalldata", (req, res, next) => {
  res.send("all data sent");
});
app.get("/admin/deleteuser", (req, res) => {
  res.send("user deleted successfully");
});
app.get("/user/data", userAuth, (req, res) => {
  res.send("user data send successfully");
});

app.listen(3000, () => {
  console.log("server is listening at port 3000");
});
