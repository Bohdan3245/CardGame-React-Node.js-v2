import { create } from "zustand";
type User = {
  username: string;
  setUsername: (username: string) => void;
};

export const useUserStore = create<User>((set) => ({
  username: "",
  setUsername: (name) => set({ username: name }),
}));
