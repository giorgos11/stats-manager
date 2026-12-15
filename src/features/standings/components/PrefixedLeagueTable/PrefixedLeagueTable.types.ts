export type TLeagueTableColumn = {
  accessorKey: string;
  header: string;
  size: number;
};

export type TLeagueTableRow = Record<string, string | number> & {
  id: string;
  participant: string;
};
