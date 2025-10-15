import { create } from "zustand";

export interface Member {
  name: string;
  readyStatus: boolean;
}

type Lobby = {
  isLobbyExist: boolean;
  lobbyID: string;
  lobbyAdmin: string;
  lobbyMembers: Member[];
  type: string;
  playerNumber: number;
  gameStarted: boolean;
  setIsLobbyExist: (bool: boolean) => void;
  setLobbyID: (lobbyID: string) => void;
  setLobbyMembers: (members: Member[]) => void;
  setLobbyAdmin: (admin: string) => void;
  setType: (type: string) => void;
  resetLobby: () => void;
  setPlayerNumber: (num: number) => void;
  setGameStarted: (bool: boolean) => void;
};

export const useLobbyStore = create<Lobby>((set) => ({
  isLobbyExist: false,
  lobbyID: "",
  lobbyAdmin: "",
  lobbyMembers: [],
  type: "public",
  playerNumber: 2,
  gameStarted: false,
  setIsLobbyExist: (bool) => set({ isLobbyExist: bool }),
  setLobbyID: (id) => set({ lobbyID: id }),
  setLobbyMembers: (members) => set({ lobbyMembers: members }),
  setLobbyAdmin: (admin) => set({ lobbyAdmin: admin }),
  setType: (type) => set({ type: type }),
  setPlayerNumber: (num) => set({ playerNumber: num }),
  setGameStarted: (bool) => set({ gameStarted: bool }),
  resetLobby: () => {
    set({
      isLobbyExist: false,
      lobbyID: "",
      lobbyAdmin: "",
      lobbyMembers: [],
      type: "public",
      playerNumber: 2,
      gameStarted: false,
    });
  },
}));
