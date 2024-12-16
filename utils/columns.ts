interface IColumnValue {
  participantStats:
    | {
        stats: [{ name: string; value: string }];
        tableId: string;
        id: string;
        participantId: string;
      }
    | undefined;
  column: string;
}

export const getColumnValue = ({ participantStats, column }: IColumnValue) => {
  if (!participantStats) return 0;

  const stat = participantStats.stats.find((stat) => stat.name === column);
  return stat?.value ? Number(stat.value) : 0;
};
