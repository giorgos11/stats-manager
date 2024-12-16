import { CreateNewOptions } from "@/app/components/CreateNewOptions/CreateNewOptions.component";
import { CustomTable } from "@/app/components/CustomTable/CustomTable.component";
import { PrefixedLeagueTable } from "@/app/components/PrefixedLeagueTable/PrefixedLeagueTable.component";
import { getUserByClerkID } from "@/utils/auth";
import { getTableAndGroupedTablesById } from "@/utils/tables";
import { Box } from "@mui/material";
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
        gap: "16px",
        alignItems: "center",
        paddingY: "16px",
      }}
    >
      {table.type !== "custom" ? (
        <>
          <PrefixedLeagueTable table={table} isAdmin={isAdmin} />
        </>
      ) : (
        <CustomTable table={table} isAdmin={isAdmin} />
      )}
      {!!groupedTables.length &&
        groupedTables.map((groupedTable) => (
          <Fragment key={groupedTable.id}>
            {groupedTable.type !== "custom" ? (
              <PrefixedLeagueTable table={groupedTable} isAdmin={isAdmin} />
            ) : (
              <CustomTable table={groupedTable} isAdmin={isAdmin} />
            )}
          </Fragment>
        ))}
    </Box>
  );
}
