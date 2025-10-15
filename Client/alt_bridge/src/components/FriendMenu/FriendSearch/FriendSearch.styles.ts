import type { SxProps, Theme } from "@mui/material";

export const styles: { [key: string]: SxProps<Theme> } = {
  inputBox: {
    display: "flex",
    flexDirection: "column ",
    alignItems: "center",
    gap: "15px",
  },
  textField: {
    // marginTop: "80px",
    width: "300px",
    "& .MuiOutlinedInput-root": {
      "& fieldset": {
        borderColor: "#2B7A78", // дефолтний бордер
      },
      "&.Mui-focused fieldset": {
        borderColor: "#2B7A78", // коли input у фокусі
      },
      "&:hover fieldset": {
        borderColor: "#2B7A78", // свій ховер-колір
      },
    },

    "& .MuiInputLabel-root": {
      color: "#FFFF", // колір label
    },
    "& .Mui-focused": {
      color: "#FFFF", // колір label у фокусі
    },
  },
  userBox: {
    position: "relative",
    display: "flex",
    marginTop: "20px",
    alignItems: "center",
    gap: "20px",
    height: "50px",
    width: "300px",
    margin: "20px auto",
    border: "1px solid #475959ff",
    borderRadius: "8px",
    paddingLeft: "10px",
  },
  addButton: {
    position: "absolute",
    top: "8px",
    right: "5px",
  },
  response: {
    textAlign: "center",
    margin: "20px auto",
    color: "#3eaba7ff",
    fontSize: "18px",
  },
};
