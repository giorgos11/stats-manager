import {
  TLeagueTableColumn,
  TLeagueTableRow,
} from "@/features/standings/components/PrefixedLeagueTable/PrefixedLeagueTable.types";
import {
  footballColumns,
  nameColumnWidth,
  statsColumnWidth,
} from "@/constants/tableColumns";

export const mockStandingsRows: TLeagueTableRow[] = [
  {
    id: "1",
    participant: "North Star Athletic",
    gp: 4,
    w: 3,
    d: 1,
    l: 0,
    gf: 12,
    ga: 4,
    gd: 8,
    pts: 10,
  },
  {
    id: "2",
    participant: "Vanguard United",
    gp: 4,
    w: 3,
    d: 0,
    l: 1,
    gf: 9,
    ga: 5,
    gd: 4,
    pts: 9,
  },
  {
    id: "3",
    participant: "Kingsmen Elite",
    gp: 4,
    w: 2,
    d: 1,
    l: 1,
    gf: 7,
    ga: 6,
    gd: 1,
    pts: 7,
  },
  {
    id: "4",
    participant: "Stadia Titans",
    gp: 4,
    w: 1,
    d: 0,
    l: 3,
    gf: 3,
    ga: 8,
    gd: -5,
    pts: 3,
  },
];

export const mockStandingsColumns: TLeagueTableColumn[] = [
  {
    accessorKey: "participant",
    header: "",
    size: nameColumnWidth,
  },
  ...footballColumns.map((column) => ({
    accessorKey: column,
    header: column.toUpperCase(),
    size: statsColumnWidth,
  })),
];
