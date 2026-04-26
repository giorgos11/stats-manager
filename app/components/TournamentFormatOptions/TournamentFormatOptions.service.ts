import { optionsIconsMap } from "@/app/components/TournamentFormatOptions/TournamentFormatOptions.component.clent";
import { IRootDictionary } from "@/types/dictionary";

type TTournamentFormat = "roundRobin" | "singleElim" | "doubleElim";

export type TOption = {
  id: TTournamentFormat;
  title: string;
  description: string;
  Icon: (typeof optionsIconsMap)[keyof typeof optionsIconsMap];
};

const availableFormats: TTournamentFormat[] = ["roundRobin"];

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
