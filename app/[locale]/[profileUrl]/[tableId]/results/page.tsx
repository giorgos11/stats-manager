import { AddResults } from "@/app/components/AddResults/AddResults.component";
import { ViewResults } from "@/app/components/ViewResults/ViewResults.component";
import { p18 } from "@/constants/css";
import { getUserByClerkID } from "@/utils/auth";
import { getFixturesByTableId } from "@/utils/fixtures";
import { getParticipantsByTableId } from "@/utils/participants";
import { Box, Typography } from "@mui/material";
import { getTranslations } from "next-intl/server";

interface IResults {
  params: Promise<{ profileUrl: string; tableId: string }>;
}

export default async function Results({ params }: IResults) {
  const { tableId, profileUrl } = await params;

  const user = await getUserByClerkID();

  const isAdmin = user?.url === profileUrl;

  const t = await getTranslations();

  const participants = await getParticipantsByTableId({ tableId });
  const fixtures = await getFixturesByTableId({ tableId });

  const upcomingFixtures = fixtures.filter(
    (fixture) => fixture.homeGoals === null,
  );

  const pastFixtures = fixtures.filter((fixture) => fixture.homeGoals !== null);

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
            fontSize={p18}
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

      <Typography
        fontWeight={500}
        fontSize={p18}
        textAlign="center"
        padding="16px"
        marginTop="24px"
      >
        {t("results.view")}
      </Typography>

      <ViewResults participants={participants} fixtures={pastFixtures} />
    </Box>
  );
}
