import { styles } from "./Lobby.style";
import { Box, Button, ButtonGroup } from "@mui/material";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { CreateLobby } from "./CreateLobby/CreateLobby";
import { FindLobby } from "./FindLobby/FindLobby";
import { LobbyList } from "./LobbyList/LobbyList";
import { useLobbyStore } from "../../store/useLobbyStore";
import { getSocket } from "../../socket/socket";
import type { Member } from "../../store/useLobbyStore";
import { useUserStore } from "../../store/useUserStore";
import Snackbar from "@mui/material/Snackbar";
import type { SnackbarCloseReason } from "@mui/material/Snackbar";

export const Lobby = () => {
  const { t } = useTranslation();
  // const [isLobbyExist, setIsLobbyExist] = useState("false");
  const [active, setActive] = useState<"create" | "find">("create");
  const beforeStyle = styles.buttons["&::before"] as Record<string, any>;
  const socket = getSocket();

  const isLobbyExist = useLobbyStore((state) => state.isLobbyExist);

  const setLobbyID = useLobbyStore((state) => state.setLobbyID);
  const setLobbyAdmin = useLobbyStore((state) => state.setLobbyAdmin);
  const setLobbyMembers = useLobbyStore((state) => state.setLobbyMembers);
  const setIsLobbyExist = useLobbyStore((state) => state.setIsLobbyExist);
  // const resetLobby = useLobbyStore((state) => state.);

  const [open, setOpen] = useState(false);

  const handleClose = (
    event: React.SyntheticEvent | Event,
    reason?: SnackbarCloseReason
  ) => {
    if (reason === "clickaway") {
      return;
    }

    setOpen(false);
  };

  useEffect(() => {
    const handleLobbyData = (data: {
      lobbyID: string;
      lobbyAdmin: string;
      lobbyMembers: Member[];
    }) => {
      setLobbyID(data.lobbyID);
      setLobbyAdmin(data.lobbyAdmin);
      setLobbyMembers(data.lobbyMembers);
      setIsLobbyExist(true);
      console.log("виповнилось в lobby");
    };

    socket?.on("setLobbyData", handleLobbyData);

    return () => {
      socket?.off("setLobbyData", handleLobbyData);
    };
  }, [socket]);

  useEffect(() => {
    socket?.on("hello", (msg) => console.log(msg));
  });

  useEffect(() => {
    const handleSuccessLeaveLobby = (kick?: boolean) => {
      if (kick) {
        setOpen(true);
      }
      useLobbyStore.getState().resetLobby();
    };
    socket?.on("successLeaveLobby", handleSuccessLeaveLobby);

    return () => {
      socket?.off("successLeaveLobby", handleSuccessLeaveLobby);
    };
  });

  return (
    <Box sx={styles.container}>
      {isLobbyExist ? (
        <LobbyList />
      ) : (
        <Box sx={styles.createLobby}>
          <ButtonGroup variant="contained" aria-label="Basic button group">
            <Button
              onClick={() => setActive("create")}
              sx={{
                ...styles.buttons,
                color: active === "create" ? "#17252A" : "#FFFF",
                transition: "color 0.3s ease 0.3s",
                borderBottomLeftRadius: 0,
                "&::before": {
                  ...beforeStyle,
                  left: 0,
                  backgroundColor: "#40d9d1",

                  transform:
                    active === "create" ? "translateX(0)" : "translateX(100%)",
                },
              }}
            >
              {t("lobby.createLobby")}
            </Button>
            <Button
              onClick={() => setActive("find")}
              sx={{
                ...styles.buttons,
                color: active === "create" ? "#FFFF" : "#17252A",
                transition: "color 0.3s ease 0.3s",
                borderBottomRightRadius: 0,
                "&::before": {
                  ...beforeStyle,
                  left: 0,
                  color: "#17252A",
                  backgroundColor: "#40d9d1",
                  transform:
                    active === "find" ? "translateX(0)" : "translateX(-100%)",
                },
              }}
            >
              {t("lobby.findLobby")}
            </Button>
          </ButtonGroup>
          <Box>{active === "create" ? <CreateLobby /> : <FindLobby />}</Box>
        </Box>
      )}

      <Snackbar
        open={open}
        autoHideDuration={5000}
        onClose={handleClose}
        message="You have been kicked from lobby."
      />
    </Box>
  );
};
