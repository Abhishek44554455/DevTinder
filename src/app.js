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

app.use(
  "/",
  (req, res, next) => {
    console.log("Request handler1");
    next();
    // res.send("requestHandler 1");
  },
  (req, res) => {
    console.log("handler2");
    // res.send("rquest Handler2");
    next();
  },
);

app.listen(3000, () => {
  console.log("server is listening at port 3000");
});
