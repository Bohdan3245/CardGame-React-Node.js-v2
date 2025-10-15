import { useIsAuthStore } from "../store/useAuthStore";
import { updateSocketToken } from "../socket/socket";

export const refreshAccessToken = async (): Promise<string | null> => {
  const userIsAuth = useIsAuthStore.getState().isAuth;
  const serverUri = import.meta.env.VITE_SERVER_URI;
  try {
    const res = await fetch(`${serverUri}/api/refreshToken/refresh-token`, {
      method: "POST",
      credentials: "include",
    });

    if (!res.ok) {
      console.error("Не вдалося оновити токен");
      return null;
    }

    const data = await res.json();
    sessionStorage.setItem("jwt", data.accessToken);
    if (userIsAuth) {
      updateSocketToken(data.accessToken);
    }
    console.log("Токен оновлено: ", data.accessToken);
    console.log(data.user);
    return data.accessToken;
  } catch (err) {
    console.log("Помилка оновлення токена", err);
    return null;
  }
};
