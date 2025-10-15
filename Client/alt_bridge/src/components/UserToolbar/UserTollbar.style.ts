import { type SxProps, type Theme } from "@mui/system";
export const styles: { [key: string]: SxProps<Theme> } = {
  container: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: "8px",
  },
  avatarContainer: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-start",
    gap: "5px",
    color: "#FFFF",
    // backgroundColor: "#2B7A78",
    backgroundColor: "#212121",
    border: "2px solid #40d9d1",
    borderRadius: "15px",
    padding: "2px 6px",
    maxWidth: "200px",
    minWidth: "100px",
    minHeight: "45px",
  },
  username: {
    // position: "absolute",
    // left: "20px",
    marginRight: "45px",
  },
  avatar: {
    position: "absolute",
    right: "6px",
  },
};
