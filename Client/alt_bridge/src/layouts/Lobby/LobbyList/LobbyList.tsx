import { styles } from "./LobbyList.style";
import { useLobbyStore } from "../../../store/useLobbyStore";
import { useFriendStore } from "../../../store/useFriendList";
import { useUserStore } from "../../../store/useUserStore";
import { useNavigate } from "react-router-dom";

import {
  Box,
  Button,
  Typography,
  IconButton,
  Menu,
  MenuItem,
  Drawer,
  Avatar,
} from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import AddIcon from "@mui/icons-material/Add";
import React, { useEffect, useState } from "react";
import { getFriendList } from "../../../components/FriendMenu/getFriendList";
import { getSocket } from "../../../socket/socket";
import { useIsAuthStore } from "../../../store/useAuthStore";

export const LobbyList = () => {
  const userIsAuth = useIsAuthStore.getState().isAuth;
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [selectedPlayerIndex, setSelectedPlayerIndex] = React.useState<
    number | null
  >(null);

  const [readyStatus, setReadyStatus] = useState(false);
  const socket = getSocket();

  const friendList = useFriendStore((state) => state.friends);
  const members = useLobbyStore((state) => state.lobbyMembers);
  const isAdmin =
    useLobbyStore((state) => state.lobbyAdmin) ===
    useUserStore((state) => state.username);

  const handleCopyID = () => {
    navigator.clipboard.writeText(useLobbyStore.getState().lobbyID);
  };

  const handleMenu = (event: React.MouseEvent<HTMLElement>, index: number) => {
    setAnchorEl(event.currentTarget);
    setSelectedPlayerIndex(index);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setSelectedPlayerIndex(null);
  };

  const handleLeaveLobby = () => {
    socket?.emit("leaveLobby");
  };

  const handleReadyStatus = () => {
    if (readyStatus) {
      setReadyStatus(false);
      socket?.emit("readyToStart", false);
    } else {
      setReadyStatus(true);
      socket?.emit("readyToStart", true);
    }
  };

  const kickPlayer = (username: string) => {
    socket?.emit("kickPlayer", username);
  };

  const handleStart = () => {
    socket?.emit("startGame");
  };

  useEffect(() => {
    socket?.on("gameStarted", (num) => {
      const setPlayerNum = useLobbyStore.getState().setPlayerNumber;
      setPlayerNum(num);
      navigate("/gameplay");
      //убирать рендер навбара
      const setGS = useLobbyStore.getState().setGameStarted;
      setGS(true);
    });
  });

  const [open, setOpen] = useState(false);
  const toggleDrawer =
    (open: boolean) => (event: React.KeyboardEvent | React.MouseEvent) => {
      if (
        event.type === "keydown" &&
        ((event as React.KeyboardEvent).key === "Tab" ||
          (event as React.KeyboardEvent).key === "Shift")
      ) {
        return;
      }

      setOpen(open);
    };

  return (
    <Box sx={styles.container}>
      <IconButton sx={styles.exitButton} onClick={() => handleLeaveLobby()}>
        <LogoutIcon sx={{ color: "#FFFF" }} />
      </IconButton>

      <Typography
        sx={{ fontSize: "22px ", marginTop: "20px", cursor: "pointer" }}
        onClick={() => {
          handleCopyID();
        }}
      >
        ID: {useLobbyStore.getState().lobbyID}
      </Typography>
      <Typography sx={{ fontSize: "12px " }}>
        Type: {useLobbyStore.getState().type}
      </Typography>

      <Box sx={styles.playerList}>
        {members.map((player, index) => (
          <Box
            key={index}
            sx={{
              ...styles.userContainer,
              ...(player.readyStatus && {
                borderColor: "#3cb437ff !important",
              }),
            }}
          >
            <Typography>
              {index + 1}. {player.name}
            </Typography>
            <IconButton onClick={(e) => handleMenu(e, index)}>
              <MoreHorizIcon sx={{ color: "#FFFF" }} />
            </IconButton>

            <Menu
              disableScrollLock
              slotProps={{
                paper: {
                  sx: {
                    bgcolor: "#212121",
                    color: "white",
                    borderRadius: 1,
                    boxShadow: 6,
                  },
                },
                list: { sx: { paddingY: 0 } },
              }}
              id="menu-appbar"
              anchorEl={selectedPlayerIndex === index ? anchorEl : null}
              anchorOrigin={{ vertical: "center", horizontal: "right" }}
              keepMounted
              transformOrigin={{ vertical: "top", horizontal: "left" }}
              open={selectedPlayerIndex === index && Boolean(anchorEl)}
              onClose={handleClose}
            >
              <MenuItem sx={styles.menuItem}>Profile</MenuItem>
              <MenuItem sx={styles.menuItem} onClick={handleClose}>
                Add to friend
              </MenuItem>
              <MenuItem
                sx={{
                  ...styles.menuItem,
                  ...(isAdmin && index !== 0
                    ? {
                        color: "#d01b39ff",
                        "&:hover": { bgcolor: "#393838ff" },
                      }
                    : { display: "none" }),
                }}
                onClick={() => {
                  kickPlayer(player.name);
                  handleClose();
                }}
              >
                Kick player
              </MenuItem>
            </Menu>
          </Box>
        ))}
      </Box>

      <Box sx={styles.buttonContainer}>
        <Button sx={styles.readyButton} onClick={() => handleReadyStatus()}>
          ready
        </Button>
        <Button
          sx={isAdmin ? {} : { display: "none" }}
          onClick={() => handleStart()}
        >
          start
        </Button>
      </Box>

      <IconButton
        sx={{
          ...styles.inviteButton,
          display: userIsAuth ? "block" : "none",
        }}
        onClick={() => getFriendList(useUserStore.getState().username)}
      >
        <AddIcon
          fontSize="large"
          sx={{
            color: "#FFFF",
          }}
          onClick={toggleDrawer(true)}
        ></AddIcon>
      </IconButton>
      <Box>
        <Drawer
          // hideBackdrop
          sx={{
            "& .MuiDrawer-paper": {
              width: 300,
              height: 500,
              position: "fixed", // важливо, щоб можна було зміщати вручну
              top: "13%", // ставимо по центру
              right: 20,
              transform: "translateY(-50%)", // мінус половина висоти
              backgroundColor: "#17252A",
              color: "white",
              borderRadius: "12px",
              border: "1.6px solid #40d9d1",
            },
            "& .MuiBackdrop-root": {
              backgroundColor: "transparent",
            },
          }}
          anchor="right"
          open={open}
          onClose={toggleDrawer(false)}
        >
          <Box sx={styles.inviteFriendList}>
            {friendList
              .filter(
                (user) =>
                  user.onlineStatus === true &&
                  !members.some((member) => member.name === user.username)
              )
              .map((user, index) => {
                return (
                  <Box key={index} sx={styles.userBox}>
                    <Avatar sx={styles.avatar} src={user.avatarURL}>
                      {user.avatarURL == "" ? user.username[0] : null}
                    </Avatar>
                    <Typography>{user.username}</Typography>

                    <Box sx={styles.invite}>
                      <Button
                        onClick={() => {
                          socket?.emit("sendInvite", user.username);
                        }}
                      >
                        Invite
                      </Button>
                      {/* <Typography sx={{ color: "#46bb18ff" }}>
                        Invited
                      </Typography> */}
                    </Box>
                  </Box>
                );
              })}
          </Box>
        </Drawer>
      </Box>
    </Box>
  );
};
