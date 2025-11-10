import { createTheme } from "@mui/material/styles";

export const appTheme = createTheme({
  palette: {
    primary: {
      main: "#0a84ff",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#0f172a",
      contrastText: "#f8fafc",
    },
    background: {
      default: "#f5f5f7",
      paper: "#ffffff",
    },
    text: {
      primary: "#0f172a",
      secondary: "#475569",
    },
  },
  typography: {
    fontFamily:
      "'Inter', 'Roboto', 'Ubuntu', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    h1: {
      fontWeight: 600,
      fontSize: "2.75rem",
      letterSpacing: "-0.02em",
    },
    h2: {
      fontWeight: 600,
      fontSize: "2.25rem",
      letterSpacing: "-0.018em",
    },
    h3: {
      fontWeight: 600,
      fontSize: "1.875rem",
      letterSpacing: "-0.015em",
    },
    subtitle1: {
      fontWeight: 500,
      letterSpacing: "-0.01em",
    },
    body1: {
      fontWeight: 400,
    },
    body2: {
      fontWeight: 400,
    },
    button: {
      fontWeight: 600,
      textTransform: "none",
      letterSpacing: "0.01em",
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 999,
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          fontFamily: "'Inter', 'Roboto', 'Ubuntu', sans-serif",
        },
      },
    },
  },
});
