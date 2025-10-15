require("dotenv").config();
const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const connectDB = require("./config/db");
const app = express();
const port = process.env.PORT;
const http = require("http");
const { Server } = require("socket.io");
const server = http.createServer(app);
const cookieParser = require("cookie-parser");

//ініціалізація socket.io
const io = new Server(server, {
  cors: {
    origin: "*", // дозволити доступ з будь-якого джерела (для розробки)
  },
});

require("./config/socket")(io); //Підключаємо логіку сокетів

connectDB(); // підключення DB

// Middleware для парсингу JSON та дозволу CORS
app.use(express.json()); //дозволяє приймати запити формату json
app.use(express.text()); //дозволяє приймати запити формату text
app.use(
  cors({
    origin: "http://localhost:3000", // твій фронтенд
    credentials: true, // дозволити кукі
  })
); // дозволяє приймати запити з React
app.use(cookieParser());

io.use((socket, next) => {
  const token = socket.handshake.auth.token;
  try {
    const user = jwt.verify(token, process.env.JWT_SECRET);
    socket.user = user;
    socket.token = token;
    console.log("Дані про юзера: ", socket.user);
    next();
  } catch (err) {
    return next(new Error("Authentication error"));
  }
});

//імпорт маршрутів
const authRouters = require("./routers/auth");
app.use("/api/auth", authRouters);

const friendsRouters = require("./routers/friends");
app.use("/api/friends", friendsRouters);

const guestRouthers = require("./routers/guest");
app.use("/api/guest", guestRouthers);

const refreshTokenRouters = require("./routers/refreshToken");
app.use("/api/refreshToken", refreshTokenRouters);

// запуск сервера
server.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
