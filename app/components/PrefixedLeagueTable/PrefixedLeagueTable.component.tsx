import { columnsPerType } from "@/constants/tableColumns";
import { TParticipantStats, TTableType } from "@/types/tableType";
import { getColumnValue } from "@/utils/columns";
import { getParticipantsByTableId } from "@/utils/participants";
import { getStatsByTableId } from "@/utils/stats";
import { Box } from "@mui/material";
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
    console.log("visit");
  }

  const typeColumns = columnsPerType[table.type as TTableType];

  const tableColumns: GridColDef[] = typeColumns.map((column) => ({
    field: column,
    headerName: t(`tables.columns.${table.type}.${column}`),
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
    ...tableColumns,
  ];

  const rows = participants.map((participant) => {
    const participantStats = stats.find(
      (stat) => stat.participantId === participant.id,
    ) as TParticipantStats;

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
      <DataGrid rows={rows} columns={columns} />
    </Box>
  );
};
