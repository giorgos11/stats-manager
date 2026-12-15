export const customMetricsGrid = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr", lg: "1fr 1fr" },
  gap: { xs: 6, lg: 8 },
  alignItems: "center",
};

export const featureList = {
  display: "flex",
  flexDirection: "column",
  gap: 2.5,
  pt: 1,
};

export const featureRow = {
  display: "flex",
  alignItems: "flex-start",
  gap: 1.75,
};

export const featureIcon = {
  width: 32,
  height: 32,
  borderRadius: 1.5,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
  mt: 0.25,
};

export const studioCard = {
  bgcolor: "background.paper",
  p: { xs: 3, sm: 4 },
  borderRadius: 4,
  border: 1,
  borderColor: "divider",
  boxShadow: 6,
  display: "flex",
  flexDirection: "column",
  gap: 3,
};
