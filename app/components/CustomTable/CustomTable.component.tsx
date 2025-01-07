import { TRow, updateStats } from "@/app/actions/updateTable";
import { p18 } from "@/constants/css";
import { nameColumnWidth, statsColumnWidth } from "@/constants/tableColumns";
import { TStat, TStats } from "@/types/stats";
import { getUserByClerkID } from "@/utils/auth";
import { getColumnValue } from "@/utils/columns";
import { getParticipantsByTableId } from "@/utils/participants";
import { getStatsByTableId } from "@/utils/stats";
import { Box, Tooltip, Typography } from "@mui/material";
import { DataGrid, GridColDef, GridRowsProp } from "@mui/x-data-grid";
import { Tables } from "@prisma/client";
import { Actions } from "../Actions/Actions.component.client";

interface ICustomTable {
  table: Tables;
  isAdmin: boolean;
}

export const CustomTable = async ({ table, isAdmin }: ICustomTable) => {
  const participants = await getParticipantsByTableId({ tableId: table.id });
  const stats = (await getStatsByTableId({ tableId: table.id })) as TStats[];
  const user = await getUserByClerkID();

  console.log("table", table);

  if (stats[0].stats[0].name === "") {
    return <>TODO: must add stats names first</>;
  }

  if (isAdmin && !participants.length && user)
    return <>TODO: no participants must redirect</>;

  if (isAdmin && !stats.length) return <>TODO: no stats must redirect</>;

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

  const tableWidth = nameColumnWidth + statsColumnWidth * tableColumns.length;

  const rows: GridRowsProp = participants.map((participant) => {
    const participantStats = stats.find(
      (stat) => stat.participantId === participant.id,
    )?.stats as TStat[];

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
