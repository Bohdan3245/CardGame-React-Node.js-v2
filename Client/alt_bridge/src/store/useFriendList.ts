import { create } from "zustand";
import type { Users } from "../types/users";

type Friend = {
  //   friends: Users[];
  //   setFriends: (friends: any) => void;
  friends: Users[];
  setFriends: (friends: Users[] | ((prev: Users[]) => Users[])) => void;
  updateFriendStatus: (updated: {
    username: string;
    onlineStatus: boolean;
  }) => void;
  removeFriend: (username: string) => void;
};

export const useFriendStore = create<Friend>((set) => ({
  friends: [],
  setFriends: (friends) =>
    set((state) => ({
      friends: typeof friends === "function" ? friends(state.friends) : friends,
    })),
  updateFriendStatus: (updated) =>
    set((state) => ({
      friends: state.friends.map((f) =>
        f.username === updated.username
          ? { ...f, onlineStatus: updated.onlineStatus }
          : f
      ),
    })),
  removeFriend: (username) =>
    set((state) => ({
      friends: state.friends.filter((f) => f.username !== username),
    })),
}));
