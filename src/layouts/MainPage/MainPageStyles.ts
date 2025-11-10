import type { SxProps, Theme } from "@mui/material";

export const MainPageStyles: Record<string, SxProps<Theme>> = {
  root: {
    width: "100%",
    minHeight: "100vh",
    bgcolor: "#f5f5f7",
    display: "flex",
    justifyContent: "center",
    px: { xs: 3, md: 4 },
    py: { xs: 6, md: 8 },
  },
  content: {
    width: "100%",
    maxWidth: 1280,
    display: "flex",
    flexDirection: "column",
    gap: { xs: 3, sm: 4 },
  },
  header: {
    display: "flex",
    flexDirection: "column",
    gap: { xs: 1.5, sm: 2 },
  },
  title: {
    fontFamily: "'Inter', 'Roboto', 'Ubuntu', sans-serif",
    fontWeight: 600,
    fontSize: { xs: "2.25rem", md: "2.75rem" },
    lineHeight: 1.15,
    letterSpacing: "-0.02em",
    textAlign: { xs: "left", md: "center" },
    backgroundImage:
      "linear-gradient(120deg, #007aff 0%, #5ac8fa 50%, #0a84ff 100%)",
    color: "transparent",
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    m: 0,
  },
  subtitle: {
    fontFamily: "'Inter', 'Roboto', 'Ubuntu', sans-serif",
    fontSize: { xs: "1rem", md: "1.125rem" },
    lineHeight: 1.55,
    color: "#475569",
    maxWidth: 720,
    textAlign: { xs: "left", md: "center" },
    mx: { xs: 0, md: "auto" },
  },
};
