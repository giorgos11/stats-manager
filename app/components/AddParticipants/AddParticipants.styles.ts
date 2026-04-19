import type { SxProps, Theme } from "@mui/material/styles";

export const addParticipantsRootSx: SxProps<Theme> = {
  width: "100%",
  maxWidth: 520,
  mx: "auto",
  p: 2,
};

export const addParticipantsFormControlSx: SxProps<Theme> = {
  display: "flex",
  flexDirection: "column",
  gap: 2,
  width: "100%",
};

export const addParticipantsInputPaperSx: SxProps<Theme> = {
  display: "flex",
  alignItems: "stretch",
  gap: 1,
  p: 1,
  borderRadius: 2,
  bgcolor: "action.hover",
  border: 1,
  borderColor: "divider",
};

export const addParticipantsInputBaseSx: SxProps<Theme> = {
  flex: 1,
  px: 1.5,
  py: 1,
  "& input": {
    typography: "body2",
  },
};

export const addParticipantsAddButtonSx: SxProps<Theme> = {
  minWidth: 52,
  px: 0,
  borderRadius: 1.5,
};

export const addParticipantsRosterHeaderStackSx: SxProps<Theme> = {
  mt: 1,
};

export const getAddParticipantsRosterListStackSx = (
  hasParticipants: boolean,
): SxProps<Theme> => ({
  minHeight: hasParticipants ? "auto" : 0,
});
