import type { SxProps, Theme } from "@mui/material";

export const styles: { [key: string]: SxProps<Theme> | any } = {
  userBox: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "10px",
    height: "50px",
    width: "90%",
    margin: "0 auto",
    // marginTop: "10px",
    marginTop: "10px",
    paddingTop: "3px",

    border: "1px solid #2B7A78",
    borderRadius: "8px",
    paddingLeft: "10px",
  },
  userInvite: {
    display: "flex",
    gap: "20px",
  },
  buttonContainer: {
    position: "absolute",
    top: "7px",
    right: "10px",
  },
  warning: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    text: {
      fontSize: "16px",
      textAlign: "center",
      color: "#eae7e7ff",
    },
  },
};
