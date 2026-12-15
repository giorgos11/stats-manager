import { grey } from "@mui/material/colors";

export const container = {
  width: "100%",
  maxWidth: "360px",
  display: "flex",
  flexDirection: "column",
  gap: "12px",
};

export const optionBox = {
  position: "relative",
  p: 2,
  pr: 5,
  borderRadius: 2,
  cursor: "pointer",
  userSelect: "none",
  backgroundColor: grey[800],
  border: "2px solid",
  transition: "border-color 160ms ease",
  outline: "none",
  "&:hover": {
    backgroundColor: grey[700],
  },
};

export const selectedBadge = {
  position: "absolute",
  top: 10,
  right: 10,
  width: 24,
  height: 24,
  borderRadius: "50%",
  bgcolor: "primary.main",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

export const checkIcon = {
  fontSize: 16,
  color: "common.white",
};

export const optionContent = {
  display: "flex",
  gap: 2,
  alignItems: "flex-start",
};

export const optionIcon = {
  fontSize: 30,
  mt: 0.25,
};

export const optionTitle = {
  fontWeight: 700,
};

export const optionDescription = {
  color: "text.secondary",
  mt: 0.5,
  lineHeight: 1.4,
};
