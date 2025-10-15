const jwt = require("jsonwebtoken");
const createRefreshToken = (user, sessionID) => {
  return jwt.sign({ ...user, sessionID }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

module.exports.createRefreshToken = createRefreshToken;
