const validator = require("validator");
const validateSignUp = (req) => {
  const { firstName, lastName, email, password } = req.body;
  if (!firstName || !lastName) {
    throw new Error("name is mandatory");
  } else if (firstName.length < 4) {
    throw new Error("length should be greater than 3 ");
  } else if (!validator.isEmail(email)) {
    throw new Error("email is not valid");
  } else if (!validator.isStrongPassword(password)) {
    throw new Error("please enter strong password");
  }
};
module.exports = {
  validateSignUp,
};
