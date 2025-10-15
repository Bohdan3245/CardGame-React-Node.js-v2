import { Box, Button, ButtonGroup, Typography } from "@mui/material";

import { useState } from "react";
import { styles } from "./CreateLobby.style";

import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { useTranslation } from "react-i18next";
import { useUserStore } from "../../../store/useUserStore";
import { useLobbyStore } from "../../../store/useLobbyStore";
import { getSocket } from "../../../socket/socket";

export const CreateLobby = () => {
  const { t } = useTranslation();
  const [lobbyType, setLobbyType] = useState<"public" | "privat">("public");

  const [playerCount, setPlayerCount] = useState(2);
  const setType = useLobbyStore((state) => state.setType);

  const username = useUserStore.getState().username;
  const socket = getSocket();

  const hundlePlusClick = () => {
    setPlayerCount((prev) => prev + 1);
  };
  const hundleMinusClick = () => {
    setPlayerCount((prev) => prev - 1);
  };

  const handleCreateLobby = (
    name: string,
    lobbyType: string,
    playerNum: number
  ) => {
    try {
      socket?.emit("createLobby", {
        name: name,
        lobbyType: lobbyType,
        playerNum: playerNum,
      });

      // lobbyType == null ? setType("privat") : {};
      setType(lobbyType);
    } catch (err) {}
  };

  return (
    <Box sx={styles.container}>
      <Typography sx={styles.lobbyType}>{t("lobby.type")}</Typography>
      <ButtonGroup
        disableElevation
        variant="contained"
        aria-label="Disabled button group"
        sx={{ borderColor: "#2B7A78", marginTop: "10px" }}
      >
        <Button
          onClick={() => setLobbyType("public")}
          sx={{
            borderColor: "#2B7A78 !important",
            color: lobbyType === "public" ? "#40d9d1" : "#FFFF",
            backgroundColor: lobbyType === "public" ? "#2B7A78" : "#17252A",
            "&:hover": {
              boxShadow: "inset 0 -1px 0 #2B7A78 !important",
              transition: "box-shadow 0.5s ease",
            },
          }}
        >
          {t("lobby.public")}
        </Button>
        <Button
          onClick={() => setLobbyType("privat")}
          sx={{
            color: "#FFFF",
            backgroundColor: lobbyType === "privat" ? "#2B7A78" : "#17252A",
            "&:hover": {
              boxShadow: "inset 0 -1px 0 #2B7A78 !important",
              transition: "box-shadow 0.5s ease",
            },
          }}
        >
          {t("lobby.privat")}
        </Button>
      </ButtonGroup>

      <Typography sx={styles.playerCount}>{t("lobby.playerCount")}</Typography>
      <Box sx={styles.countBox}>
        <RemoveIcon
          sx={styles.icon}
          onClick={playerCount !== 2 ? hundleMinusClick : undefined}
        />
        <Typography sx={styles.count}>{playerCount}</Typography>

        <AddIcon
          sx={styles.icon}
          onClick={playerCount !== 5 ? hundlePlusClick : undefined}
        />
      </Box>
      <Button
        sx={styles.createButton}
        onClick={() =>
          handleCreateLobby(
            username,
            lobbyType === null ? "public" : lobbyType,
            playerCount
          )
        }
      >
        {t("lobby.createButton")}
      </Button>
    </Box>
  );
};
