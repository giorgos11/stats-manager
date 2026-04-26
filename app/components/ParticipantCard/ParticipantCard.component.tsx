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
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        py: 1.5,
        px: 2,
        borderRadius: 2,
        bgcolor: emphasized ? "background.paper" : "action.hover",
        border: 1,
        borderColor: "divider",
        ...(emphasized && {
          borderLeftWidth: 4,
          borderLeftColor: "primary.main",
          pl: 1.75,
        }),
      }}
    >
      <Avatar
        sx={{
          width: 44,
          height: 44,
          bgcolor: "primary.dark",
          typography: "subtitle2",
          fontWeight: 600,
        }}
      >
        {name.trim().charAt(0).toUpperCase()}
      </Avatar>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography variant="subtitle1" noWrap sx={{
          fontWeight: 600
        }}>
          {name}
        </Typography>
        <Typography variant="caption" sx={{
          color: "text.secondary"
        }}>
          {subtitle}
        </Typography>
      </Box>
      {children}
    </Paper>
  );
};
