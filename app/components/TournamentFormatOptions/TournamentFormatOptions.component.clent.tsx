"use client";

import AccountTreeIcon from "@mui/icons-material/AccountTree";
import CheckIcon from "@mui/icons-material/Check";
import FormatListNumberedIcon from "@mui/icons-material/FormatListNumbered";
import LayersIcon from "@mui/icons-material/Layers";
import LoopIcon from "@mui/icons-material/Loop";
import { Box, Typography, alpha } from "@mui/material";
import { grey } from "@mui/material/colors";
import { useState } from "react";

const formatDescriptions = {
  roundRobin: "Every team plays each other",
  singleElim: "One loss and you're out",
  doubleElim: "Two-bracket survival",
};

type TournamentFormat = "roundRobin" | "singleElim" | "doubleElim";

const options: {
  id: TournamentFormat;
  title: string;
  description: string;
  Icon: typeof LoopIcon;
}[] = [
  {
    id: "roundRobin",
    title: "Round Robin",
    description: "Every team plays each other",
    Icon: LoopIcon,
  },
  {
    id: "singleElim",
    title: "Single Elim.",
    description: "One loss and you're out",
    Icon: FormatListNumberedIcon,
  },
  {
    id: "doubleElim",
    title: "Double Elim.",
    description: "Two-bracket survival",
    Icon: LayersIcon,
  },
];

export const TournamentFormatOptions = () => {
  const [selected, setSelected] = useState<TournamentFormat>("roundRobin");

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "360px",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <AccountTreeIcon sx={{ color: "primary.main", fontSize: 26 }} />
        <Typography
          component="h2"
          variant="body1"
          sx={{
            fontWeight: 700,
          }}
        >
          Tournament Format
        </Typography>
      </Box>
      {options.map((option) => {
        const isSelected = selected === option.id;
        const Icon = option.Icon;

        return (
          <Box
            key={option.id}
            onClick={() => setSelected(option.id)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setSelected(option.id);
              }
            }}
            role="button"
            tabIndex={0}
            sx={{
              position: "relative",
              p: 2,
              pr: 5,
              borderRadius: 2,
              cursor: "pointer",
              userSelect: "none",
              backgroundColor: grey[800],
              border: "2px solid",
              borderColor: isSelected ? "primary.main" : "transparent",
              transition: "border-color 160ms ease",
              outline: "none",
              "&:focus-visible": {
                boxShadow: (t) =>
                  `0 0 0 2px ${alpha(t.palette.primary.main, 0.5)}`,
              },
              "&:hover": {
                backgroundColor: grey[700],
              },
            }}
          >
            {isSelected && (
              <Box
                sx={{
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
                }}
              >
                <CheckIcon sx={{ fontSize: 16, color: "common.white" }} />
              </Box>
            )}
            <Box sx={{ display: "flex", gap: 2, alignItems: "flex-start" }}>
              <Icon
                sx={{
                  fontSize: 30,
                  mt: 0.25,
                  color: isSelected ? "primary.main" : "text.secondary",
                }}
              />
              <Box>
                <Typography
                  variant="body1"
                  sx={{
                    fontWeight: 700,
                  }}
                >
                  {option.title}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: "text.secondary",
                    mt: 0.5,
                    lineHeight: 1.4,
                  }}
                >
                  {option.description}
                </Typography>
              </Box>
            </Box>
          </Box>
        );
      })}
    </Box>
  );
};
