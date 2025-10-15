import { Box, Button, TextField } from "@mui/material";
import { styles } from "./FindLobby.style";
import { useTranslation } from "react-i18next";
import { useState, useEffect } from "react";
import { getSocket } from "../../../socket/socket";
export const FindLobby = () => {
  const { t } = useTranslation();
  const [inputValue, setInputValue] = useState("");
  const [response, setRespons] = useState("");
  const socket = getSocket();

  const handleFindLobby = () => {
    socket?.emit("joinLobby", inputValue);
  };

  useEffect(() => {
    socket?.on("findLobbyResponse", (data) => {
      setRespons(data);
      console.log(data);
    });
  });

  return (
    <Box sx={styles.container}>
      <TextField
        sx={styles.textField}
        id="outlined-basic"
        label="LobbyID"
        variant="outlined"
        onChange={(e) => setInputValue(e.target.value)}
      />
      {response}
      <Button sx={styles.findButton} onClick={() => handleFindLobby()}>
        {t("lobby.findButton")}
      </Button>
    </Box>
  );
};
