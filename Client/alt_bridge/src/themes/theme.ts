import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },

  components: {
    MuiButton: {
      variants: [
        {
          props: { variant: "contained", color: "primary" },
          style: {
            // backgroundColor: "#17252A",
            // color: "#000000",
            fontWeight: "bold",
            borderRadius: "17px",
            textTransform: "none",
            padding: "12px 32px",
            fontSize: "18px",
            minWidth: "160px",
            // "&:hover": {
            //   backgroundColor: "#e8c900",
            //   transform: "translateY(-1px)",
            //   boxShadow: "0 2px 8px rgba(250, 223, 17, 0.3)",
            // },
          },
        },
      ],
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: "#FFFF",
        },
      },
    },
  },
  palette: {
    mode: "light",
    text: {
      primary: "#F8F3F3",
      secondary: "#000000",
    },
    primary: {
      main: "#F8F3F3",
    },
  },
  typography: {
    fontFamily: "Roboto, sans-serif",
  },
});
