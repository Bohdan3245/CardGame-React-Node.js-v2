const GameEngine = require("./GameEngine");
const Player = require("./Player");
const lobbyStorage = require("../lobbyStorage/lobbyStorage");

class Lobby {
  constructor(lobbyID) {
    this.lobbyID = lobbyID;
    this.lobbyType = "";
    this.playerNum = 0;
    this.lobbyAdmin = "";
    this.gameStarted = false;
    this.members = [];
    this.countOfReady = 0;
    this.numberOfRound = 1;
    this.gameFinished = false;
    this.nameOfLosers = [];
    this.playerPosition = [];
    this.firstMove = "";
    this.whoIsMove = "";
    this.countPlayersCard = [];
    this.deck = [];
    this.board = [];
    this.engine = new GameEngine(this);
  }

  addPlayer(name, socketID, lobbyID) {
    const player = new Player(name, socketID, lobbyID);
    this.members.push(player);
    return player;
  }

  getPlayers() {
    return this.members;
  }

  getPlayerList() {
    let playerList = [];
    for (let player of this.members) {
      const playerData = {
        name: player.name,
        readyStatus: player.readyStatus,
      };

      playerList.push(playerData);
    }
    return playerList;
  }

  getPlayerData() {
    let playerList = [];
    for (let player of this.members) {
      const playerData = {
        name: player.name,
        hand: player.hand,
        points: player.points,
        howManyPointsAdd: player.howManyPointsAdd,
        countOfGameLose: player.countOfGameLose,
        readyStatus: player.readyStatus,
      };
      playerList.push(playerData);
    }
    return playerList;
  }

  getReadyStatus() {
    let statusList = [];
    for (let player of this.members) {
      const status = {
        name: player.name,
        readyStatus: player.readyStatus,
      };
      statusList.push(status);
    }
    return statusList;
  }

  getPlayerIndex(name) {
    return this.members.findIndex((p) => p.name === name);
  }

  getPlayer(name) {
    const index = this.getPlayerIndex(name);
    return this.members[index];
  }

  getPlayerPositionIndex(name) {
    return this.playerPosition.indexOf(name);
  }

  getNextPlayerPostionIndex(name) {
    return (this.playerPosition.indexOf(name) + 1) % this.playerPosition.length;
  }

  getPlayerSocketID(name) {
    const index = this.getPlayerIndex(name);
    return this.members[index].socketID;
  }

  removePlayer(name) {
    //delete lobby if last player leave
    if (this.members.length === 1) {
      lobbyStorage.delete(this.lobbyID);
      return;
    }

    const index = this.getPlayerIndex(name);

    //pass lobbyAdmin status to next player
    if (this.lobbyAdmin === name) {
      this.lobbyAdmin = this.members[index + 1].name;
    }
    //delete player
    this.members.splice(index, 1);
  }

  getCountOfPlayers() {
    return this.members.length;
  }

  countOfPlayersCards() {
    let nameAndCountCards = [];
    for (let player of this.members) {
      nameAndCountCards.push({
        name: player.name,
        cardCount: player.hand.length,
      });
    }
    //console.log("Ім'я та кількість карт гравців:", nameAndCountCards);
    this.countPlayersCard = nameAndCountCards;
    return nameAndCountCards;
  }

  resetReadyStatus() {
    for (let player of this.members) {
      player.readyStatus = false;
    }
  }
  resetPossibilityToTakeCard(name) {
    const player = this.getPlayer(name);
    player.isTakeCardOnThisMove = false;
    console.log("скидування відбулось");
  }
}

module.exports = Lobby;
