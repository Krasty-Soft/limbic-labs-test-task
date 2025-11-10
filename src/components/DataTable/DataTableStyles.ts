import type { SxProps, Theme } from "@mui/material";

export const DataTableStyles: Record<string, SxProps<Theme>> = {
  container: {
    width: "100%",
    maxWidth: 1280,
    bgcolor: "#ffffff",
    borderRadius: 12,
    border: "1px solid #e2e8f0",
    boxShadow: "0 8px 24px rgba(15, 23, 42, 0.08)",
    overflow: "hidden",
  },
  toolbar: {
    display: "flex",
    flexDirection: { xs: "column", md: "row" },
    alignItems: { xs: "stretch", md: "center" },
    justifyContent: "space-between",
    gap: { xs: 2, md: 3 },
    px: { xs: 3, md: 4 },
    py: { xs: 2.5, md: 3 },
    borderBottom: "1px solid #e2e8f0",
    background:
      "linear-gradient(120deg, rgba(0,122,255,0.04), rgba(90,200,250,0.04))",
  },
  toolbarMeta: {
    display: "flex",
    flexDirection: "column",
    gap: 0.75,
  },
  resultCount: {
    fontFamily: "'Inter', 'Roboto', 'Ubuntu', sans-serif",
    fontSize: "1.05rem",
    fontWeight: 600,
    color: "#0f172a",
    letterSpacing: "-0.01em",
  },
  resultHint: {
    fontFamily: "'Inter', 'Roboto', 'Ubuntu', sans-serif",
    fontSize: "0.95rem",
    color: "#475569",
  },
  controls: {
    display: "flex",
    alignItems: "center",
    justifyContent: { xs: "stretch", md: "flex-end" },
    gap: 1.5,
    width: "100%",
  },
  searchField: {
    minWidth: "300px",
    maxWidth: "400px",
    flex: 1,
    "& .MuiOutlinedInput-root": {
      borderRadius: 999,
      backgroundColor: "#f8fafc",
      "& fieldset": {
        borderColor: "#cbd5f5",
      },
      "&:hover fieldset": {
        borderColor: "#0a84ff",
      },
      "&.Mui-focused fieldset": {
        borderColor: "#0a84ff",
        boxShadow: "0 0 0 4px rgba(10, 132, 255, 0.16)",
      },
    },
  },
  tableWrapper: {
    maxHeight: 520,
  },
  table: {
    minWidth: 720,
    "& .MuiTableCell-root": {
      fontFamily: "'Inter', 'Roboto', 'Ubuntu', sans-serif",
      color: "#1e293b",
      borderColor: "#e2e8f0",
    },
    "& thead .MuiTableRow-root": {
      position: "sticky",
      top: 0,
      zIndex: 2,
      backgroundColor: "rgba(15, 23, 42, 0.96)",
      backdropFilter: "blur(8px)",
    },
    "& thead .MuiTableCell-root": {
      color: "black",
      fontSize: "0.85rem",
      fontWeight: 600,
      letterSpacing: "0.08em",
      textTransform: "uppercase",
      borderBottom: "1px solid rgba(148, 163, 184, 0.35)",
    },
    "& tbody .MuiTableRow-root": {
      transition: "background-color 160ms ease",
      "&:hover": {
        backgroundColor: "rgba(226, 232, 240, 0.55)",
      },
    },
    "& tbody .MuiTableRow-root:nth-of-type(even)": {
      backgroundColor: "rgba(248, 250, 252, 0.75)",
    },
  },
  sortLabel: {
    color: "inherit",
    fontWeight: 600,
    "&.Mui-active": {
      color: "#38bdf8",
    },
  },
  nameCell: {
    display: "flex",
    alignItems: "center",
    gap: 1.5,
  },
  avatar: {
    width: 36,
    height: 36,
    bgcolor: "#2563eb",
    fontWeight: 600,
    fontSize: "0.95rem",
    letterSpacing: "-0.01em",
  },
  companyCell: {
    display: "flex",
    alignItems: "center",
    gap: 1,
  },
  companyBadge: {
    width: 28,
    height: 28,
    borderRadius: "30%",
    bgcolor: "#e2e8f0",
    color: "#1e293b",
    fontWeight: 600,
    fontSize: "0.75rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  emailCell: {
    display: "flex",
    alignItems: "center",
    gap: 1,
    color: "#0f172a",
  },
  emptyState: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
    py: 8,
    px: 3,
  },
  emptyTitle: {
    fontFamily: "'Inter', 'Roboto', 'Ubuntu', sans-serif",
    fontWeight: 600,
    fontSize: "1.5rem",
    color: "#0f172a",
    letterSpacing: "-0.01em",
  },
  emptyDescription: {
    maxWidth: 400,
    textAlign: "center",
    color: "#475569",
    fontSize: "0.95rem",
  },
  emptyButton: {
    borderRadius: 999,
    textTransform: "none",
    fontWeight: 600,
    px: 3,
    bgcolor: "#0a84ff",
    "&:hover": {
      bgcolor: "#0f6fee",
    },
  },
  skeletonCell: {
    py: 2.5,
  },
};
