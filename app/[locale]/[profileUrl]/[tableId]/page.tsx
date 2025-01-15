import { CustomTable } from "@/app/components/CustomTable/CustomTable.component";
import { ErrorHandler } from "@/app/components/ErrorHandler/ErrorHandler.component";
import { PrefixedLeagueTable } from "@/app/components/PrefixedLeagueTable/PrefixedLeagueTable.component";
import { getUserByClerkID } from "@/utils/auth";
import { getTableAndGroupedTablesById } from "@/utils/tables";
import { Box, Button } from "@mui/material";
import { getTranslations } from "next-intl/server";
import { Fragment } from "react";

interface ITableView {
  params: Promise<{ profileUrl: string; tableId: string }>;
}

export default async function TableView({ params }: ITableView) {
  const { profileUrl, tableId } = await params;
  const t = await getTranslations();
  const user = await getUserByClerkID();
  const tables = await getTableAndGroupedTablesById({ tableId });

  const isAdmin = user?.url === profileUrl;
  const table = tables.find((table) => table.id === tableId);
  const groupedTables = tables.filter((table) => table.id !== tableId);

  if (!table) {
    return (
      <ErrorHandler messageKey="errorMessages.noTable">
        <Button
          sx={{ marginTop: "8px" }}
          href={`/${profileUrl}`}
          variant="contained"
        >
          {t("errorMessages.return")}
        </Button>
      </ErrorHandler>
    );
  }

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
        <PrefixedLeagueTable table={table} isAdmin={isAdmin} />
      ) : (
        <CustomTable table={table} isAdmin={isAdmin} profileUrl={profileUrl} />
      )}
      {!!groupedTables.length &&
        groupedTables.map((groupedTable) => (
          <Fragment key={groupedTable.id}>
            {groupedTable.type !== "custom" ? (
              <PrefixedLeagueTable table={groupedTable} isAdmin={isAdmin} />
            ) : (
              <CustomTable
                table={groupedTable}
                isAdmin={isAdmin}
                profileUrl={profileUrl}
              />
            )}
          </Fragment>
        ))}
    </Box>
  );
}
