import type { SxProps, Theme } from "@mui/material";

export const styles: { [key: string]: SxProps<Theme> } = {
  container: {
    position: "relative",
    backgroundColor: "#17252A",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    borderRadius: "15px",
    minHeight: "351px",
    width: "600px",
    marginTop: "20px",
  },
  playerList: {
    marginTop: "20px",
  },
  userContainer: {
    display: "flex",
    alignItems: "center",
    border: "1px solid #637272ff",
    borderRadius: "8px",
    minHeight: "40px",
    minWidth: "300px",
    padding: "0 10px",
    marginBottom: "10px",
  },
  buttonContainer: {
    position: "absolute",
    bottom: "10px",
  },
  readyButton: {},
  exitButton: {
    position: "absolute",
    right: "20px",
    top: "20px",
  },
  menuItem: {
    "&:hover": {
      bgcolor: "#393838ff",
    },
  },

  inviteButton: {
    position: "absolute",
    right: "15px",
    bottom: "15px",
  },
  inviteFriendList: {
    position: "relative",
    paddingTop: "20px",
  },

  userBox: {
    position: "relative",
    display: "flex",
    // marginTop: "20px",
    alignItems: "center",
    gap: "20px",
    height: "50px",
    width: "270px",
    margin: "0 auto",
    marginBottom: "8px",
    border: "1px solid #2B7A78",
    borderRadius: "8px",
    paddingLeft: "10px",
  },
  invite: {
    position: "absolute",
    top: "7px",
    right: "7px",
  },
};
