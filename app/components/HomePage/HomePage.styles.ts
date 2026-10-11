export const page = {
  width: "100%",
  overflowX: "hidden",
};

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

export const sectionHeader = {
  textAlign: "center",
  maxWidth: 640,
  mx: "auto",
  mb: { xs: 6, md: 8 },
  display: "flex",
  flexDirection: "column",
  gap: 1.5,
};

export const eyebrow = {
  fontSize: "0.75rem",
  fontWeight: 700,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  color: "primary.main",
};

export const sectionTitle = {
  fontSize: { xs: "1.75rem", sm: "2.25rem" },
  fontWeight: 800,
  letterSpacing: "-0.02em",
  lineHeight: 1.2,
};

export const sectionSubtitle = {
  color: "text.secondary",
  fontSize: { xs: "0.95rem", sm: "1rem" },
  lineHeight: 1.6,
};

export const heroSection = {
  ...section,
  position: "relative",
  pt: { xs: 6, md: 10 },
  pb: { xs: 8, md: 12 },
  backgroundImage: `
    linear-gradient(to right, rgba(144, 202, 249, 0.04) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(144, 202, 249, 0.04) 1px, transparent 1px)
  `,
  backgroundSize: "32px 32px",
};

export const heroContent = {
  textAlign: "center",
  maxWidth: 720,
  mx: "auto",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 3,
};

export const badge = {
  display: "inline-flex",
  alignItems: "center",
  gap: 1,
  px: 1.75,
  py: 0.75,
  borderRadius: 999,
  bgcolor: "background.paper",
  border: 1,
  borderColor: "divider",
  fontSize: "0.75rem",
  fontWeight: 600,
  color: "text.secondary",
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

export const heroTitle = {
  fontSize: { xs: "2rem", sm: "2.75rem", lg: "3.5rem" },
  fontWeight: 800,
  letterSpacing: "-0.03em",
  lineHeight: 1.1,
};

export const heroAccent = {
  color: "primary.main",
};

export const heroSubtitle = {
  color: "text.secondary",
  fontSize: { xs: "1rem", sm: "1.15rem" },
  lineHeight: 1.7,
  maxWidth: 560,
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
  fontWeight: 600,
  textTransform: "none",
  fontSize: "1rem",
};

export const secondaryCta = {
  width: { xs: "100%", sm: "auto" },
  px: 3,
  py: 1.5,
  borderRadius: 2,
  fontWeight: 600,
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

export const trustText = {
  fontSize: "0.75rem",
  color: "text.disabled",
  fontWeight: 500,
};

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
  fontWeight: 800,
};

export const previewSplit = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr", lg: "7fr 5fr" },
  gap: 3,
  minWidth: 0,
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

export const fixtureCard = {
  p: 1.5,
  borderRadius: 2,
  border: 1,
  borderColor: "divider",
  minWidth: 0,
};

export const fixtureMetaRow = {
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "space-between",
  gap: 1,
  flexWrap: "wrap",
  mb: 1,
  pb: 1,
  borderBottom: 1,
  borderColor: "divider",
};

export const fixtureTeamsRow = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 1,
  minWidth: 0,
};

export const fixtureTeamName = {
  fontWeight: 600,
  minWidth: 0,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
};

export const fixtureScore = {
  px: 1,
  py: 0.25,
  borderRadius: 1,
  border: 1,
  borderColor: "divider",
  fontFamily: "monospace",
  fontSize: "0.85rem",
  flexShrink: 0,
};

export const sportsGrid = {
  display: "grid",
  gridTemplateColumns: {
    xs: "1fr",
    sm: "repeat(2, 1fr)",
    lg: "repeat(5, 1fr)",
  },
  gap: 3,
};

export const sportCard = {
  p: 3,
  borderRadius: 3,
  bgcolor: "background.paper",
  border: 1,
  borderColor: "divider",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  minHeight: 260,
  height: "100%",
  transition: "border-color 0.2s, box-shadow 0.2s",
  "&:hover": {
    borderColor: "primary.main",
    boxShadow: 4,
  },
};

export const sportCardCustom = {
  ...sportCard,
  bgcolor: "grey.900",
  borderColor: "primary.main",
  borderWidth: 2,
  position: "relative",
  overflow: "hidden",
};

export const sportIconBox = {
  width: 48,
  height: 48,
  borderRadius: 2,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  mb: 2.5,
  bgcolor: "action.hover",
  color: "primary.main",
};

export const sportTags = {
  display: "flex",
  flexWrap: "wrap",
  gap: 0.75,
  mt: 2,
};

export const sportTag = {
  fontSize: "0.65rem",
  px: 1,
  py: 0.25,
  borderRadius: 1,
  bgcolor: "action.selected",
  color: "text.secondary",
  fontFamily: "monospace",
};

export const sportCta = {
  mt: 3,
  fontSize: "0.75rem",
  fontWeight: 600,
  color: "primary.main",
  display: "inline-flex",
  alignItems: "center",
  gap: 0.5,
};

export const stepsGrid = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
  gap: 3,
  alignItems: "stretch",
};

export const stepCard = {
  bgcolor: "background.paper",
  p: { xs: 3, md: 4 },
  borderRadius: 3,
  border: 1,
  borderColor: "divider",
  display: "flex",
  flexDirection: "column",
  height: "100%",
};

export const stepNumber = {
  width: 48,
  height: 48,
  borderRadius: 2,
  bgcolor: "action.hover",
  color: "primary.main",
  fontWeight: 800,
  fontSize: "1.25rem",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  mb: 3,
  flexShrink: 0,
};

export const stepBody = {
  flex: 1,
};

export const stepFooter = {
  display: "flex",
  alignItems: "center",
  gap: 1,
  mt: "auto",
  pt: 2.5,
  borderTop: 1,
  borderColor: "divider",
};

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

export const audienceGrid = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
  gap: 3,
};

export const audienceCard = {
  bgcolor: "background.paper",
  p: 3,
  borderRadius: 3,
  border: 1,
  borderColor: "divider",
  display: "flex",
  flexDirection: "column",
  height: "100%",
  minHeight: 220,
};

export const finalCtaSection = {
  ...section,
  borderBottom: 0,
  bgcolor: "grey.900",
  textAlign: "center",
  py: { xs: 10, md: 14 },
};

export const finalCtaInner = {
  maxWidth: 720,
  mx: "auto",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 3,
};

export const perkRow = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "center",
  gap: 3,
  pt: 2,
  fontSize: "0.75rem",
  color: "text.secondary",
  fontWeight: 500,
};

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
