"use client";

import { getOptions } from "@/app/components/TournamentFormatOptions/TournamentFormatOptions.service";
import { IRootDictionary } from "@/types/dictionary";
import CheckIcon from "@mui/icons-material/Check";
import ChecklistIcon from "@mui/icons-material/Checklist";
import FormatListNumberedIcon from "@mui/icons-material/FormatListNumbered";
import LayersIcon from "@mui/icons-material/Layers";
import LoopIcon from "@mui/icons-material/Loop";
import { Box, Typography } from "@mui/material";
import { grey } from "@mui/material/colors";

type TTournamentFormat =
  | "roundRobin"
  | "twoRounds"
  | "singleElim"
  | "doubleElim";

export const optionsIconsMap = {
  roundRobin: ChecklistIcon,
  twoRounds: LoopIcon,
  singleElim: FormatListNumberedIcon,
  doubleElim: LayersIcon,
};

interface ITournamentFormatOptionsProps {
  selected: TTournamentFormat;
  onSelect: (format: TTournamentFormat) => void;
  dict: IRootDictionary;
}

export const TournamentFormatOptions = ({
  selected,
  onSelect,
  dict,
}: ITournamentFormatOptionsProps) => {
  const options = getOptions(dict);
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
      {options.map((option) => {
        const isSelected = selected === option.id;
        const Icon = option.Icon;

        return (
          <Box
            key={option.id}
            onClick={() => onSelect(option.id)}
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
