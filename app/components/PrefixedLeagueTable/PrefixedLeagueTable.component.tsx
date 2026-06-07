import { Actions } from "@/app/components/Actions/Actions.component.client";
import {
  TLeagueTableColumn,
  TLeagueTableRow,
} from "@/app/components/PrefixedLeagueTable/PrefixedLeagueTable.types";
import { PrefixedLeagueTableDataGrid } from "@/app/components/PrefixedLeagueTable/PrefixedLeagueTableDataGrid.component.client";
import {
  columnsPerType,
  nameColumnWidth,
  statsColumnWidth,
} from "@/constants/tableColumns";
import { IRootDictionary } from "@/types/dictionary";
import { TStat } from "@/types/stats";
import { TTableType } from "@/types/tableType";
import { getColumnValue } from "@/utils/columns";
import { getParticipantsByTableId } from "@/utils/participants";
import { getStatsByTableId } from "@/utils/stats";
import { Box, Tooltip, Typography } from "@mui/material";
import { Tables } from "@prisma/client";

interface IPrefixedLeagueTable {
  table: Tables;
  isAdmin: boolean;
  dict: IRootDictionary;
}

type TColumns = "football" | "basketball" | "volley" | "tennis";

export const PrefixedLeagueTable = async ({
  table,
  isAdmin,
  dict,
}: IPrefixedLeagueTable) => {
  const participants = await getParticipantsByTableId({ tableId: table.id });
  const stats = await getStatsByTableId({ tableId: table.id });

  const typeColumns: string[] = columnsPerType[table.type as TTableType];

  const defaultSorting = typeColumns.includes("pts") ? "pts" : "w";

  const tableColumns: TLeagueTableColumn[] = typeColumns.map((column) => ({
    accessorKey: column,
    header:
      dict.tables.columns[table.type as keyof typeof dict.tables.columns][
        column as keyof (typeof dict.tables.columns)[TColumns]
      ],
    size: statsColumnWidth,
  }));

  const columns: TLeagueTableColumn[] = [
    {
      accessorKey: "participant",
      header: "",
      size: nameColumnWidth,
    },
    ...tableColumns,
  ];

  const tableWidth = nameColumnWidth + statsColumnWidth * tableColumns.length;

  const rows: TLeagueTableRow[] = participants.map((participant) => {
    const participantStats = stats.find(
      (stat) => stat.participantId === participant.id,
    )?.stats as TStat[];

    const values = typeColumns.reduce<Record<string, string | number>>(
      (acc, column) => {
        acc[column] = getColumnValue({ participantStats, column });
        return acc;
      },
      {},
    );

    return { id: participant.id, participant: participant.name, ...values };
  });

  return (
    <Box
      sx={{
        maxWidth: "99vw",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Tooltip title={`${table.name} - ${table.season}`}>
          <Typography
            variant="body1"
            sx={{
              fontWeight: "500",
              textOverflow: "ellipsis",
              overflow: "hidden",
              whiteSpace: "nowrap",
              maxWidth: `calc(${tableWidth}px - 40px)`,
            }}
          >
            {table.name} - {table.season}
          </Typography>
        </Tooltip>
        <Actions table={table} isAdmin={isAdmin} />
      </Box>
      <PrefixedLeagueTableDataGrid
        rows={rows}
        columns={columns}
        defaultSortField={defaultSorting}
      />
    </Box>
  );
};
