import { defaultStatsPerType } from "@/constants/stats";
import { TStat } from "@/types/stats";
import { TTableType } from "@/types/tableType";

export const buildInitialStatsForType = ({
  tableType,
  existingCustomStats,
}: {
  tableType: TTableType;
  existingCustomStats: TStat[];
}): TStat[] => {
  if (tableType === "custom") {
    return existingCustomStats.map((stat) => ({
      name: stat.name,
      value: 0,
    }));
  }

  return defaultStatsPerType[tableType];
};
