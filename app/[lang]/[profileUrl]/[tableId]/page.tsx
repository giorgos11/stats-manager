import { CustomTable } from "@/app/components/CustomTable/CustomTable.component";
import { ErrorHandler } from "@/app/components/ErrorHandler/ErrorHandler.component";
import { PrefixedLeagueTable } from "@/app/components/PrefixedLeagueTable/PrefixedLeagueTable.component";
import { getTableAndGroupedTablesById } from "@/utils/tables";
import { getIsAdmin } from "@/utils/users";
import { Box, Button } from "@mui/material";
import { Fragment } from "react";
import { getDictionary, TLocale } from "../../dictionaries";

interface ITableView {
  params: Promise<{ profileUrl: string; tableId: string; lang: TLocale }>;
}

export default async function TableView({ params }: ITableView) {
  const { profileUrl, tableId } = await params;
  const tables = await getTableAndGroupedTablesById({ tableId });
  const isAdmin = await getIsAdmin(profileUrl);
  const { lang } = await params;
  const dict = await getDictionary(lang);

  const table = tables.find((table) => table.id === tableId);
  const groupedTables = tables.filter((table) => table.id !== tableId);

  if (!table) {
    return (
      <ErrorHandler messageKey="errorMessages.noTable" dict={dict}>
        <Button
          sx={{ marginTop: "8px" }}
          href={`/${profileUrl}`}
          variant="contained"
        >
          {dict.errorMessages.return}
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
        <PrefixedLeagueTable table={table} isAdmin={isAdmin} dict={dict} />
      ) : (
        <CustomTable
          table={table}
          isAdmin={isAdmin}
          profileUrl={profileUrl}
          dict={dict}
        />
      )}
      {!!groupedTables.length &&
        groupedTables.map((groupedTable) => (
          <Fragment key={groupedTable.id}>
            {groupedTable.type !== "custom" ? (
              <PrefixedLeagueTable
                table={groupedTable}
                isAdmin={isAdmin}
                dict={dict}
              />
            ) : (
              <CustomTable
                table={groupedTable}
                isAdmin={isAdmin}
                profileUrl={profileUrl}
                dict={dict}
              />
            )}
          </Fragment>
        ))}
    </Box>
  );
}
