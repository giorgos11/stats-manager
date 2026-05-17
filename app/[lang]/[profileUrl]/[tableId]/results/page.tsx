import { getDictionary, TLocale } from "@/app/[lang]/dictionaries";
import { AddResults } from "@/app/components/AddResults/AddResults.component";
import { ErrorHandler } from "@/app/components/ErrorHandler/ErrorHandler.component";
import { SuspenseWithLoader } from "@/app/components/SuspenseWithLoader/SuspenseWithLoader.component";
import { ViewResults } from "@/app/components/ViewResults/ViewResults.component";
import { getFixturesByTableId } from "@/utils/fixtures";
import { getParticipantsByTableId } from "@/utils/participants";
import { getIsAdmin } from "@/utils/users";
import { Box, Button, Typography } from "@mui/material";
import { Fixtures } from "@prisma/client";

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
        <ErrorHandler message={dict.errorMessages.noResults}>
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
      {isAdmin && !!upcomingFixtures.length && (
        <>
          <Typography
            variant="body1"
            sx={{
              fontWeight: 500,
              textAlign: "center",
              padding: "16px",
            }}
          >
            {dict.results.add}
          </Typography>
          <SuspenseWithLoader>
            <AddResults
              upcomingFixtures={upcomingFixtures as Fixtures[]}
              participants={participants}
              tableId={tableId}
            />
          </SuspenseWithLoader>
        </>
      )}
      {!!pastFixtures.length && (
        <>
          <Typography
            variant="body1"
            sx={{
              fontWeight: 500,
              textAlign: "center",
              padding: "16px",
              marginTop: "24px",
            }}
          >
            {dict.results.view}
          </Typography>

          <SuspenseWithLoader>
            <ViewResults
              participants={participants}
              fixtures={pastFixtures as Fixtures[]}
            />
          </SuspenseWithLoader>
        </>
      )}
    </Box>
  );
}
