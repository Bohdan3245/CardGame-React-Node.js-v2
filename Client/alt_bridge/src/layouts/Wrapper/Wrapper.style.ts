import { type SxProps, type Theme } from "@mui/system";

export const styles: { [key: string]: SxProps<Theme> } = {
  root: {
    minHeight: "100vh",
    backgroundColor: "#DEF2F1 ",
    // backgroundColor: "#2B7A78 ",
    display: "flex",
    flexDirection: "column",
    "&::-webkit-scrollbar": {
      display: "none", // Chrome, Safari, Edge
    },
    msOverflowStyle: "none", // IE, Edge
    scrollbarWidth: "none", // Firefox
  },
  main: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    color: "text.primary",
  },
  container: {
    width: "100%",
    paddingLeft: "0 !important",
    paddingRight: "0 !important",
    marginLeft: "0 !important",
    marginRight: "0 !important",
  },
};
