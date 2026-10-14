export const section = {
  py: { xs: 8, md: 10 },
  px: { xs: 2, sm: 3, md: 4 },
  borderBottom: 1,
  borderColor: "divider",
};

export const sectionInner = {
  maxWidth: 1280,
  mx: "auto",
  width: "100%",
};

export const ctaRow = {
  display: "flex",
  flexDirection: { xs: "column", sm: "row" },
  alignItems: "center",
  justifyContent: "center",
  gap: 2,
  width: "100%",
  pt: 1,
};

export const primaryCta = {
  width: { xs: "100%", sm: "auto" },
  px: 3.5,
  py: 1.5,
  borderRadius: 2,
  fontWeight: 500,
  textTransform: "none",
  fontSize: "1rem",
};

export const secondaryCta = {
  width: { xs: "100%", sm: "auto" },
  px: 3,
  py: 1.5,
  borderRadius: 2,
  fontWeight: 500,
  textTransform: "none",
  fontSize: "1rem",
  bgcolor: "background.paper",
  borderColor: "divider",
  color: "text.primary",
  "&:hover": {
    bgcolor: "action.hover",
    borderColor: "divider",
  },
};

export const pulseDot = {
  width: 8,
  height: 8,
  borderRadius: "50%",
  bgcolor: "success.main",
  "@keyframes pulse": {
    "0%, 100%": { opacity: 1 },
    "50%": { opacity: 0.4 },
  },
  animation: "pulse 2s ease-in-out infinite",
};

export const panelHeader = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 1,
  flexWrap: "wrap",
  pb: 1.5,
  mb: 1,
  borderBottom: 1,
  borderColor: "divider",
};
