import {
  dictionaryCodes,
  getDictionary,
  TLocale,
} from "@/app/[lang]/dictionaries";
import { AddResults } from "@/app/components/AddResults/AddResults.component";
import { ErrorHandler } from "@/app/components/ErrorHandler/ErrorHandler.component";
import { SuspenseWithLoader } from "@/app/components/SuspenseWithLoader/SuspenseWithLoader.component";
import { ViewResults } from "@/app/components/ViewResults/ViewResults.component";
import { getFixturesByTableId } from "@/utils/fixtures";
import { getParticipantsByTableId } from "@/utils/participants";
import { getAllTables } from "@/utils/tables";
import { getIsAdmin } from "@/utils/users";
import { Box, Button, Typography } from "@mui/material";

export async function generateStaticParams() {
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

interface IResults {
  params: Promise<{ profileUrl: string; tableId: string; lang: TLocale }>;
}

export default async function Results({ params }: IResults) {
  const { tableId, profileUrl, lang } = await params;

  const dict = await getDictionary(lang);

  const isAdmin = await getIsAdmin(profileUrl);

  const participants = await getParticipantsByTableId({ tableId });
  const fixtures = await getFixturesByTableId({ tableId });

  const upcomingFixtures = fixtures.filter(
    (fixture) => fixture.homeGoals === null,
  );

  const pastFixtures = fixtures.filter((fixture) => fixture.homeGoals !== null);

  if (
    (!isAdmin && !pastFixtures.length) ||
    (isAdmin && !upcomingFixtures.length && !pastFixtures.length)
  ) {
    return (
      <SuspenseWithLoader>
        <ErrorHandler messageKey="errorMessages.noResults" dict={dict}>
          <Button
            sx={{ marginTop: "8px" }}
            href={`/${profileUrl}/${tableId}`}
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
        gap: "8px",
        alignItems: "center",
      }}
    >
      {isAdmin && (
        <>
          <Typography
            fontWeight={500}
            variant="body1"
            textAlign="center"
            padding="16px"
          >
            {dict.results.add}
          </Typography>
          <SuspenseWithLoader>
            <AddResults
              upcomingFixtures={upcomingFixtures}
              participants={participants}
              tableId={tableId}
            />
          </SuspenseWithLoader>
        </>
      )}

      {!!pastFixtures.length && (
        <>
          <Typography
            fontWeight={500}
            variant="body1"
            textAlign="center"
            padding="16px"
            marginTop="24px"
          >
            {dict.results.view}
          </Typography>

          <SuspenseWithLoader>
            <ViewResults participants={participants} fixtures={pastFixtures} />
          </SuspenseWithLoader>
        </>
      )}
    </Box>
  );
}
