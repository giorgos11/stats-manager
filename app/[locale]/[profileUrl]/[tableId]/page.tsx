import { CreateNewOptions } from "@/app/components/CreateNewOptions/CreateNewOptions.component";
import { CustomTablePage } from "@/app/components/CustomTablePage/CustomTablePage.component";
import { PrefixedLeagueTable } from "@/app/components/PrefixedLeagueTable/PrefixedLeagueTable.component";
import { getUserByClerkID } from "@/utils/auth";
import { getTableAndGroupedTablesById } from "@/utils/tables";
import { Box, Typography } from "@mui/material";
import { Fragment } from "react";

interface ITableView {
  params: Promise<{ profileUrl: string; tableId: string }>;
}

export default async function TableView({ params }: ITableView) {
  const { profileUrl, tableId } = await params;
  const user = await getUserByClerkID();
  const isAdmin = user?.url === profileUrl;
  const tables = await getTableAndGroupedTablesById({ tableId });
  const table = tables.find((table) => table.id === tableId);
  const groupedTables = tables.filter((table) => table.id !== tableId);

  if (!table)
    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: "8px",
          alignItems: "center",
          paddingTop: "16px",
        }}
      >
        <CreateNewOptions />
      </Box>
    );

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        alignItems: "center",
        paddingTop: "16px",
      }}
    >
      {table.type !== "custom" ? (
        <>
          <Typography>
            {table.name} - {table.season}
          </Typography>
          <PrefixedLeagueTable table={table} isAdmin={isAdmin} />
        </>
      ) : (
        <CustomTablePage table={table} isAdmin={isAdmin} />
      )}
      {!!groupedTables.length &&
        groupedTables.map((groupedTable) => (
          <Fragment key={groupedTable.id}>
            {groupedTable.type !== "custom" ? (
              <PrefixedLeagueTable table={groupedTable} isAdmin={isAdmin} />
            ) : (
              <CustomTablePage table={groupedTable} isAdmin={isAdmin} />
            )}
          </Fragment>
        ))}
    </Box>
  );
}
