import { useFriendStore } from "../../store/useFriendList";

const setFriendList = useFriendStore.getState().setFriends;
const serverUri = import.meta.env.VITE_SERVER_URI;

// const myName = useUserStore.getState().username;

export const getFriendList = async (myName: string) => {
  const token = sessionStorage.getItem("jwt");
  // console.log("ім'я", myName);
  // console.log(token);
  try {
    const res = await fetch(`${serverUri}/api/friends/${myName}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });
    if (!res.ok) {
      console.log("шось пішло не так");
    }
    const data = await res.json();
    console.log(data);
    if (Array.isArray(data)) {
      setFriendList(data);
    } else {
      // console.error("Очікував масив, а прийшло:", data);
      setFriendList([]);
    }

    // console.log("те шо прийшло на сервер", data);
  } catch (err) {}
};
