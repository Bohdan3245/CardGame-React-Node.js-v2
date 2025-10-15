export const styles: { [key: string]: any } = {
  container: {
    position: "relative",
    bgcolor: "#02141aff",
    minHeight: "100vh",
    minWidth: "100%",
  },
  fieldContainer: {
    width: "600px",
    height: "300px",
    background: "#0f9726ff",
    position: "absolute",
    top: "48%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    borderRadius: "150px",
    border: "12px solid #562703ff",
  },

  pl1Container: {
    position: "absolute",
    // bgcolor: "#f54343ff",
    width: "100%",
    minHeight: "150px",
    bottom: "0",
    display: "flex",
    flexDirection: "column",
  },
  player1: {
    whiteSpace: "nowrap",
    overflowX: "auto", // дозволяє горизонтальний скрол
    overflowY: "hidden",
    // bgcolor: "#2c5d7aff",
    margin: "0 auto",
    minHeight: "170px",
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-end",
    paddingBottom: "15px",
    gap: "5px",
  },

  positionContainer: {
    position: "relative",
  },

  playerContainer: {
    bgcolor: "#2c5d7aff",
    width: "250px",
    height: "190px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },

  2: {
    player2Container: {
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, 0)",
    },
    player3Container: { display: "none" },
    player4Container: { display: "none" },
    player5Container: { display: "none" },
  },

  3: {
    player2Container: {
      position: "absolute",
      top: "50%",
      left: "25%",
      transform: "translate(-50%, 0)",
    },
    player3Container: {
      position: "absolute",
      top: "50%",
      left: "75%",
      transform: "translate(-50%, 0)",
    },
    player4Container: { display: "none" },
    player5Container: { display: "none" },
  },

  4: {
    player2Container: {
      position: "absolute",
      top: "180px",
      left: "1%",
    },
    player3Container: {
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, 0)",
    },
    player4Container: {
      position: "absolute",
      top: "180px",
      right: "1%",
    },
    player5Container: { display: "none" },
  },

  5: {
    player2Container: {
      position: "absolute",
      top: "180px",
      left: "1%",
    },
    player3Container: {
      position: "absolute",
      top: "50%",
      left: "25%",
      transform: "translate(-50%, 0)",
    },
    player4Container: {
      position: "absolute",
      top: "50%",
      left: "75%",
      transform: "translate(-50%, 0)",
    },
    player5Container: {
      position: "absolute",
      top: "180px",
      right: "1%",
    },
  },

  oponentField: {
    display: "flex",
  },

  oponentCard: {
    width: "80px",
    height: "120px",
    bgcolor: "gray",
    border: "1px solid #000",
    borderRadius: "8px",
  },
  showedOponentCard: {
    // position: "relative",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    width: "40px",
    height: "60px",
    bgcolor: "#FFFF",
    border: "1px solid #000",
    borderRadius: "8px",
    cardValue: {
      // position: "absolute",
      margin: 0,
      top: "5px",
      left: "5px",
      fontSize: "20px",
    },
  },

  card: {
    position: "relative",
    width: "95px",
    height: "150px",
    bgcolor: "#FFFF",
    border: "1px solid #0000",
    borderRadius: "8px",
    flexShrink: 0,
  },

  JcardCenter: {
    position: "absolute",
    margin: 0,
    top: "20%",
    right: "37%",
    fontSize: "50px",
  },
  JcardSuit1: {
    position: "absolute",
    margin: 0,
    top: "5px",
    left: "5px",
  },

  JcardSuit2: {
    position: "absolute",
    margin: 0,
    bottom: "5px",
    right: "5px",
  },

  cardValue1: {
    position: "absolute",
    margin: 0,
    top: "5px",
    left: "5px",
  },
  cardValue2: {
    position: "absolute",
    margin: 0,
    bottom: "5px",
    right: "5px",
  },

  board: {
    position: "absolute",
    top: "50px",
    left: "140px",
  },

  cardOnBoard: {
    position: "absolute",
    width: "95px",
    height: "150px",
    backgroundColor: "white",
    border: "1px solid #000",
    borderRadius: "8px",
    fontSize: "16px",
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.2)",
    "&:nth-of-type(1)": {
      top: "0px",
      left: "0px",
      zIndex: 1,
    },
    "&:nth-of-type(2)": {
      top: "20px",
      left: "20px",
      zIndex: 2,
    },
    "&:nth-of-type(3)": {
      top: "40px",
      left: "40px",
      zIndex: 3,
    },
    "&:nth-of-type(4)": {
      top: "60px",
      left: "60px",
      zIndex: 4,
    },
  },

  deck: {
    position: "absolute",
    right: "75px",
    top: "80px",
    width: "80px",
    height: "120px",
    bgcolor: "gray",
    border: "1px solid #000",
    borderRadius: "8px",
  },

  buttonGroup: {
    // bgcolor: "black",
    margin: "0 auto",
    bgcolor: "#f1fbffc8",
    // minWidth: "300px",
    border: "1.5px solid #184359ff ",
    borderRadius: "5px",
    height: "45px",

    zIndex: "2",
    button: {
      width: "80px",
      borderLeft: "1px solid black",
    },
  },

  exitButton: {
    position: "absolute",
    right: "10px",
    top: "10px",
  },

  backdrop: {
    color: "#fff",
    zIndex: "2",
    backgroundColor: "rgba(0, 0, 0, 0.5)", // чорний, але прозорий
  },

  modal: {
    // position: "relative",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-around",
    // gap: "80px",
    width: "400px",
    height: "300px",
    bgcolor: "#5f6061ff",
    borderRadius: "15px",
  },
  modalTittle: {
    fontSize: "25px",
    margin: "0 auto",
  },
  modalTittleSmall: {
    fontSize: "15px",
    margin: "0 auto",
  },
  modalButtonBox: {
    display: "flex",
    gap: "10px",
    margin: "0 auto",
  },
  modalButton: {
    color: "white",
    minWidth: "100px",
    border: "1px solid #40d9d1 ",
    borderRadius: "20px",
    marginBottom: "30px",
    "&:hover": {
      backgroundColor: "#2B7A78",
    },
  },

  endRoundBackdrop: {
    // color: "#fff",
    zIndex: "2",
  },

  endRoundModal: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    bgcolor: "#17252A",
    width: "600px",
    height: "450px",
    borderRadius: "15px",
    border: "1px solid #2B7A78",

    button: {
      position: "absolute",
      bottom: "10px",
      left: "50%",
      transform: "translateX(-50%)",
      minWidth: "200px",
      border: "1px solid #40d9d1 ",
      borderRadius: "20px",
    },

    tittle: {
      fontSize: "20px",
      margin: "0 auto",
      marginTop: "10px",
    },

    playerBox: {
      margin: "0 auto",
      marginTop: "10px",
    },
  },

  skipButton: {
    margin: "0 auto",
    bgcolor: "#17252A",
    minWidth: "200px",
    border: "1px solid #40d9d1 ",
    borderRadius: "10px",
    zIndex: "2",
  },
};
