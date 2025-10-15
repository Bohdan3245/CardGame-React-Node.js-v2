import { styles } from "./FriendSearch.styles";
import { Box, TextField, Button, Avatar, Typography } from "@mui/material";
import { useState } from "react";
import { useUserStore } from "../../../store/useUserStore";
export const FriendSearch = () => {
  const [inputValue, setInputValue] = useState("");
  const [userFound, setUserFound] = useState<{
    username: string;
    avatarURL: string;
  } | null>(null);
  const [response, setResponse] = useState<string>("");
  const serverUri = import.meta.env.VITE_SERVER_URI;
  const token = sessionStorage.getItem("jwt");
  const myName = useUserStore.getState().username;

  const handleFind = async () => {
    try {
      console.log(inputValue);
      const res = await fetch(`${serverUri}/api/friends/findFriend`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username: inputValue, myName }),
      });

      if (!res.ok) {
        console.log("шось пішло не так");
      }
      const data = await res.json();
      if (data.username) {
        setUserFound(data);
      } else {
        setResponse(data.message);
      }
      //   setUserFound(data);
      console.log(data);
    } catch (err) {}
  };

  const sendRequest = async () => {
    try {
      const res = await fetch(`${serverUri}/api/friends/friendRequest`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ fromWho: myName, toWho: userFound?.username }), // я тут зупинився
      });

      const data = await res.json();
      setResponse(data.message);
    } catch (err: any) {
      console.log(err.message);
    }
  };

  return (
    <Box>
      <Box sx={styles.inputBox}>
        <TextField
          sx={styles.textField}
          id="outlined-basic"
          label="Enter name"
          variant="outlined"
          autoComplete="off"
          onChange={(e) => setInputValue(e.target.value)}
        />
        <Button
          onClick={() => {
            handleFind();
            setResponse("");
            setUserFound(null);
          }}
        >
          Find
        </Button>
      </Box>
      <Box>
        {userFound && (
          <Box sx={styles.userBox}>
            <Avatar sx={styles.avatar} src={userFound.avatarURL}>
              {userFound.avatarURL == "" ? userFound.username[0] : null}
            </Avatar>
            <Typography>{userFound.username}</Typography>
            <Button
              sx={styles.addButton}
              onClick={() => {
                sendRequest();
                setUserFound(null);
              }}
            >
              Add
            </Button>
          </Box>
        )}
      </Box>

      <Typography sx={styles.response}>{response}</Typography>
    </Box>
  );
};
