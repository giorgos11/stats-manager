import {
  container,
  errorButton,
} from "@/app/[lang]/[profileUrl]/[tableId]/table.page.styles";
import { CustomTable } from "@/features/standings/components/CustomTable/CustomTable.component";
import { ErrorHandler } from "@/components/ErrorHandler/ErrorHandler.component";
import { PrefixedLeagueTable } from "@/features/standings/components/PrefixedLeagueTable/PrefixedLeagueTable.component";
import { SuspenseWithLoader } from "@/components/SuspenseWithLoader/SuspenseWithLoader.component";
import { getTableAndGroupedTablesById } from "@/lib/tables";
import { getIsAdmin } from "@/lib/users";
import { Box, Button } from "@mui/material";
import { Fragment } from "react";
import { getDictionary, TLocale } from "@/app/[lang]/dictionaries";

interface ITableView {
  params: Promise<{ profileUrl: string; tableId: string; lang: TLocale }>;
}

export default async function TableView({ params }: ITableView) {
  const { profileUrl, tableId, lang } = await params;
  const tables = await getTableAndGroupedTablesById({ tableId });
  const isAdmin = await getIsAdmin(profileUrl);
  const dict = await getDictionary(lang);

  const table = tables.find((table) => table.id === tableId);
  const groupedTables = tables.filter((table) => table.id !== tableId);

  if (!table) {
    return (
      <SuspenseWithLoader>
        <ErrorHandler message={dict.errorMessages.noTable}>
          <Button sx={errorButton} href={`/${profileUrl}`} variant="contained">
            {dict.errorMessages.return}
          </Button>
        </ErrorHandler>
      </SuspenseWithLoader>
    );
  }

  return (
    <Box sx={container}>
      {table.type !== "custom" ? (
        <SuspenseWithLoader>
          <PrefixedLeagueTable table={table} isAdmin={isAdmin} dict={dict} />
        </SuspenseWithLoader>
      ) : (
        <SuspenseWithLoader>
          <CustomTable
            table={table}
            isAdmin={isAdmin}
            profileUrl={profileUrl}
            dict={dict}
          />
        </SuspenseWithLoader>
      )}
      {!!groupedTables.length &&
        groupedTables.map((groupedTable) => (
          <Fragment key={groupedTable.id}>
            {groupedTable.type !== "custom" ? (
              <SuspenseWithLoader>
                <PrefixedLeagueTable
                  table={groupedTable}
                  isAdmin={isAdmin}
                  dict={dict}
                />
              </SuspenseWithLoader>
            ) : (
              <SuspenseWithLoader>
                <CustomTable
                  table={groupedTable}
                  isAdmin={isAdmin}
                  profileUrl={profileUrl}
                  dict={dict}
                />
              </SuspenseWithLoader>
            )}
          </Fragment>
        ))}
    </Box>
  );
}
