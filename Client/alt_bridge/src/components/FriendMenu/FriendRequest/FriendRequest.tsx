import { Box, Button, Typography, Avatar, IconButton } from "@mui/material";
import { useState, useEffect } from "react";
import { getSocket } from "../../../socket/socket";
import { useUserStore } from "../../../store/useUserStore";
import { styles } from "./FriendRequest.style";
import DoneIcon from "@mui/icons-material/Done";
import DoNotDisturbAltIcon from "@mui/icons-material/DoNotDisturbAlt";

export const FriendRequest = () => {
  const socket = getSocket();
  const serverUri = import.meta.env.VITE_SERVER_URI;
  const token = sessionStorage.getItem("jwt");
  const myName = useUserStore.getState().username;
  const [requestList, setRequestList] = useState<any>([]);

  //Запити на додавання в друзі
  // useEffect(() => {
  //   socket?.emit("checkFriendRequest");

  //   socket?.on("friendRequestList", (data) => {
  //     setFrRequestList(data || { friendRequest: [] });
  //   });
  //   socket?.on("friendRequestUpdated", (data) => {
  //     if (data.username === myName) {
  //       setFrRequestList({ friendRequest: data.friendRequest });
  //       console.log("шо приходить з сервера: ", data);
  //     }
  //   });

  //   return () => {
  //     socket?.off("friendRequestList");
  //     socket?.off("friendRequestUpdated");
  //   };
  // }, [myName]);

  const checkFriendRequest = async () => {
    try {
      const res = await fetch(`${serverUri}/api/friends/checkFriendRequest`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username: myName }),
      });

      const data = await res.json();
      setRequestList(data.requestList.friendRequest);
      // setResponse(data.message);
    } catch (err: any) {
      console.log(err.message);
    }
  };

  useEffect(() => {
    checkFriendRequest();
  }, []);

  useEffect(() => {
    const setList = (data: any) => {
      setRequestList(data.userRequestList.friendRequest);
    };

    socket?.on("friendRequestUpdated", setList);
    return () => {
      socket?.off("friendRequestUpdated", setList);
    };
  });

  const acceptDeclinReq = async (friendName: string, answer: boolean) => {
    try {
      const res = await fetch(`${serverUri}/api/friends/acceptDeclinReq`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          accOwner: myName,
          friend: friendName,
          answer: answer,
        }),
      });
      const data = await res.json();
      console.log(data);
    } catch (err: any) {
      console.log(err.message);
    }
  };

  return (
    <Box>
      {requestList.length == 0 && (
        <Typography sx={styles.title}>
          You don't have any friends request yet
        </Typography>
      )}
      <Box sx={styles.requestList}>
        {requestList.map(
          (user: { username: string; avatarURL: string }, index: number) => {
            return (
              <Box key={index} sx={styles.userBox}>
                <Avatar sx={styles.avatar} src={user.avatarURL}>
                  {user.avatarURL == "" ? user.username[0] : null}
                </Avatar>
                {user.username}

                <Box sx={styles.iconBox}>
                  <IconButton
                    onClick={() => acceptDeclinReq(user.username, true)}
                  >
                    <DoneIcon sx={styles.acceptIcon} />
                  </IconButton>
                  <IconButton
                    onClick={() => acceptDeclinReq(user.username, false)}
                  >
                    <DoNotDisturbAltIcon sx={styles.rejectIcon} />
                  </IconButton>
                </Box>
              </Box>
            );
          }
        )}
      </Box>
    </Box>
  );
};
