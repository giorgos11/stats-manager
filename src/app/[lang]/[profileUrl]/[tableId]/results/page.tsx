import {
  addTitle,
  container,
  errorButton,
  viewTitle,
} from "@/app/[lang]/[profileUrl]/[tableId]/results/results.page.styles";
import { getDictionary, TLocale } from "@/app/[lang]/dictionaries";
import { AddResults } from "@/features/fixtures/components/AddResults/AddResults.component";
import { ErrorHandler } from "@/components/ErrorHandler/ErrorHandler.component";
import { ViewResults } from "@/features/fixtures/components/ViewResults/ViewResults.component";
import { getFixturesByTableId } from "@/lib/fixtures";
import { getParticipantsByTableId } from "@/lib/participants";
import { getIsAdmin } from "@/lib/users";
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
      <ErrorHandler message={dict.errorMessages.noResults}>
        <Button
          sx={errorButton}
          href={`/${profileUrl}/${tableId}`}
          variant="contained"
        >
          {dict.errorMessages.return}
        </Button>
      </ErrorHandler>
    );
  }

  return (
    <Box sx={container}>
      {isAdmin && !!upcomingFixtures.length && (
        <>
          <Typography variant="body1" sx={addTitle}>
            {dict.results.add}
          </Typography>
          <AddResults
            upcomingFixtures={upcomingFixtures as Fixtures[]}
            participants={participants}
            tableId={tableId}
          />
        </>
      )}
      {!!pastFixtures.length && (
        <>
          <Typography variant="body1" sx={viewTitle}>
            {dict.results.view}
          </Typography>

          <ViewResults
            participants={participants}
            fixtures={pastFixtures as Fixtures[]}
          />
        </>
      )}
    </Box>
  );
}
