import { AddResults } from "@/app/components/AddResults/AddResults.component";
import { ViewResults } from "@/app/components/ViewResults/ViewResults.component";
import { p18 } from "@/constants/css";
import { getUserByClerkID } from "@/utils/auth";
import { getFixturesByTableId } from "@/utils/fixtures";
import { getParticipantsByTableId } from "@/utils/participants";
import { Box, Typography } from "@mui/material";

interface IResults {
  params: Promise<{ profileUrl: string; tableId: string }>;
}

export default async function Results({ params }: IResults) {
  const { tableId, profileUrl } = await params;

  // const t = await getTranslations();
  const user = await getUserByClerkID();

  if (!tableId || !user) return null;

  if (user.url !== profileUrl) return <>Non auth</>; //TODO build a non auth component

  const participants = await getParticipantsByTableId({ tableId });
  const fixtures = await getFixturesByTableId({ tableId });

  const upcomingFixtures = fixtures.filter(
    (fixture) => fixture.homeGoals === null,
  );

  const pastFixtures = fixtures.filter((fixture) => fixture.homeGoals);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        alignItems: "center",
      }}
    >
      <Typography
        fontWeight={500}
        fontSize={p18}
        textAlign="center"
        padding="16px"
      >
        add results
      </Typography>
      <AddResults
        upcomingFixtures={upcomingFixtures}
        participants={participants}
        tableId={tableId}
      />

      <Typography
        fontWeight={500}
        fontSize={p18}
        textAlign="center"
        padding="16px"
        marginTop="24px"
      >
        results
      </Typography>

      <ViewResults participants={participants} fixtures={pastFixtures} />
    </Box>
  );
}
