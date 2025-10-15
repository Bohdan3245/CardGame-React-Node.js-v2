import { CssBaseline, GlobalStyles } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import { theme } from "./themes/theme";
import RoutesComponent from "./router/router";
function App() {
  return (
    <>
      <GlobalStyles
        styles={{
          "::-webkit-scrollbar": {
            display: "none", // Chrome, Edge, Safari
          },
          body: {
            scrollbarWidth: "none", // Firefox
          },
        }}
      />
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <RoutesComponent />
      </ThemeProvider>
    </>
  );
}

export default App;
