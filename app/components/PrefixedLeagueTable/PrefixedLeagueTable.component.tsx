import { p18 } from "@/constants/css";
import {
  columnsPerType,
  nameColumnWidth,
  statsColumnWidth,
} from "@/constants/tableColumns";
import { TStat } from "@/types/stats";
import { TTableType } from "@/types/tableType";
import { getColumnValue } from "@/utils/columns";
import { getParticipantsByTableId } from "@/utils/participants";
import { getStatsByTableId } from "@/utils/stats";
import { Box, Tooltip, Typography } from "@mui/material";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { Tables } from "@prisma/client";
import { getTranslations } from "next-intl/server";
import { Actions } from "../Actions/Actions.component.client";

interface IPrefixedLeagueTable {
  table: Tables;
  isAdmin: boolean;
}

export const PrefixedLeagueTable = async ({
  table,
  isAdmin,
}: IPrefixedLeagueTable) => {
  const t = await getTranslations();
  const participants = await getParticipantsByTableId({ tableId: table.id });
  const stats = await getStatsByTableId({ tableId: table.id });

  if (!isAdmin) {
    console.log("todo actions");
  }

  const typeColumns: string[] = columnsPerType[table.type as TTableType];

  const defaultSorting = typeColumns.includes("pts") ? "pts" : "w";

  const tableColumns: GridColDef[] = typeColumns.map((column) => ({
    field: column,
    headerName: t(`tables.columns.${table.type}.${column}`),
    width: statsColumnWidth,
    editable: false,
  }));

  const columns = [
    {
      field: "participant",
      headerName: "",
      width: nameColumnWidth,
      editable: false,
    },
    ...tableColumns,
  ];

  const tableWidth = nameColumnWidth + statsColumnWidth * tableColumns.length;

  const rows = participants.map((participant) => {
    const participantStats = stats.find(
      (stat) => stat.participantId === participant.id,
    )?.stats as TStat[];

    const values = typeColumns.reduce((acc, column) => {
      const value = getColumnValue({ participantStats, column });
      return {
        ...acc,
        [column]: value,
        id: participant.id,
      };
    }, {});

    return { participant: participant.name, ...values };
  });

  return (
    <Box
      sx={{
        maxWidth: "90vw",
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
            sx={{
              fontSize: p18,
              paddingBottom: "12px",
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
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{
          sorting: {
            sortModel: [{ field: defaultSorting, sort: "desc" }],
          },
        }}
      />
    </Box>
  );
};
