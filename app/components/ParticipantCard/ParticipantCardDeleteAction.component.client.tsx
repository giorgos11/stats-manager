"use client";

import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlineOutlined";
import { IconButton } from "@mui/material";
import { red } from "@mui/material/colors";

interface IParticipantCardDeleteAction {
  ariaLabel: string;
  onClick: () => void;
}

export const ParticipantCardDeleteAction = ({
  ariaLabel,
  onClick,
}: IParticipantCardDeleteAction) => (
  <IconButton
    type="button"
    size="small"
    onClick={onClick}
    aria-label={ariaLabel}
    sx={{ color: red[400] }}
  >
    <DeleteOutlineIcon fontSize="small" />
  </IconButton>
);
