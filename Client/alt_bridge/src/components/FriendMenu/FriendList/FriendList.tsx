import {
  Box,
  Button,
  Avatar,
  Typography,
  Menu,
  MenuItem,
  IconButton,
  Badge,
} from "@mui/material";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import { styles } from "./FriendList.style";
import { useUserStore } from "../../../store/useUserStore";
import { useFriendStore } from "../../../store/useFriendList";
import React, { useEffect, useState } from "react";
import { getFriendList } from "../getFriendList";
export const FriendList = () => {
  const serverUri = import.meta.env.VITE_SERVER_URI;
  const token = sessionStorage.getItem("jwt");
  const myName = useUserStore.getState().username;

  const friendList = useFriendStore((state) => state.friends);
  const rmFriend = useFriendStore((state) => state.removeFriend);

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [selectedPlayerIndex, setSelectedPlayerIndex] = React.useState<
    number | null
  >(null);

  useEffect(() => {
    getFriendList(myName);
    // if (friendList.length > 0) {
    //   setShow(true);
    // }
  }, []);

  const handleMenu = (event: React.MouseEvent<HTMLElement>, index: number) => {
    setAnchorEl(event.currentTarget);
    setSelectedPlayerIndex(index);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setSelectedPlayerIndex(null);
  };

  const removeFriend = async (friendName: string, id: string) => {
    try {
      const res = await fetch(`${serverUri}/api/friends/deleteFriend`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          accOwner: myName,
          friend: friendName,
          id: id,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        rmFriend(friendName);
      }
      console.log(data);
    } catch (err: any) {
      console.log(err.message);
    }
  };

  return (
    <Box sx={{ display: "block" }}>
      {friendList.length == 0 && (
        <Typography sx={styles.title}>
          You don't have any friends yet
        </Typography>
      )}
      <Box sx={styles.friendList}>
        {friendList.map(
          (
            user: {
              _id: string;
              username: string;
              avatarURL: string;
              onlineStatus: boolean;
            },
            index: number
          ) => {
            return (
              <Box sx={styles.userBox} key={index}>
                <Badge
                  sx={{
                    "& .MuiBadge-badge": {
                      backgroundColor: "#34e97aff", // будь-який колір
                      // color: "#00ff62ff", // теж важливо для dot
                    },
                  }}
                  overlap="circular"
                  badgeContent=" "
                  anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "right",
                  }}
                  variant="dot"
                  invisible={!user.onlineStatus}
                >
                  <Avatar sx={styles.avatar} src={user.avatarURL}>
                    {user.username[0]}
                  </Avatar>
                </Badge>

                <Typography>{user.username}</Typography>

                <IconButton
                  sx={styles.option}
                  onClick={(e) => handleMenu(e, index)}
                >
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
                  anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
                  keepMounted
                  transformOrigin={{ vertical: "top", horizontal: "center" }}
                  open={selectedPlayerIndex === index && Boolean(anchorEl)}
                  onClose={handleClose}
                >
                  <MenuItem sx={styles.menuItem}>Profile</MenuItem>
                  <MenuItem
                    sx={styles.menuItem}
                    onClick={() => {
                      removeFriend(user.username, user._id);
                      handleClose();
                    }}
                  >
                    Remove friend
                  </MenuItem>
                </Menu>
              </Box>
            );
          }
        )}
      </Box>
    </Box>
  );
};
