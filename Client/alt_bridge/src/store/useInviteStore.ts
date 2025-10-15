import { create } from "zustand";

type Invites = {
  friendName: string;
  lobbyID: string;
};

type InviteList = {
  inviteList: Invites[];
  setInviteList: (invite: Invites) => void;
  removeInvite: (lobbyID: string) => void;
};

export const useInviteStore = create<InviteList>((set) => ({
  inviteList: [],
  setInviteList: (invite) =>
    set((state) => {
      const exists = state.inviteList.some(
        (i) => i.friendName === invite.friendName
      );

      if (exists) {
        // замінюємо старий інвайт новим
        return {
          inviteList: state.inviteList.map((i) =>
            i.friendName === invite.friendName ? invite : i
          ),
        };
      } else {
        // додаємо новий, якщо такого друга ще нема
        return {
          inviteList: [...state.inviteList, invite],
        };
      }
    }),
  removeInvite: (lobbyID) =>
    set((state) => ({
      inviteList: state.inviteList.filter(
        (invite) => invite.lobbyID !== lobbyID
      ),
    })),
}));
