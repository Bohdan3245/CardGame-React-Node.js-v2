const jwt = require("jsonwebtoken");

function createToken(username) {
  const token = jwt.sign(
    {
      id: crypto.randomUUID(),
      username: username,
      role: "user",
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "6h",
    }
  );
  return token;
}

module.exports.createToken = createToken;
