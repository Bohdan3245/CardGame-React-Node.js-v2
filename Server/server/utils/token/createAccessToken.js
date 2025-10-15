const jwt = require("jsonwebtoken");
const createAccessToken = (user) => {
  return jwt.sign(user, process.env.JWT_SECRET, { expiresIn: "15m" });
};

module.exports.createAccessToken = createAccessToken;
