export const previewShell = {
  mt: { xs: 6, md: 8 },
  maxWidth: 960,
  mx: "auto",
  borderRadius: 3,
  border: 1,
  borderColor: "divider",
  bgcolor: "background.paper",
  overflow: "hidden",
  boxShadow: 8,
};

export const previewChrome = {
  bgcolor: "grey.900",
  px: { xs: 2, sm: 2.5 },
  py: 1.75,
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 1.5,
  borderBottom: 1,
  borderColor: "grey.800",
};

export const previewDots = {
  display: "flex",
  gap: 0.75,
};

export const previewDot = (color: string) => ({
  width: 12,
  height: 12,
  borderRadius: "50%",
  bgcolor: color,
});

export const previewBody = {
  p: { xs: 2, sm: 3 },
  bgcolor: "grey.900",
  display: "flex",
  flexDirection: "column",
  gap: 3,
};

export const metricsGrid = {
  display: "grid",
  gridTemplateColumns: {
    xs: "repeat(2, 1fr)",
    sm: "repeat(4, 1fr)",
  },
  gap: 2,
};

export const metricCard = {
  bgcolor: "background.paper",
  p: 2,
  borderRadius: 2,
  border: 1,
  borderColor: "divider",
};

export const metricLabel = {
  fontSize: "0.7rem",
  fontWeight: 500,
  color: "text.secondary",
  textTransform: "uppercase",
  letterSpacing: "0.06em",
};

export const metricValue = {
  mt: 0.5,
  fontSize: "1.35rem",
  fontWeight: 700,
};

export const previewSplit = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr", lg: "7fr 5fr" },
  gap: 3,
  minWidth: 0,
};
