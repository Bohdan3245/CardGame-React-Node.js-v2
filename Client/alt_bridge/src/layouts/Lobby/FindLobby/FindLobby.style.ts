import type { SxProps, Theme } from "@mui/material";

export const styles: { [key: string]: SxProps<Theme> } = {
  container: {
    backgroundColor: "#17252A",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    borderBottomLeftRadius: "15px",
    borderBottomRightRadius: "15px",
    minHeight: "351px",
  },
  textField: {
    marginTop: "80px",
    minWidth: "300px",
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

  findButton: {
    color: "white",
    minWidth: "200px",
    border: "1px solid #40d9d1 ",
    borderRadius: "20px",
    marginBottom: "30px",
    marginTop: "162px",
    "&:hover": {
      backgroundColor: "#2B7A78",
    },
  },
};
