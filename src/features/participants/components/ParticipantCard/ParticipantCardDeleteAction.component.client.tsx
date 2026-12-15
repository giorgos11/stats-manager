"use client";

import { deleteButton } from "@/features/participants/components/ParticipantCard/ParticipantCardDeleteAction.styles";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlineOutlined";
import { IconButton } from "@mui/material";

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
    sx={deleteButton}
  >
    <DeleteOutlineIcon fontSize="small" />
  </IconButton>
);
