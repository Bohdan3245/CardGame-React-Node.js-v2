const { createUnicueLobbyId } = require("../utils/createUniqueLobbyID.js");
const lobbyStorage = require("../lobbyStorage/lobbyStorage.js");
const Lobby = require("../classes/Lobby.js");

const {
  onlineUserByName,
  onlineUserBySocketID,
} = require("../config/onlineUsersStorage.js");

module.exports = (socket, io) => {
  socket.on("createLobby", (data) => {
    const lobbyID = createUnicueLobbyId();
    socket.join(lobbyID);
    //create lobby
    const newLobby = new Lobby(lobbyID);
    //add player to lobby
    newLobby.addPlayer(data.name, socket.id, lobbyID);
    //set lobby admin
    newLobby.lobbyAdmin = data.name;
    //set type of lobby
    newLobby.lobbyType = data.lobbyType;
    //set player number of lobby
    newLobby.playerNum = data.playerNum;
    //save lobby in lobbyStorage
    lobbyStorage.set(newLobby.lobbyID, newLobby);
    //send list of lobby members
    // io.to(lobbyID).emit("lobbyMembers", newLobby.members);
    //add lobbyID in socket object for get ID when socket disconnected
    socket.lobbyID = lobbyID;

    io.to(lobbyID).emit("setLobbyData", {
      lobbyID: lobbyID,
      lobbyAdmin: newLobby.lobbyAdmin,
      lobbyMembers: newLobby.getPlayerList(),
    });

    console.log(newLobby);
    console.log(socket.user);
  });

  socket.on("joinLobby", (lobbyID) => {
    console.log(lobbyID);
    console.log(socket.user);
    if (!lobbyStorage.has(lobbyID)) {
      io.to(socket.id).emit("findLobbyResponse", "This lobby doesn't exist.");
      return;
    }

    const lobby = lobbyStorage.get(lobbyID);
    if (lobby.members.length == lobby.playerNum) {
      io.to(socket.id).emit("findLobbyResponse", "This lobby is full.");
      return;
    }

    socket.join(lobbyID);
    lobby.addPlayer(socket.user.username, socket.id, lobbyID);

    // io.to(socket.id).emit("response", { message: "ok" });
    io.to(lobbyID).emit("setLobbyData", {
      lobbyID: lobbyID,
      lobbyAdmin: lobby.lobbyAdmin,
      lobbyMembers: lobby.getPlayerList(),
    });
    //add lobbyID in socket object for get ID when socket disconnected
    socket.lobbyID = lobbyID;
  });

  socket.on("leaveLobby", () => {
    const lobby = lobbyStorage.get(socket.lobbyID);
    lobby.removePlayer(socket.user.username);

    // io.to(socket.lobbyID).emit("setLobbyAdmin", lobby.lobbyAdmin);
    // socket.to(data.lobbyID).emit("lobbyMembers", lobby.members);
    socket.leave(socket.lobbyID);

    io.to(socket.lobbyID).emit("setLobbyData", {
      lobbyID: lobby.lobbyID,
      lobbyAdmin: lobby.lobbyAdmin,
      lobbyMembers: lobby.getPlayerList(),
    });

    io.to(socket.id).emit("successLeaveLobby");

    //remove lobbyID in socket
    socket.lobbyID = "";
  });

  socket.on("kickPlayer", (username) => {
    console.log("ІМ'Я ЯКЕ ПЕРЕДАЄТЬСЯ: ", username);
    const lobby = lobbyStorage.get(socket.lobbyID);
    // socket.leave(socket.lobbyID);
    const socketToKickID = lobby.getPlayerSocketID(username);
    lobby.removePlayer(username);
    const socketToKick = io.sockets.sockets.get(socketToKickID);
    socketToKick.leave(socket.lobbyID);

    io.to(socketToKickID).emit("successLeaveLobby", true);

    io.to(socket.lobbyID).emit("setLobbyData", {
      lobbyID: lobby.lobbyID,
      lobbyAdmin: lobby.lobbyAdmin,
      lobbyMembers: lobby.getPlayerList(),
    });
  });

  socket.on("readyToStart", (readyStatus) => {
    const lobby = lobbyStorage.get(socket.lobbyID);
    const playerIndex = lobby.getPlayerIndex(socket.user.username);
    lobby.members[playerIndex].readyStatus = readyStatus;

    io.to(socket.lobbyID).emit("setLobbyData", {
      lobbyID: lobby.lobbyID,
      lobbyAdmin: lobby.lobbyAdmin,
      lobbyMembers: lobby.getPlayerList(),
    });

    console.log(lobby.getPlayerList());
  });

  socket.on("startGame", () => {
    const lobby = lobbyStorage.get(socket.lobbyID);
    io.to(socket.lobbyID).emit("gameStarted", lobby.members.length);
  });

  socket.on("sendInvite", (username) => {
    const socketID = onlineUserByName.get(username);

    if (socketID) {
      io.to(socketID).emit("inviteToLobby", {
        friendName: socket.user.username,
        lobbyID: socket.lobbyID,
      });
    }
  });
};
