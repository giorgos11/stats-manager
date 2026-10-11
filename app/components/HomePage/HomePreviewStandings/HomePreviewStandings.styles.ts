export const standingsPanel = {
  bgcolor: "background.paper",
  borderRadius: { xs: 0, lg: 2 },
  border: 1,
  borderColor: "divider",
  minWidth: 0,
  overflow: "hidden",
  // Bleed to preview edges until the wide split so the table can use
  // full width, matching the profile table density.
  mx: { xs: -2, sm: -3, lg: 0 },
};

export const standingsPanelHeader = {
  px: 2,
  pt: 2,
  pb: 1.5,
  mb: 0,
  borderBottom: 0,
};

export const standingsTableWrap = {
  maxWidth: "100%",
  width: "100%",
  // Flush with the card edges like the profile league table.
  "& > div": {
    mt: 0,
    borderRadius: 0,
    borderLeft: "none",
    borderRight: "none",
    borderBottom: "none",
  },
};
