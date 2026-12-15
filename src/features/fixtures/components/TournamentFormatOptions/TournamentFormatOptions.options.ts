import { IRootDictionary } from "@/types/dictionary";
import ChecklistIcon from "@mui/icons-material/Checklist";
import FormatListNumberedIcon from "@mui/icons-material/FormatListNumbered";
import LayersIcon from "@mui/icons-material/Layers";
import LoopIcon from "@mui/icons-material/Loop";
import type { SvgIconComponent } from "@mui/icons-material";

export type TTournamentFormat =
  | "roundRobin"
  | "twoRounds"
  | "singleElim"
  | "doubleElim";

export const optionsIconsMap: Record<TTournamentFormat, SvgIconComponent> = {
  roundRobin: ChecklistIcon,
  twoRounds: LoopIcon,
  singleElim: FormatListNumberedIcon,
  doubleElim: LayersIcon,
};

export type TOption = {
  id: TTournamentFormat;
  title: string;
  description: string;
  Icon: SvgIconComponent;
};

const availableFormats: TTournamentFormat[] = ["roundRobin", "twoRounds"];

export const getOptions = (dict: IRootDictionary): TOption[] => {
  const { tournamentFormats } = dict.fixtures;
  return availableFormats.map((id) => {
    const labels = tournamentFormats[id];
    return {
      id,
      title: labels.title,
      description: labels.description,
      Icon: optionsIconsMap[id],
    };
  });
};
