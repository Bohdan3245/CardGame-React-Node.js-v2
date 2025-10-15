const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");

const { createAccessToken } = require("../utils/token/createAccessToken");

router.post("/refresh-token", (req, res) => {
  const token = req.cookies.refreshToken;
  if (!token) {
    return res.status(401).json({ error: "No refresh token" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userData = {
      id: decoded.id,
      username: decoded.username,
      role: decoded.role,
      sessionID: decoded.sessionID,
    };

    const newAccessToken = createAccessToken(userData);
    res.json({ accessToken: newAccessToken, user: userData });
  } catch (err) {
    res.status(403).json({ error: "Invalid refresh token" });
  }
});

module.exports = router;
