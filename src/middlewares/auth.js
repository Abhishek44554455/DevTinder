const authAdmin = (req, res, next) => {
  const token = "xyz";
  const isAdminAuthourised = token === "xyz";
  if (!isAdminAuthourised) {
    res.status(201).send("unauthorised access");
  } else {
    next();
  }
};
const userAuth = (req, res, next) => {
  const token = "xyz";
  const isAdminAuthourised = token === "xyz";
  if (!isAdminAuthourised) {
    res.status(201).send("unauthorised access");
  } else {
    next();
  }
};

module.exports = {
  authAdmin,
  userAuth,
};
