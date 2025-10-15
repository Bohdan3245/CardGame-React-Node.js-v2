import type { SxProps, Theme } from "@mui/material";

export const styles: { [key: string]: SxProps<Theme> } = {
  requestList: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  userBox: {
    position: "relative",
    display: "flex",
    // marginTop: "20px",
    alignItems: "center",
    gap: "20px",
    height: "50px",
    width: "300px",
    margin: "0 auto",
    border: "1px solid #2B7A78",
    borderRadius: "8px",
    paddingLeft: "10px",
  },
  iconBox: {
    position: "absolute",
    top: "5px",
    right: "10px",
  },
  acceptIcon: {
    color: "#FFFF",
    transition: "color 0.3s ease",
    "&:hover": {
      color: "#23f22aff",
    },
  },
  rejectIcon: {
    color: "#FFFF",
    transition: "color 0.3s ease",
    "&:hover": {
      color: "#f22723ff",
    },
  },
  title: {
    textAlign: "center",
    margin: "20px auto",
    color: "#5b7173ff",
  },
};
