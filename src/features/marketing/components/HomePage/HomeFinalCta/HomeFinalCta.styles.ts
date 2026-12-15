import { section } from "@/features/marketing/components/HomePage/home.shared.styles";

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
  fontSize: "12px",
  color: "text.secondary",
  fontWeight: 500,
};
