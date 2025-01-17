import { AddResults } from "@/app/components/AddResults/AddResults.component";
import { ErrorHandler } from "@/app/components/ErrorHandler/ErrorHandler.component";
import { ViewResults } from "@/app/components/ViewResults/ViewResults.component";
import { getFixturesByTableId } from "@/utils/fixtures";
import { getParticipantsByTableId } from "@/utils/participants";
import { getIsAdmin } from "@/utils/users";
import { Box, Button, Typography } from "@mui/material";
import { getTranslations } from "next-intl/server";

interface IResults {
  params: Promise<{ profileUrl: string; tableId: string }>;
}

export default async function Results({ params }: IResults) {
  const { tableId, profileUrl } = await params;

  const isAdmin = await getIsAdmin(profileUrl);

  const t = await getTranslations();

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
      <ErrorHandler messageKey="errorMessages.noResults">
        <Button
          sx={{ marginTop: "8px" }}
          href={`/${profileUrl}/${tableId}`}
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
            {t("results.add")}
          </Typography>
          <AddResults
            upcomingFixtures={upcomingFixtures}
            participants={participants}
            tableId={tableId}
          />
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
            {t("results.view")}
          </Typography>

          <ViewResults participants={participants} fixtures={pastFixtures} />
        </>
      )}
    </Box>
  );
}
