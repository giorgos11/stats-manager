import { columnsPerType } from "@/constants/tableColumns";
import { TTableType } from "@/types/tableType";
import { getParticipantsByTableId } from "@/utils/participants";
import { getStatsByTableId } from "@/utils/stats";
import { Box } from "@mui/material";
import { GridColDef } from "@mui/x-data-grid";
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

  console.log("stats", stats, isAdmin);

  const typeColumns: GridColDef[] = columnsPerType[
    table.type as TTableType
  ].map((column) => ({
    field: column,
    headerName: t(`tables.columns.${column}`),
    width: 100,
    editable: false,
  }));

  const columns = [
    {
      field: "participant",
      headerName: "",
      width: 100,
      editable: false,
    },
    ...typeColumns,
  ];

  const rows = participants.map((participant) => {
    const participantStats = stats.find(
      (stat) => stat.participantId === participant.id,
    );
    console.log("participantStats", participantStats);
  });

  console.log("columns", columns, rows);

  return <Box>{/* <DataGrid rows={rows} columns={columns} /> */}</Box>;
};
