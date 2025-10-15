import { styles } from "./AuthReg.style";
import { Box, Button, ButtonGroup } from "@mui/material";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Auth } from "./Auth/Auth";
import { Registration } from "./Registration/Registration";

export const AuthReg = () => {
  const { t } = useTranslation();
  const [active, setActive] = useState<"login" | "reg">("login");
  const beforeStyle = styles.buttons["&::before"] as Record<string, any>;
  return (
    <Box sx={styles.container}>
      <Box>
        <ButtonGroup variant="contained" aria-label="Basic button group">
          <Button
            onClick={() => setActive("login")}
            sx={{
              ...styles.buttons,
              color: active === "login" ? "#17252A" : "#FFFF",
              transition: "color 0.3s ease 0.3s",
              borderBottomLeftRadius: 0,
              "&::before": {
                ...beforeStyle,
                left: 0,
                backgroundColor: "#40d9d1",

                transform:
                  active === "login" ? "translateX(0)" : "translateX(100%)",
              },
            }}
          >
            {t("authReg.sign-in")}
          </Button>
          <Button
            onClick={() => setActive("reg")}
            sx={{
              ...styles.buttons,
              color: active === "login" ? "#FFFF" : "#17252A",
              transition: "color 0.3s ease 0.3s",
              borderBottomRightRadius: 0,
              "&::before": {
                ...beforeStyle,
                left: 0,
                color: "#17252A",
                backgroundColor: "#40d9d1",
                transform:
                  active === "reg" ? "translateX(0)" : "translateX(-100%)",
              },
            }}
          >
            {t("authReg.sign-up")}
          </Button>
        </ButtonGroup>
        <Box>{active === "login" ? <Auth /> : <Registration />}</Box>
      </Box>
    </Box>
  );
};
