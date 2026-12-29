const mongoose = require("mongoose");
const connectDB = async () => {
  await mongoose.connect(
    "mongodb+srv://abhi4myself_db_user:GgsEyp9PatRKdcTm@admin.me9ppff.mongodb.net/devtinder",
  );
};


module.exports = connectDB;
