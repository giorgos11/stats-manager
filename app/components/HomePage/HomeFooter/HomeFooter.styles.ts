export const footer = {
  bgcolor: "background.default",
  borderTop: 1,
  borderColor: "divider",
  py: 6,
  px: { xs: 2, sm: 3, md: 4 },
  fontSize: "0.75rem",
  color: "text.secondary",
};

export const footerGrid = {
  maxWidth: 1280,
  mx: "auto",
  display: "grid",
  gridTemplateColumns: {
    xs: "1fr 1fr",
    md: "2fr 1fr 1fr 1fr",
  },
  gap: 4,
  mb: 6,
};

export const footerBrand = {
  gridColumn: { xs: "1 / -1", md: "auto" },
};

export const footerLink = {
  color: "text.secondary",
  "&:hover": { color: "primary.main" },
  display: "block",
  py: 0.5,
};

export const footerBottom = {
  maxWidth: 1280,
  mx: "auto",
  pt: 3,
  borderTop: 1,
  borderColor: "divider",
  display: "flex",
  flexDirection: { xs: "column", sm: "row" },
  alignItems: { xs: "flex-start", sm: "center" },
  justifyContent: "space-between",
  gap: 2,
  color: "text.disabled",
};

export const footerHeading = {
  fontWeight: 700,
  mb: 1.5,
  fontSize: "0.7rem",
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: "text.primary",
};
