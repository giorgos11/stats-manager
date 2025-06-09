import { CustomTable } from "@/app/components/CustomTable/CustomTable.component";
import { ErrorHandler } from "@/app/components/ErrorHandler/ErrorHandler.component";
import { PrefixedLeagueTable } from "@/app/components/PrefixedLeagueTable/PrefixedLeagueTable.component";
import { SuspenseWithLoader } from "@/app/components/SuspenseWithLoader/SuspenseWithLoader.component";
import { getAllTables, getTableAndGroupedTablesById } from "@/utils/tables";
import { getIsAdmin } from "@/utils/users";
import { Box, Button } from "@mui/material";
import { Fragment } from "react";
import { dictionaryCodes, getDictionary, TLocale } from "../../dictionaries";

export async function generateStaticParams() {
  console.log("✅ Running in Vercel:", !!process.env.VERCEL);
  console.log("🔍 DATABASE_URL:", process.env.DATABASE_URL);

  const tables = await getAllTables();

  if (!tables || tables.length === 0) {
    return dictionaryCodes.map((lang) => ({
      lang,
      profileUrl: "demo-user",
      tableId: "demo-table",
    }));
  }

  return dictionaryCodes.flatMap((lang) =>
    tables.map((table) => ({
      lang,
      profileUrl: table.userId,
      tableId: table.id,
    })),
  );
}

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
        <ErrorHandler messageKey="errorMessages.noTable" dict={dict}>
          <Button
            sx={{ marginTop: "8px" }}
            href={`/${profileUrl}`}
            variant="contained"
          >
            {dict.errorMessages.return}
          </Button>
        </ErrorHandler>
      </SuspenseWithLoader>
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
