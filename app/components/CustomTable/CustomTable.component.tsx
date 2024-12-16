import { TRow, updateStats } from "@/app/actions/updateTable";
import { p18 } from "@/constants/css";
import { nameColumnWidth, statsColumnWidth } from "@/constants/tableColumns";
import { TStats } from "@/types/stats";
import { TParticipantStats } from "@/types/tableType";
import { getUserByClerkID } from "@/utils/auth";
import { getColumnValue } from "@/utils/columns";
import { getParticipantsByTableId } from "@/utils/participants";
import { getStatsByTableId } from "@/utils/stats";
import { Box, Typography } from "@mui/material";
import { DataGrid, GridColDef, GridRowsProp } from "@mui/x-data-grid";
import { Tables } from "@prisma/client";
import { redirect } from "next/navigation";

interface ICustomTable {
  table: Tables;
  isAdmin: boolean;
}

export const CustomTable = async ({ table, isAdmin }: ICustomTable) => {
  const participants = await getParticipantsByTableId({ tableId: table.id });
  const stats = (await getStatsByTableId({ tableId: table.id })) as TStats[];
  const user = await getUserByClerkID();

  if (isAdmin && !participants.length)
    return redirect(`/${user?.url}/${table.id}/participants`);

  if (isAdmin && !stats.length)
    return redirect(`/${user?.url}/${table.id}/custom-stats`);

  if (!isAdmin && (!participants.length || !stats.length)) {
    return (
      <Box>Table not ready. Wait for the owner to add participants & stats</Box>
    ); //TODO: Build this
  }

  const tableColumns: GridColDef[] = stats[0].stats.map((stat) => ({
    field: stat.name,
    headerName: stat.name,
    width: statsColumnWidth,
    editable: isAdmin,
    type: "number",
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

  const rows: GridRowsProp = participants.map((participant) => {
    const participantStats = stats.find(
      (stat) => stat.participantId === participant.id,
    ) as TParticipantStats;

    const values = tableColumns.reduce(
      (acc, column) => {
        const value = getColumnValue({
          participantStats,
          column: column.field,
        });

        return {
          ...acc,
          [column.field]: value,
          id: participant.id,
        };
      },
      {} as { id: string } & Record<string, number | string>,
    );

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
        rows={rows as TRow[]}
        columns={columns}
        processRowUpdate={updateStats}
        initialState={{
          sorting: {
            sortModel: [{ field: tableColumns[0].field, sort: "desc" }],
          },
        }}
      />
    </Box>
  );
};
