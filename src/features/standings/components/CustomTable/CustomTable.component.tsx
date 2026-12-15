import {
  container,
  header,
  title,
} from "@/features/standings/components/CustomTable/CustomTable.styles";
import { nameColumnWidth, statsColumnWidth } from "@/constants/tableColumns";
import { IRootDictionary } from "@/types/dictionary";
import { TStat, TStats } from "@/types/stats";
import { getUserByClerkID } from "@/services/auth";
import { getColumnValue } from "@/features/standings/domain/getColumnValue";
import { getParticipantsByTableId } from "@/lib/participants";
import { getStatsByTableId } from "@/lib/stats";
import { Box, Tooltip, Typography } from "@mui/material";
import { GridColDef, GridRowsProp } from "@mui/x-data-grid";
import { Tables } from "@prisma/client";
import { Actions } from "@/features/tables/components/Actions/Actions.component.client";
import { EmptyTable } from "@/features/standings/components/EmptyTable/EmptyTable.component";
import { CustomTableDataGrid } from "@/features/standings/components/CustomTable/CustomTableDataGrid.component.client";

interface ICustomTable {
  table: Tables;
  isAdmin: boolean;
  profileUrl: string;
  dict: IRootDictionary;
}

export const CustomTable = async ({
  table,
  isAdmin,
  profileUrl,
  dict,
}: ICustomTable) => {
  const participants = await getParticipantsByTableId({ tableId: table.id });
  const stats = (await getStatsByTableId({ tableId: table.id })) as TStats[];
  const user = await getUserByClerkID();

  if (!participants.length) {
    return (
      <EmptyTable
        title={`${table.name} - ${table.season}`}
        url={`/${profileUrl}/${table.id}/participants`}
        buttonLabel={dict.add}
        message={dict.errorMessages.noParticipants}
      />
    );
  }

  if (!stats.length || !stats[0].stats[0]?.name) {
    const url = user?.url
      ? `/${user.username ?? user.url}/${table.id}/custom-stats`
      : "/";
    return (
      <EmptyTable
        title={`${table.name} - ${table.season}`}
        url={url}
        buttonLabel={dict.add}
        message={dict.errorMessages.noStats}
      />
    );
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
    <Box sx={container}>
      <Box sx={header}>
        <Tooltip title={`${table.name} - ${table.season}`}>
          <Typography
            variant="body1"
            sx={{
              ...title,
              maxWidth: `calc(${tableWidth}px - 40px)`,
            }}
          >
            {table.name} - {table.season}
          </Typography>
        </Tooltip>
        {isAdmin && <Actions table={table} isAdmin={isAdmin} />}
      </Box>
      <CustomTableDataGrid
        rows={rows}
        columns={columns}
        defaultSortField={tableColumns[0].field}
      />
    </Box>
  );
};
