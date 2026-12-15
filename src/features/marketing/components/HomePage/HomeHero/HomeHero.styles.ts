import { section } from "@/features/marketing/components/HomePage/home.shared.styles";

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
  fontSize: "12px",
  fontWeight: 500,
  color: "text.secondary",
};

export const heroTitle = {
  fontSize: { xs: "32px", sm: "44px", lg: "56px" },
  fontWeight: 700,
  letterSpacing: "-0.03em",
  lineHeight: 1.1,
};

export const heroAccent = {
  color: "primary.main",
};

export const heroSubtitle = {
  color: "text.secondary",
  fontSize: { xs: "16px", sm: "18px" },
  lineHeight: 1.7,
  maxWidth: 560,
};

export const trustText = {
  fontSize: "12px",
  color: "text.disabled",
  fontWeight: 500,
};
