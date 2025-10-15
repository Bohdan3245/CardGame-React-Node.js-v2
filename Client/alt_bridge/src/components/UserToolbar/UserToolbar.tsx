import { Box, Typography, IconButton, Drawer, Badge } from "@mui/material";
import { styles } from "./UserTollbar.style";
import GroupIcon from "@mui/icons-material/Group";
import NotificationsIcon from "@mui/icons-material/Notifications";
import { useState } from "react";

import Avatar from "@mui/material/Avatar";
import { useUserStore } from "../../store/useUserStore";
import { useInviteStore } from "../../store/useInviteStore";
import { FriendMenu } from "../FriendMenu/FriendMenu";
import { Notification } from "../NotificationMenu/Notification";

export const UserToolbar = () => {
  const username = useUserStore((state) => state.username);
  const [open, setOpen] = useState(false);
  const [openNotification, setOpenNotification] = useState(false);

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

  const toggleNotificationDrawer =
    (open: boolean) => (event: React.KeyboardEvent | React.MouseEvent) => {
      if (
        event.type === "keydown" &&
        ((event as React.KeyboardEvent).key === "Tab" ||
          (event as React.KeyboardEvent).key === "Shift")
      ) {
        return;
      }

      setOpenNotification(open);
    };

  const handleDrawerClose = () => setOpenNotification(false);

  return (
    <Box sx={styles.container}>
      <IconButton
        onClick={toggleNotificationDrawer(true)}
        disabled={useInviteStore((state) => state.inviteList.length === 0)}
      >
        <Badge
          sx={{
            "& .MuiBadge-badge": {
              backgroundColor: "#40d9d1", // будь-який колір
              fontSize: "0.65rem",
              minWidth: "16px", // ширина бейджика
              height: "16px", // висота бейджика
              padding: "0 4px",
              // color: "#00ff62ff", // теж важливо для dot
            },
          }}
          badgeContent={useInviteStore((state) => state.inviteList.length)}
        >
          <NotificationsIcon sx={{ color: "#FFFF" }} />
        </Badge>
      </IconButton>
      <IconButton>
        <GroupIcon sx={{ color: "#FFFF" }} onClick={toggleDrawer(true)} />
      </IconButton>

      <Box sx={styles.avatarContainer}>
        <Typography sx={styles.username}>{username}</Typography>
        <Avatar
          sx={styles.avatar}
          src="https://polinka.top/uploads/posts/2023-05/1684941619_polinka-top-p-loshad-v-shlyape-kartinki-krasivo-4.jpg"
        ></Avatar>
      </Box>
      {/* <Avatar></Avatar> */}

      <Box>
        <Drawer
          // hideBackdrop
          sx={{
            "& .MuiDrawer-paper": {
              width: 400,
              height: 600, // тепер можна задати висоту
              top: "auto", // відключає прив’язку до верху
              bottom: 20, // наприклад, відступ від низу
              margin: "auto 0", // центрування по вертикалі
              right: 20,
              backgroundColor: "#17252A",
              color: "white",
              borderRadius: "12px 12px 12px 12px", // щоб виглядало як картка
              border: "1.6px solid #40d9d1",
            },
            "& .MuiBackdrop-root": {
              backgroundColor: "transparent", // прозорий фон
            },
          }}
          anchor="right"
          open={open}
          onClose={toggleDrawer(false)}
        >
          <FriendMenu />
        </Drawer>
      </Box>

      {/* Notifications */}
      <Box>
        <Drawer
          // hideBackdrop
          sx={{
            "& .MuiDrawer-paper": {
              width: 400,
              // height: "auto", // тепер можна задати висоту
              height: "500px",
              minHeight: 75,
              maxHeight: 500,
              bottom: "auto", // відключає прив’язку до верху
              top: 80, // наприклад, відступ від низу
              margin: "auto 0", // центрування по вертикалі
              right: 20,
              backgroundColor: "#17252A",
              color: "white",
              borderRadius: "12px 12px 12px 12px", // щоб виглядало як картка
              border: "1.6px solid #40d9d1",
              paddingBottom: "10px",
            },
            "& .MuiBackdrop-root": {
              backgroundColor: "transparent", // прозорий фон
            },
          }}
          anchor="right"
          open={openNotification}
          onClose={toggleNotificationDrawer(false)}
        >
          <Notification onClose={handleDrawerClose} />
        </Drawer>
      </Box>
    </Box>
  );
};
