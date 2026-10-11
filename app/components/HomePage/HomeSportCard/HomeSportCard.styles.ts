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
