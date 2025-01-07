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
import { Box, Typography } from "@mui/material";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { Tables } from "@prisma/client";
import { getTranslations } from "next-intl/server";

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
      <Typography
        sx={{ fontSize: p18, paddingBottom: "12px", fontWeight: "500" }}
      >
        {table.name} - {table.season}
      </Typography>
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
