const lobbyStorage = require("../lobbyStorage/lobbyStorage.js");
const { sendGameState } = require("../utils/sendGameState.js");
const sizeof = require("sizeof");

module.exports = (socket, io) => {
  socket.on("game", () => {
    const lobby = lobbyStorage.get(socket.lobbyID);
    if (!lobby) {
      socket.emit("goToHome");
      return;
    }
    lobby.countOfReady++;
    console.log(socket.user.username);

    if (lobby.countOfReady === lobby.members.length) {
      lobby.gameStarted = true;
      lobby.engine.setRandomPosition();
      lobby.engine.shuffleDeck();
      lobby.engine.dealingCards();
      lobby.engine.checkConditiosOfFirstMove();
      lobby.countOfPlayersCards();
      lobby.resetReadyStatus();

      console.log(lobby.countPlayersCard);

      io.to(socket.lobbyID).emit(
        "setPosition",
        lobby.playerPosition,
        lobby.members.length
      );

      // io.to(socket.lobbyID).emit("gameStarted");

      console.log(lobby.playerPosition);
      sendGameState(io, lobby);
    }
  });

  socket.on("playerMove", (data) => {
    const lobby = lobbyStorage.get(socket.lobbyID);

    if (
      lobby.engine.setNextMove(
        // data.whoMoved,
        socket.user.username,
        data.move,
        data.conditionFor8,
        data.firstMoveCard,
        data.jackSuit
      )
    ) {
      //раунд закінчився
      if (lobby.engine.checkLoseGame()) {
        sendGameState(io, lobby);
        lobby.countOfReady = 0;

        io.to(socket.lobbyID).emit("endRound", {
          board: lobby.board.slice(-4),
          endRound: true,
          playersData: lobby.getPlayerData(),
          whoIsMove: "",
          countPlayersCards: lobby.countPlayersCard,
          numberOfRound: lobby.numberOfRound,
          finishGame: true,
          loserList: lobby.nameOfLosers,
        });
      } else {
        sendGameState(io, lobby);
        lobby.countOfReady = 0;
        console.log(lobby);
        io.to(socket.lobbyID).emit("endRound", {
          board: lobby.board.slice(-4),
          endRound: true,
          playersData: lobby.getPlayerData(),
          whoIsMove: "",
          countPlayersCards: lobby.countPlayersCard,
          numberOfRound: lobby.numberOfRound,
          finishGame: false,
          loserList: lobby.nameOfLosers,
        });
      }
    } else {
      sendGameState(io, lobby);
    }
    console.log("Розмір лоббі", sizeof.sizeof(lobby));
  });

  socket.on("firstMoveSetJackSuit", (suit) => {
    const lobby = lobbyStorage.get(socket.lobbyID);

    if (lobby.firstMove === socket.user.username) {
      lobby.engine.setJackSuitFirstMove(lobby.whoIsMove, suit);
      sendGameState(io, lobby);
    }
  });

  socket.on("getOneCard", () => {
    const lobby = lobbyStorage.get(socket.lobbyID);
    if (socket.user.username !== lobby.whoIsMove) {
      socket.emit("message", "This is not your move.");
      return;
    }

    const player = lobby.getPlayer(socket.user.username);
    const boardCard = lobby.board.at(-1);

    if (lobby.board.at(-1).value === "6") {
      if (
        player.hand
          .filter((card) => card.value !== "6" && card.value !== "J")
          .some(
            (card) =>
              card.suit == boardCard.suit || card.value == boardCard.value
          )
      ) {
        console.log("потрібна карта є шоб накрити 6");

        player.isTakeCardOnThisMove
          ? socket.emit("message", "You have card for cover 6 ")
          : (lobby.engine.giveCard(socket.user.username, 1),
            lobby.countOfPlayersCards(),
            sendGameState(io, lobby)),
          (player.isTakeCardOnThisMove = true);

        return;
      } else {
        console.log("потрібної карти нема, того можна брати карту");

        lobby.engine.giveCard(socket.user.username, 1);
        lobby.countOfPlayersCards();
        sendGameState(io, lobby);
        return;
      }
    } else {
      //якшо на дошці не 6

      if (lobby.firstMove === socket.user.username) {
        socket.emit("message", "You can't take a card now");
        return;
      }
      if (player.isTakeCardOnThisMove) {
        player.hand.some(
          (card) =>
            card.suit == boardCard.suit ||
            card.value == boardCard.value ||
            card.value === "J"
        )
          ? socket.emit("message", "You already have the required card.")
          : null;
        return;
      } else {
        lobby.engine.giveCard(socket.user.username, 1);
        lobby.countOfPlayersCards();
        player.isTakeCardOnThisMove = true;

        //якшо після видачі карти гравець не може походити, то він автоматично скіпає ход
        if (
          !player.hand.some(
            (card) =>
              card.suit == boardCard.suit ||
              card.value == boardCard.value ||
              card.value === "J"
          )
        ) {
          lobby.engine.skipMove(socket.user.username);
          sendGameState(io, lobby);
          return;
        }
        socket.emit("permissionToPass", player.isTakeCardOnThisMove);
        sendGameState(io, lobby);
        return;
      }
    }
  });

  socket.on("skipMove", () => {
    const lobby = lobbyStorage.get(socket.lobbyID);

    lobby.engine.skipMove(socket.user.username);
    lobby.countOfPlayersCards();
    sendGameState(io, lobby);
  });

  socket.on("readyToStartNewRound", () => {
    const lobby = lobbyStorage.get(socket.lobbyID);
    const playerIndex = lobby.members.findIndex(
      (user) => user.socketID == socket.id
    );

    lobby.members[playerIndex].readyStatus = lobby.members[playerIndex]
      .readyStatus
      ? false
      : true;

    lobby.members[playerIndex].readyStatus
      ? lobby.countOfReady++
      : lobby.countOfReady--;

    io.to(socket.lobbyID).emit(
      "readyToStartNewRuondStatus",
      lobby.getReadyStatus()
    );

    if (lobby.countOfReady === lobby.members.length) {
      switch (lobby.gameFinished) {
        //start new game
        case true:
          lobby.gameFinished = false;
          lobby.engine.prepearToNewGame();
          lobby.engine.setRandomPosition();
          lobby.engine.shuffleDeck();
          lobby.engine.dealingCards();
          lobby.engine.checkConditiosOfFirstMove();
          lobby.countOfPlayersCards();
          lobby.resetReadyStatus();

          io.to(socket.lobbyID).emit(
            "setPosition",
            lobby.playerPosition,
            lobby.members.length
          );
          io.to(socket.lobbyID).emit("roundRestarted", false);
          sendGameState(io, lobby);

          break;

        //start new round
        case false:
          lobby.engine.prepearToNewRound();
          lobby.engine.shuffleDeck();
          lobby.engine.dealingCards();
          lobby.engine.checkConditiosOfFirstMove();
          lobby.countOfPlayersCards();

          lobby.resetReadyStatus();

          io.to(socket.lobbyID).emit("roundRestarted", false);

          sendGameState(io, lobby);
          break;
      }
    }
  });

  socket.on("leaveGame", () => {
    const lobby = lobbyStorage.get(socket.lobbyID);
    lobby.engine.leaveGame(socket.user.username);
    io.to(socket.lobbyID).emit(
      "setPosition",
      lobby.playerPosition,
      lobby.members.length
    );
    sendGameState(io, lobby);
  });
};
