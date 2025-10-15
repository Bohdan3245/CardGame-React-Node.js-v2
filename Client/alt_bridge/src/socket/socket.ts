import { io, Socket } from "socket.io-client";
import type { Member } from "../store/useLobbyStore";
import type { Card, CardCount, PlayersData } from "../types/gameStates";
const serverUri = import.meta.env.VITE_SERVER_URI;
// type Member = {
//   name: string;
//   isReady: boolean;
// };

interface ServerToClientEvents {
  goToHome: () => void;
  hello: (msg: string) => void;
  message: (msg: string) => void;
  setLobbyData: (data: {
    lobbyID: string;
    lobbyAdmin: string;
    // lobbyMembers: { name: string; readyStatus: boolean }[];
    lobbyMembers: Member[];
  }) => void;
  setLobbyData1: (data: {
    lobbyID: string;
    lobbyAdmin: string;
    // lobbyMembers: { name: string; readyStatus: boolean }[];
    lobbyMembers: Member[];
  }) => void;
  findLobbyResponse: (msg: string) => void;
  successLeaveLobby: (kick?: boolean) => void;
  gameStarted: (num: number) => void;
  setPosition: (arr: string[], playerNumber: number) => void;
  gameState: (data: {
    hand: Card[];
    whoIsMove: string;
    board: Card[];
    countPlayersCards: CardCount[];
    firstMove: string;
  }) => void;
  permissionToPass: (permission: boolean) => void;
  endRound: (data: {
    board: Card[];
    endRound: boolean;
    playersData: PlayersData[];
    whoIsMove: string;
    countPlayersCards: CardCount[];
    numberOfRound: number;
    finishGame: boolean;
    loserList: string[];
  }) => void;
  roundRestarted: (bool: boolean) => void;
  readyToStartNewRuondStatus: (
    statusList: {
      name: string;
      readyStatus: boolean;
    }[]
  ) => void;
  friendRequestUpdated: (data: any) => void;
  onlineStatusOfFriend: (data: {
    username: string;
    onlineStatus: boolean;
  }) => void;
  inviteToLobby: (data: { friendName: string; lobbyID: string }) => void;
}

interface ClientToServerEvents {
  updateToken: (data: { token: string }) => void;
  socketLogin: () => void;
  createLobby: (data: {
    name: string;
    lobbyType: string;
    playerNum: number;
  }) => void;
  joinLobby: (lobbyID: string) => void;
  leaveLobby: () => void;
  readyToStart: (readyStatus: boolean) => void;
  kickPlayer: (username: string) => void;
  startGame: () => void;
  game: () => void;
  playerMove: (
    selectedCard: Card[],
    whoMoved: string,
    conditionFor8: boolean,
    firstMoveCard: string,
    jackSuit: string
  ) => void;
  getOneCard: () => void;
  skipMove: () => void;
  firstMoveSetJackSuit: (suit: string) => void;
  leaveGame: () => void;
  readyToStartNewRound: () => void;
  checkFriendRequest: () => void;
  acceptDeclinReq: (data: { reqName: string; answer: boolean }) => void;
  sendInvite: (username: string) => void;
}

let socket: Socket<ServerToClientEvents, ClientToServerEvents> | null = null;

export const connectSocket = (token: string) => {
  socket = io(serverUri as string, {
    auth: {
      token,
    },
  });

  socket.on("connect", () => {
    console.log("Підключено до сокету:", socket?.id);
  });
};

export const updateSocketToken = (newToken: string) => {
  socket!.emit("updateToken", { token: newToken });
};

// export default socket;
export const getSocket = () => socket;
