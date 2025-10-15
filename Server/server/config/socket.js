const User = require("../models/user");
const lobby = require("../sockets/socketLobby");
const gameLogic = require("../sockets/gameLogic");
const lobbyStorage = require("../lobbyStorage/lobbyStorage.js");
const jwt = require("jsonwebtoken");
const { sendGameState } = require("../utils/sendGameState.js");

const {
  onlineUserByName,
  onlineUserBySocketID,
} = require("../config/onlineUsersStorage.js");

let ioInstance;

// //Map() де ключ це ім'я, а socketID значення
// let onlineUserByName = new Map();
// //Map() де ключ це socketID, а ім'я значення
// let onlineUserBySocketID = new Map();

async function sendMyStatusToFriends(io, myName, mySocketID, status) {
  try {
    const myData = await User.findOne({ username: myName })
      .select("friendList")
      .populate("friendList", "username");
    console.log("FRIEND LIST IN SOCKET: ", myData.friendList);

    let arr = [];
    if (myData.friendList !== null) {
      for (const friend of myData.friendList) {
        if (onlineUserByName.get(friend.username)) {
          // arr.push({
          //   friendName: friend.username,
          //   socketID: onlineUserByName.get(name),
          //   onlineStatus: true,
          // });
          io.to(onlineUserByName.get(friend.username)).emit(
            "onlineStatusOfFriend",
            {
              username: myName,
              onlineStatus: status,
            }
          );
        }
      }
      //відправляє список друзів онлайн на мій акк, коли я авторизуюсь
      // console.log(
      //   `Список онлайн друзів сформований для користувача ${myName}:`
      // );
      // console.log(arr);

      // io.to(mySocketID).emit("myOnlineFriendList", arr);
    }
  } catch (err) {
    console.error("Помилка при надсиланні статусу друзям:", err.message);
  }
}

module.exports = (io) => {
  ioInstance = io;

  //У io.on("connection", ...) — реєструєш всі події юзера через сокет.
  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("updateToken", (data) => {
      const user = jwt.verify(data.token, process.env.JWT_SECRET);
      socket.user = user;
      socket.token = data.token;

      console.log("Дані про залогованого юзера", socket.user);
    });
    // console.log(socket.handshake.headers);

    socket.on("disconnect", async () => {
      ////////////// deleting Map() (Online Friends List) //////////////
      const nameKey = onlineUserBySocketID.get(socket.id);

      //надсилання всім друзям мій статус оффлайн коли я вихожу
      sendMyStatusToFriends(ioInstance, socket.user.username, socket.id, false);

      if (nameKey) {
        onlineUserByName.delete(nameKey);
        onlineUserBySocketID.delete(socket.id);
      }

      //видалення юзера з кімнати при дисконексті(якшо він є в лоббі)

      //if user has joined a lobby, he is removes from this
      if (socket.lobbyID) {
        const lobby = lobbyStorage.get(socket.lobbyID);
        if (lobby.gameStarted) {
          lobby.engine.leaveGame(socket.user.username); //виконується
          sendGameState(io, lobby); //виконується

          socket.to(socket.lobbyID).emit("setLobbyData", {
            //не виконується
            lobbyID: lobby.lobbyID,
            lobbyAdmin: lobby.lobbyAdmin,
            lobbyMembers: lobby.getPlayerList(),
          });
          io.to(socket.lobbyID).emit(
            "setPosition",
            lobby.playerPosition,
            lobby.members.length
          );
        } else {
          lobby.removePlayer(socket.user.username);
          io.to(socket.lobbyID).emit("hello", "hello bitch");
          io.to(socket.lobbyID).emit("setLobbyData", {
            lobbyID: lobby.lobbyID,
            lobbyAdmin: lobby.lobbyAdmin,
            lobbyMembers: lobby.getPlayerList(),
          });
        }

        console.log("віе був у лоббі");
      } else {
        console.log("його не було в ніякому лоббі");
      }

      // console.log("Мапа після видалення де ключ це ім'я: ", onlineUserByName);
      // console.log(
      //   "Мапа після видалення де ключ це socketID: ",
      //   onlineUserBySocketID
      // );

      ////////////////////////////////////////////////////////////////////////

      //Видалення socket.id в базі даних (скоріш за все приберу це коли зрозумію чи треба мені цей айді в бд чи ні)
      await User.updateOne({ socketID: socket.id }, { $set: { socketID: "" } });
      console.log("User disconnect:", socket.id);
    });

    //вся логіка
    ////////////// add Map() (Online Friends List) //////////////
    socket.on("socketLogin", () => {
      // socket.userName = data.name;
      onlineUserByName.set(socket.user.username, socket.id);
      onlineUserBySocketID.set(socket.id, socket.user.username);

      // console.log("Мапа де ключ це ім'я: ", onlineUserByName);
      // console.log("Мапа де ключ це socketID: ", onlineUserBySocketID);

      // відправити всім друзям шо я онлайн
      sendMyStatusToFriends(ioInstance, socket.user.username, socket.id, true);
    });

    //////////////////////////////////////////////////////////////

    socket.on("checkFriendRequest", async ({ username }) => {
      try {
        const user = await User.findOne({ username });

        if (!user) {
          return socket.emit("friendRequestList", { friendRequest: [] });
        }

        socket.emit("friendRequestList", {
          friendRequest: user.friendRequest || [],
        });
      } catch (err) {
        console.error("Помилка при перевірці запитів у друзі:", err);
        socket.emit("friendRequestList", { friendRequest: [] });
      }
    });

    lobby(socket, io);
    gameLogic(socket, io);
  });

  //зміна бд в режимі реального часу
  const changeStream = User.watch();

  changeStream.on("change", async (change) => {
    if (change.operationType === "update") {
      const updatedFields = change.updateDescription.updatedFields;

      // 1. Якщо масив friendRequest повністю оновлено
      const isFullUpdate = updatedFields?.friendRequest !== undefined;
      // 2. Якщо в масив friendRequest було додано/змінено елемент
      const isArrayElementChanged = Object.keys(updatedFields || {}).some(
        (key) => key.startsWith("friendRequest.")
      );

      if (isFullUpdate || isArrayElementChanged) {
        const userId = change.documentKey._id;

        try {
          const user = await User.findById(userId);
          const userRequestList = await User.findById(userId)
            .select("friendRequest")
            .populate("friendRequest", "username avatarURL");
          if (!user) return;
          const socketID = onlineUserByName.get(user.username);

          io.to(socketID).emit("friendRequestUpdated", { userRequestList });
          // console.log(
          //   `User "\x1b[36m${user.username}\x1b[0m" has new friend request.`
          // );
        } catch (err) {
          console.error(
            "Помилка при відправці оновлення через ChangeStream:",
            err
          );
        }
      }
    }
  });
};

// Функція для використання io в інших модулях

module.exports.getIO = () => {
  if (!ioInstance) {
    throw new Error("Socket.io not initiallizated.");
  }
  return ioInstance;
};
