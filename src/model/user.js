const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const mongoose = require("mongoose");
const validator = require("validator");
const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      minlength: 4,
      maxlength: 50,
    },
    lastName: {
      type: String,
      minlength: 4,
      maxlength: 50,
    },
    email: {
      type: String,
      unique: true,
      required: true,
      lowercase: true,
      trim: true,
      validate(value) {
        if (!validator.isEmail(value)) {
          throw new Error("email is invalid");
        }
      },
    },
    password: {
      type: String,
    },
    age: {
      type: Number,
      minlength: 18,
    },
    gender: {
      type: String,
      enum: ["male", "female", "other"],
    },
    photoURL: {
      type: String,
      default:
        "https://imgs.search.brave.com/FK8kfYRB0bZAuQU1PvdKzZCmemlJvAN0yPMdjf4mexg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZS5zaHV0dGVyc3Rv/Y2suY29tL2ltYWdl/LXBob3RvL3ZpZXct/bGEtbWVpamUtb25l/LW1vc3QtMjYwbnct/MjcxMzY4OTMyOS5q/cGc",
      validate(value) {
        if (!validator.isURL(value)) {
          throw new Error("URL is required");
        }
      },
    },
    skills: {
      type: [String],
      validate: {
        validator: (skills) => {
          return skills.length <= 2;
        },
        message: "maximum 3 skills are allowed",
      },
    },
  },
  { timestamps: true },
);

userSchema.methods.getJWT = async function () {
  const user = this;
  const token = jwt.sign({ _id: user._id }, "Abhi@123", { expiresIn: "1d" });
  return token;
};
userSchema.methods.validatePassword = async function (passwordByUser) {
  const user = this;
  const hashPassword = user.password;
  const isPasswordValid = await bcrypt.compare(passwordByUser, hashPassword);
  return isPasswordValid;
};

const User = mongoose.model("user", userSchema);
module.exports = User;
