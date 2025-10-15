import type { SxProps, Theme } from "@mui/material";

type ButtonSx = SxProps<Theme> & {
  "&::before"?: SxProps<Theme>;
};

export const styles: { [key: string]: ButtonSx } = {
  container: {
    backgroundColor: "black ",
    minHeight: "100vh",
    maxWidth: "1500px",
    marginLeft: "auto",
    marginRight: "auto",
    display: "flex",
    flexDirection: "column",
    // justifyContent: "center",
    alignItems: "center",
  },
  buttons: {
    position: "relative",
    overflow: "hidden",
    color: "#fff",
    zIndex: 1,
    width: "300px",
    marginTop: "30px",
    border: "1px solid #40d9d1 !important",
    borderRadius: "12px",

    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      bottom: 0,
      width: "100%",
      zIndex: -1,
      transition: "transform 0.5s ease-in-out",
    },
    "&:hover": {
      backgroundColor: "#17252A",
      transform: "none",
      boxShadow: "none",
    },
    "&:active": {
      backgroundColor: "#17252A",
      transform: "none",
      boxShadow: "none",
    },
    "&:focus": {
      outline: "none",
      boxShadow: "none",
    },
    backgroundColor: "#17252A",
  },
};
