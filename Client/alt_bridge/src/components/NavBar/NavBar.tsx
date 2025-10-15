import { styles } from "./NavBar.style";
import { AppBar, Toolbar, Box, Typography, Button } from "@mui/material";

import { useTranslation } from "react-i18next";
import { NAV_ITEMS } from "./NavBar.constans";
import { useNavigate } from "react-router-dom";
import { useIsAuthStore } from "../../store/useAuthStore";
import { UserToolbar } from "../UserToolbar/UserToolbar";

export const NavBar = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const isAuth = useIsAuthStore((state) => state.isAuth);

  const handleClick = (path: string) => {
    navigate(path);
  };

  return (
    <>
      <AppBar sx={styles.appBar}>
        {/* <Container sx={styles.container}></Container> */}
        <Toolbar sx={styles.toolbar}>
          <Box sx={styles.logoBox}>
            <Typography sx={styles.logo} onClick={() => handleClick("/")}>
              AltBridge
            </Typography>
          </Box>
          <Box sx={styles.navLinkBox}>
            <Typography sx={styles.navLink} onClick={() => handleClick("/")}>
              {t("nav.home")}
            </Typography>

            {NAV_ITEMS.filter((item) => item.path !== "/").map((item) => (
              <Typography
                sx={styles.navLink}
                key={item.label}
                onClick={() => handleClick(item.path)}
              >
                {t(item.label)}
              </Typography>
            ))}
          </Box>
          <Box sx={styles.userToolbar}>
            {isAuth ? (
              <UserToolbar />
            ) : (
              <Button
                sx={styles.signInButton}
                onClick={() => handleClick("/authorization")}
              >
                {t("nav.sign-in")}
              </Button>
            )}
          </Box>
        </Toolbar>
      </AppBar>
    </>
  );
};
