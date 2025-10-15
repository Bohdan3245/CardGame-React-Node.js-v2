import { Box, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { styles } from "./HomePage.style";

export const HomePage = () => {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate("/lobby");
  };

  return (
    <Box sx={styles.box}>
      <Typography>HOME PAGE</Typography>
    </Box>
  );
};
