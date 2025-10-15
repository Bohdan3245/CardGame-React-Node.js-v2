import { Box, Button, TextField, Typography, Checkbox } from "@mui/material";
import { styles } from "./Registration.style";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { useIsAuthStore } from "../../../store/useAuthStore";
import { useNavigate } from "react-router-dom";
import { useUserStore } from "../../../store/useUserStore";
import { updateSocketToken } from "../../../socket/socket";
import { getSocket } from "../../../socket/socket";
import { getFriendList } from "../../../components/FriendMenu/getFriendList";
// import { useIsAuthStore } from "../../../store/useAuthStore";

export const Registration = () => {
  const serverUri = import.meta.env.VITE_SERVER_URI;
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [repeatedPass, setRepeatedPass] = useState("");
  const [errMessage, setErrMessage] = useState(" ");
  const [hidePass, setHidePass] = useState("password");
  const label = { inputProps: { "aria-label": "Checkbox demo" } };
  const setIsAuth = useIsAuthStore((state) => state.setIsAuth);
  const saveUsername = useUserStore((state) => state.setUsername);
  const socket = getSocket();
  const showPass = () => {
    if (hidePass === "password") return setHidePass("text");
    return setHidePass("password");
  };

  const chekPass = () => {
    password === repeatedPass
      ? handleRegister()
      : setErrMessage("Паролі не співпадають");
  };

  const handleRegister = async () => {
    try {
      const res = await fetch(`${serverUri}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();
      if (res.ok) {
        sessionStorage.setItem("jwt", data.accessToken);
        navigate("/");
        setIsAuth(true);
        saveUsername(data.userData.username);
        updateSocketToken(data.accessToken);
        socket?.emit("socketLogin");
        getFriendList(data.userData.username);
      } else {
        setErrMessage(data.error);
      }
      console.log(data);
    } catch (err) {}
  };

  return (
    <Box sx={styles.container}>
      <Box sx={styles.inputContainer}>
        <TextField
          sx={styles.textField}
          id="outlined-basic"
          label={t("authReg.name")}
          variant="outlined"
          onChange={(e) => setUsername(e.target.value)}
        />
        <TextField
          sx={styles.textField}
          id="outlined-basic"
          label={t("authReg.pass")}
          variant="outlined"
          type={hidePass}
          onChange={(e) => setPassword(e.target.value)}
        />
        <TextField
          sx={styles.textField}
          id="outlined-basic"
          label={t("authReg.repeatPass")}
          variant="outlined"
          type={hidePass}
          onChange={(e) => setRepeatedPass(e.target.value)}
        />
        <Box sx={styles.checkboxContainer}>
          <Typography sx={{ color: "#adb8b8ff", fontSize: "14px" }}>
            Показати пароль
          </Typography>
          <Checkbox
            sx={{ color: "#adb8b8ff" }}
            onClick={() => {
              showPass();
            }}
            {...label}
            size="small"
          />
        </Box>
      </Box>
      <Typography sx={styles.errMessage}>{errMessage}</Typography>
      <Typography>{username}</Typography>
      <Button sx={styles.button} onClick={() => chekPass()}>
        {t("authReg.regButton")}
      </Button>
    </Box>
  );
};
