import { Box, Typography } from "@mui/material";
import { styles } from "./HeroSection.style";
import { useTranslation } from "react-i18next";

export const HeroSection = () => {
  const { t } = useTranslation();
  return (
    <>
      <Box sx={styles.container}>
        <Typography>{t("hero.title")}</Typography>
      </Box>
    </>
  );
};
