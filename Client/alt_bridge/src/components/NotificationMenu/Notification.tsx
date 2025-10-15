import { Box, Button, Typography, Avatar } from "@mui/material";
import { useInviteStore } from "../../store/useInviteStore";
import { useFriendStore } from "../../store/useFriendList";
import { styles } from "./Notification.style";
import { getSocket } from "../../socket/socket";
import { useNavigate } from "react-router-dom";
import { useLobbyStore } from "../../store/useLobbyStore";
import type { Member } from "../../store/useLobbyStore";
import { useEffect, useState } from "react";

type NotificationProps = { onClose: () => void };

export const Notification = ({ onClose }: NotificationProps) => {
  const socket = getSocket();
  const navigate = useNavigate();
  let inviteList = useInviteStore((state) => state.inviteList);
  const friendList = useFriendStore((state) => state.friends);

  const isLobbyExist = useLobbyStore((state) => state.isLobbyExist);

  const setLobbyID = useLobbyStore((state) => state.setLobbyID);
  const setLobbyAdmin = useLobbyStore((state) => state.setLobbyAdmin);
  const setLobbyMembers = useLobbyStore((state) => state.setLobbyMembers);
  const setIsLobbyExist = useLobbyStore((state) => state.setIsLobbyExist);

  const [expandedBox, setExpandedBox] = useState<string | null>(null);

  const handleFindLobby = (lobbyID: string) => {
    socket?.emit("joinLobby", lobbyID);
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

  const goToLobby = (lobbyID: string) => {
    handleFindLobby(lobbyID);
    navigate("/play");
    useInviteStore.getState().removeInvite(lobbyID);
    onClose();
  };

  return (
    <Box>
      {inviteList.map((user, index) => {
        const isExpanded = expandedBox === user.lobbyID; // чи цей юзер зараз розгорнутий
        return (
          <Box
            sx={{
              ...styles.userBox,
              height: isExpanded ? "150px" : "50px",
              transition: "height  0.3s ease",
            }}
            key={index}
          >
            <Box sx={styles.userInvite}>
              <Avatar
                sx={styles.avatar}
                src={
                  friendList.find((u) => u.username === user.friendName)
                    ?.avatarURL
                }
              >
                {user.friendName[0]}
              </Avatar>
              <Box>
                <Typography>{user.friendName} </Typography>
                <Typography sx={{ fontSize: "15px", color: "#929092ff" }}>
                  invite you to lobby
                </Typography>
              </Box>
              <Box sx={styles.buttonContainer}>
                <Button
                  onClick={() => {
                    // handleAcceptClick(user.lobbyID);

                    if (isLobbyExist) {
                      setExpandedBox(
                        expandedBox === user.lobbyID ? null : user.lobbyID
                      ); // перемикаємо тільки цей бокс
                    } else {
                      goToLobby(user.lobbyID);
                    }
                  }}
                >
                  accept
                </Button>
                <Button
                  onClick={() => {
                    useInviteStore.getState().removeInvite(user.lobbyID);
                    if (useInviteStore.getState().inviteList.length === 0) {
                      onClose();
                    }
                  }}
                >
                  decline
                </Button>
              </Box>
            </Box>
            <Box
              sx={{
                ...styles.warning,
                // display: isExpanded ? "flex" : "none",
                opacity: isExpanded ? 1 : 0,
                transition: "opacity 0.3s ease",
                pointerEvents: isExpanded ? "auto" : "none", // щоб блок не кликався поки невидимий
              }}
            >
              <Typography sx={styles.warning.text}>
                Are you sure you want to leave the current lobby?
              </Typography>
              <Box>
                <Button
                  onClick={() => {
                    socket?.emit("leaveLobby");
                    goToLobby(user.lobbyID);
                  }}
                >
                  Yes
                </Button>
                <Button onClick={() => setExpandedBox(null)}>No</Button>
              </Box>
            </Box>
          </Box>
        );
      })}
    </Box>
  );
};
