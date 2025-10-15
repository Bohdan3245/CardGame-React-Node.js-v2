const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");

const createAccessToken = (user) => {
  return jwt.sign(user, process.env.JWT_SECRET, { expiresIn: "15m" });
};

const createRefreshToken = (user, sessionID) => {
  return jwt.sign({ ...user, sessionID }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

router.get("/guestAuth", (req, res) => {
  const sessionID = crypto.randomUUID();
  const userData = {
    id: crypto.randomUUID(),
    username: "Guest_" + Math.floor(Math.random() * 100000),
    role: "guest",
    sessionID,
  };

  const accessToken = createAccessToken(userData);
  const refreshToken = createRefreshToken(userData, sessionID);

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: false, //в продакшені обов'язково поставити true
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.json({ token: accessToken, user: userData });
});

module.exports = router;
