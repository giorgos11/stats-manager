export const toolbar = {
  display: "flex",
  justifyContent: "space-between",
  borderBottom: "1px solid",
  borderColor: "divider",
  bgcolor: "grey.900",
  minHeight: { xs: 64, sm: 72 },
  px: { xs: 2, sm: 3, md: 4 },
  gap: 1,
};

export const brandLink = {
  display: "flex",
  alignItems: "center",
  gap: 1.25,
};

export const brandText = {
  fontWeight: 800,
  fontSize: { xs: "0.95rem", sm: "1.1rem" },
  letterSpacing: "-0.02em",
  color: "text.primary",
  display: { xs: "none", sm: "block" },
};

export const navLinks = {
  display: { xs: "none", md: "flex" },
  alignItems: "center",
  gap: 3,
};

export const navLink = {
  fontSize: "0.875rem",
  fontWeight: 500,
  color: "text.secondary",
  transition: "color 0.15s",
  "&:hover": {
    color: "primary.main",
  },
};

export const actionsBox = {
  display: "flex",
  gap: { xs: 1, sm: 1.5 },
  alignItems: "center",
};

export const createButton = {
  textTransform: "none",
  fontWeight: 600,
  borderRadius: 2,
  px: { xs: 1.5, sm: 2 },
  whiteSpace: "nowrap",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",

  "& .MuiButton-startIcon": {
    margin: { xs: "6px 0", md: "6px 4px 8px 0" },
  },
};
