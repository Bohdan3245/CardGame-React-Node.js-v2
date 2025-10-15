import type { SxProps, Theme } from "@mui/material";

export const styles: { [key: string]: SxProps<Theme> } = {
  container: {
    textAlign: "center",
    maxWidth: 1500,
    px: { xs: 2, sm: 3, md: 4 },
    mx: "auto",
    width: "100%",
  },
};
