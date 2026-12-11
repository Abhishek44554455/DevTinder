const mongoose = require("mongoose");
const connectDB = async () => {
  await mongoose.connect(
    "mongodb+srv://abhi4myself_db_user:B10ZYIFwcUbEawvw@kuchbhi.aservfc.mongodb.net/kuchbhi",
  );
};
module.exports = connectDB;
