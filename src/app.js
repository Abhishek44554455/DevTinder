const express = require("express");
const app = express(); //ye ek express application ka instance create krta hai app ek object hai

app.use("/", (req, res) => {
  res.send("Hello from the server");
});

app.listen(3000, () => {
  console.log("server is listening at port 3000");
});
