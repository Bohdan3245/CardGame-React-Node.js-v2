import { create } from "zustand";

type IsAuthStore = {
  isAuth: boolean;
  setIsAuth: (isAuth: boolean) => void;
};

export const useIsAuthStore = create<IsAuthStore>((set) => ({
  isAuth: false,
  setIsAuth: (bool) => set({ isAuth: bool }),
}));

/////////////////////////////////
// import { useIsAuthStore } from "../../../store/useAuthStore";  // імпортуєм в потрібний файл

// const setIsAuth = useIsAuthStore((state) => state.setIsAuth);  //змінити state isAuth

// const isAuth = useIsAuthStore((state) => state.isAuth); //отримати значення state
