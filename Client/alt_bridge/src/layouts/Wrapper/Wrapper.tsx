import { Box, Container } from "@mui/material";
import { styles } from "./Wrapper.style";
import { Outlet } from "react-router-dom";
import { NavBar } from "../../components/NavBar/NavBar";
import { useEffect, useState } from "react";
import { connectSocket } from "../../socket/socket";
import { useRefreshToken } from "../../jwt/useRefreshToken";
import { useUserStore } from "../../store/useUserStore";
import { useLobbyStore } from "../../store/useLobbyStore";
import { useNavigate } from "react-router-dom";
import { getSocket } from "../../socket/socket";

import { useFriendStore } from "../../store/useFriendList";
import { useInviteStore } from "../../store/useInviteStore";

export const Wrapper = () => {
  // sessionStorage.setItem("isFirstLoad", "true");
  const serverUri = import.meta.env.VITE_SERVER_URI;
  const [isAuthReady, setIsAuthReady] = useState(false);
  const saveUsername = useUserStore((state) => state.setUsername);
  const showNavBar = useLobbyStore((state) => state.gameStarted);
  const updateFriendStatus = useFriendStore(
    (state) => state.updateFriendStatus
  );

  const setInviteList = useInviteStore((state) => state.setInviteList);

  const navigate = useNavigate();
  const socket = getSocket();
  // const [isFirstLoad, setIsFirstLoad] = useState(true);
  useEffect(() => {
    const goHome = () => {
      navigate("/");
    };

    if (!showNavBar) {
      navigate("/");
    }

    socket?.on("goToHome", goHome);
    return () => {
      socket?.off("goToHome", goHome);
    };
  }, [showNavBar]);

  useEffect(() => {
    const existingToken = sessionStorage.getItem("jwt");

    fetch(`${serverUri}/api/guest/guestAuth`, {
      headers: existingToken
        ? { Authorization: `Bearer ${existingToken}` }
        : {},
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => {
        sessionStorage.setItem("jwt", data.token);
        connectSocket(data.token);
        saveUsername(data.user.username);
        setIsAuthReady(true);
      })
      .catch(console.log);
  }, []);

  useEffect(() => {
    const changeOnlineStatus = (data: {
      username: string;
      onlineStatus: boolean;
    }) => {
      console.log("хто там зайшов в онлайн", data);
      updateFriendStatus(data);
    };

    socket?.on("onlineStatusOfFriend", changeOnlineStatus);
    return () => {
      socket?.off("onlineStatusOfFriend", changeOnlineStatus);
    };
  });

  useEffect(() => {
    const setInviteFromFriend = (data: {
      friendName: string;
      lobbyID: string;
    }) => {
      setInviteList(data);
      console.log(data);
    };

    socket?.on("inviteToLobby", setInviteFromFriend);

    return () => {
      socket?.off("inviteToLobby", setInviteFromFriend);
    };
  });

  useRefreshToken(14, isAuthReady);

  return (
    <Box sx={styles.root}>
      {!showNavBar && <NavBar />}

      <Box component={"main"} sx={styles.main}>
        <Container maxWidth={false} sx={styles.container}>
          <Outlet />
        </Container>
      </Box>
    </Box>
  );
};
