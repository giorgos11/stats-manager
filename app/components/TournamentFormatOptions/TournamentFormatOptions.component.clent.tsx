"use client";

import {
  checkIcon,
  container,
  optionBox,
  optionContent,
  optionDescription,
  optionIcon,
  optionTitle,
  selectedBadge,
} from "@/app/components/TournamentFormatOptions/TournamentFormatOptions.styles";
import { getOptions } from "@/app/components/TournamentFormatOptions/TournamentFormatOptions.service";
import { IRootDictionary } from "@/types/dictionary";
import CheckIcon from "@mui/icons-material/Check";
import ChecklistIcon from "@mui/icons-material/Checklist";
import FormatListNumberedIcon from "@mui/icons-material/FormatListNumbered";
import LayersIcon from "@mui/icons-material/Layers";
import LoopIcon from "@mui/icons-material/Loop";
import { Box, Typography } from "@mui/material";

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
    <Box sx={container}>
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
              ...optionBox,
              borderColor: isSelected ? "primary.main" : "transparent",
            }}
          >
            {isSelected && (
              <Box sx={selectedBadge}>
                <CheckIcon sx={checkIcon} />
              </Box>
            )}
            <Box sx={optionContent}>
              <Icon
                sx={{
                  ...optionIcon,
                  color: isSelected ? "primary.main" : "text.secondary",
                }}
              />
              <Box>
                <Typography variant="body1" sx={optionTitle}>
                  {option.title}
                </Typography>
                <Typography variant="body2" sx={optionDescription}>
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
