import {
  avatar,
  cardBase,
  cardEmphasized,
  content,
  nameText,
  subtitleText,
} from "@/features/participants/components/ParticipantCard/ParticipantCard.styles";
import { Avatar, Box, Paper, Typography } from "@mui/material";
import type { ReactNode } from "react";

interface IParticipantCard {
  name: string;
  index: number;
  subtitle: string;
  children?: ReactNode;
}

export const ParticipantCard = ({
  name,
  index,
  subtitle,
  children,
}: IParticipantCard) => {
  const emphasized = index % 2 === 0;

  return (
    <Paper
      elevation={0}
      sx={{
        ...cardBase,
        bgcolor: emphasized ? "background.paper" : "action.hover",
        ...(emphasized && cardEmphasized),
      }}
    >
      <Avatar sx={avatar}>{name.trim().charAt(0).toUpperCase()}</Avatar>
      <Box sx={content}>
        <Typography variant="subtitle1" noWrap sx={nameText}>
          {name}
        </Typography>
        <Typography variant="caption" sx={subtitleText}>
          {subtitle}
        </Typography>
      </Box>
      {children}
    </Paper>
  );
};
