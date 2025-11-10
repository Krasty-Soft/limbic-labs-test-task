import type { SxProps, Theme } from "@mui/material";

export const PromptInputStyles: Record<string, SxProps<Theme>> = {
  form: {
    width: "100%",
    maxWidth: 1280,
    backgroundColor: "#f8fafc",
    borderRadius: 12,
    border: "1px solid #d7dbe8",
    px: { xs: 3, md: 4 },
    py: { xs: 3, md: 4 },
    boxShadow: "0 8px 24px rgba(15, 23, 42, 0.08)",
  },
  stack: {
    display: "flex",
    flexDirection: "column",
    gap: { xs: 3, md: 4 },
  },
  textField: {
    "& .MuiOutlinedInput-root": {
      borderRadius: 8,
      backgroundColor: "#ffffff",
      padding: { xs: "12px 16px", md: "16px 20px" },
      transition: "box-shadow 200ms ease, border-color 200ms ease",
      "& fieldset": {
        borderColor: "#d7dbe8",
      },
      "&:hover fieldset": {
        borderColor: "#0a84ff",
      },
      "&.Mui-focused fieldset": {
        borderColor: "#0a84ff",
        boxShadow: "0 0 0 4px rgba(10, 132, 255, 0.18)",
      },
    },
    "& .MuiInputBase-input": {
      fontFamily: "'Inter', 'Roboto', 'Ubuntu', sans-serif",
      fontSize: { xs: "0.975rem", md: "1.05rem" },
      lineHeight: 1.6,
    },
    "& .MuiFormHelperText-root": {
      marginLeft: 0,
      color: "#b91c1c",
    },
  },
  helperRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: 1,
  },
  chip: {
    borderRadius: 8,
    bgcolor: "#e2e8f0",
    color: "#334155",
    fontFamily: "'Inter', 'Roboto', 'Ubuntu', sans-serif",
    fontWeight: 500,
    letterSpacing: "-0.01em",
  },
  metaRow: {
    display: "flex",
    alignItems: { xs: "flex-start", sm: "center" },
    justifyContent: "space-between",
    flexDirection: { xs: "column", sm: "row" },
    gap: { xs: 2, sm: 3 },
  },
  counter: {
    fontFamily: "'Inter', 'Roboto', 'Ubuntu', sans-serif",
    fontSize: "0.875rem",
    color: "#475569",
  },
  hint: {
    fontFamily: "'Inter', 'Roboto', 'Ubuntu', sans-serif",
    fontSize: "0.9rem",
    color: "#475569",
  },
  actions: {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 1.5,
  },
  button: {
    borderRadius: 999,
    px: 3,
    py: 1.25,
    fontWeight: 600,
    textTransform: "none",
    bgcolor: "#0a84ff",
    boxShadow: "0 10px 24px rgba(14, 116, 224, 0.24)",
    "&:hover": {
      bgcolor: "#0f6fee",
      boxShadow: "0 12px 26px rgba(14, 116, 224, 0.26)",
    },
    "&:active": {
      bgcolor: "#0a5ed2",
      boxShadow: "0 8px 20px rgba(14, 116, 224, 0.18)",
    },
    "&.Mui-disabled": {
      bgcolor: "#cbd5f5",
      color: "#64748b",
      boxShadow: "none",
    },
  },
};
