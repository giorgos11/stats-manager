import { TRow, updateStats } from "@/app/actions/updateTable";
import { nameColumnWidth, statsColumnWidth } from "@/constants/tableColumns";
import { IRootDictionary } from "@/types/dictionary";
import { TStat, TStats } from "@/types/stats";
import { getUserByClerkID } from "@/utils/auth";
import { getColumnValue } from "@/utils/columns";
import { getParticipantsByTableId } from "@/utils/participants";
import { getStatsByTableId } from "@/utils/stats";
import { Box, Tooltip, Typography } from "@mui/material";
import { DataGrid, GridColDef, GridRowsProp } from "@mui/x-data-grid";
import { Tables } from "@prisma/client";
import { Actions } from "../Actions/Actions.component.client";
import { EmptyTable } from "../EmptyTable/EmptyTable.component";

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
        buttonLabelKey="add"
        messageKey="errorMessages.noParticipants"
        dict={dict}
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
        buttonLabelKey="add"
        messageKey="errorMessages.noStats"
        dict={dict}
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
        {isAdmin && <Actions table={table} isAdmin={isAdmin} />}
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
