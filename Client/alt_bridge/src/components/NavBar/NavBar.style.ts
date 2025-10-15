import { type SxProps, type Theme } from "@mui/system";
export const styles: { [key: string]: SxProps<Theme> } = {
  appBar: {
    // display: "flex",
    // justifyContent: "center",
    position: "static",
    // backgroundColor: "#17252A",
    backgroundColor: "black",
    // flexGrow: 1,
    boxShadow: "none",
    borderBottom: "1px solid #2B7A78",
  },
  container: {
    backgroundColor: "#17252A",
    // maxWidth: 1500,
    // margin: "0px 0px",
    width: "1500px",
    px: { xs: 2, sm: 3, md: 4 },
  },
  toolbar: {
    maxWidth: 1500,
    margin: "0 auto",
    width: "100%",
    justifyContent: "flex-start",
    paddingLeft: "32px",
    paddingRight: "200px",
  },
  logo: {
    fontWeight: 800,
    color: "#40d9d1ff",
    fontSize: "25px",
    cursor: "pointer",
    marginLeft: "20px",
  },

  navLinkBox: {
    display: "flex",
    alignItems: "center",
    gap: { xs: 2, sm: 4, md: 6 },
    flexGrow: 1,
    justifyContent: "center",
  },
  navLink: {
    color: "#FFF",
    cursor: "pointer",
    position: "relative",
    fontWeight: 800,
    "&:hover": {
      color: "#40d9d1ff",
    },
  },
  signInButton: {
    backgroundColor: "#40d9d1ff",
    color: "#17252A",
    fontWeight: "bold",
    borderRadius: "17px",
    textTransform: "none",
    padding: "4px 32px",
    fontSize: "18px",
    minWidth: "50px",
    "&:hover": {
      color: "#FFFF",
      backgroundColor: "#17252A",
      border: "solid 3px",
      borderColor: "#40d9d1ff !important  ",
      padding: "4px 29.7px",
      boxShadow: "0 2px 8px rgba(58, 175, 169, 0.3)",
    },
  },
  userToolbar: {
    marginRight: "20px",
  },
};
