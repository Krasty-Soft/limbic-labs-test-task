import React from "react";
import { CssBaseline, ThemeProvider } from "@mui/material";
import MainPage from "./layouts/MainPage/MainPage";
import { appTheme } from "./theme";

const App: React.FC = () => {
  return (
    <ThemeProvider theme={appTheme}>
      <CssBaseline />
      <MainPage />
    </ThemeProvider>
  );
};

export default App;
