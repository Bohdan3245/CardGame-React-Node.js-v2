import type { SxProps, Theme } from "@mui/material";

export const styles: { [key: string]: SxProps<Theme> } = {
  container: {
    backgroundColor: "#17252A",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    borderBottomLeftRadius: "15px",
    borderBottomRightRadius: "15px",
  },
  createButton: {
    color: "white",
    minWidth: "200px",
    border: "1px solid #40d9d1 ",
    borderRadius: "20px",
    marginBottom: "30px",
    "&:hover": {
      backgroundColor: "#2B7A78",
    },
  },

  select: {
    color: "#FFFF",
    border: "1px solid #2B7A78 ",
    minWidth: "200px",
  },
  label: {
    color: "#FFFF",
  },
  menuItem: {
    backgroundColor: "#17252A !important",
  },
  lobbyType: {
    color: "#17252a",
    letterSpacing: "2px",
    textShadow: `
    -0.5px -0.5px 0 #40d9d1,
    0.5px -0.5px 0 #40d9d1,
    -0.5px 0.5px 0 #40d9d1,
    0.5px 0.5px 0 #40d9d1
  `,
    marginTop: "20px",
    fontSize: "25px",
    fontWeight: 800,
  },
  playerCount: {
    position: "relative",
    fontSize: "25px",
    fontWeight: 800,
    color: "#17252a",
    letterSpacing: "2px",
    textShadow: `
    -0.5px -0.5px 0 #40d9d1,
    0.5px -0.5px 0 #40d9d1,
    -0.5px 0.5px 0 #40d9d1,
    0.5px 0.5px 0 #40d9d1
  `,
    marginTop: "50px",
    marginBottom: " 10px",
    "&::before": {
      content: '""',
      position: "absolute",
      top: "-25px", // відступ зверху
      left: "50%",
      transform: "translateX(-50%)",
      width: "350px", // ширина самої лінії
      margin: "0 auto",
      height: "1px",
      backgroundColor: "#2B7A78", // будь-який колір
      boxShadow: "0 0 10px 0.5px #40d9d1",
    },
  },
  countBox: {
    display: "flex",
    gap: "10px",
    alignItems: "center",
    marginBottom: "40px",
  },
  count: {
    // paddingBottom: "10px",
    fontSize: "25px",
  },
  icon: {
    color: "",
    cursor: "pointer",
    "&:hover": {
      transform: "scale(1.2)",
      transition: "transform 0.3s ease",
    },
  },
};
