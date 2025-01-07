import { TStat } from "@/types/stats";

interface IColumnValue {
  participantStats: TStat[] | undefined;
  column: string;
}

export const getColumnValue = ({ participantStats, column }: IColumnValue) => {
  if (!participantStats) return 0;

  const stat = participantStats.find((stat) => stat.name === column);
  return stat?.value ? Number(stat.value) : 0;
};
