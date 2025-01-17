import { CreateFixtures } from "@/app/components/CreateFixtures/CreateFixtures.component.client";
import { ErrorHandler } from "@/app/components/ErrorHandler/ErrorHandler.component";
import { getUserByClerkID } from "@/utils/auth";
import { getFixturesByTableId } from "@/utils/fixtures";
import { getParticipantsByTableId } from "@/utils/participants";
import { Box, Button, Tooltip, Typography } from "@mui/material";
import { getTranslations } from "next-intl/server";

interface IFixtures {
  params: Promise<{ profileUrl: string; tableId: string }>;
}

export default async function Fixtures({ params }: IFixtures) {
  const { tableId, profileUrl } = await params;

  const t = await getTranslations();
  const user = await getUserByClerkID();

  if (!tableId) {
    return (
      <ErrorHandler messageKey="errorMessages.noTable">
        <Button
          sx={{ marginTop: "8px" }}
          href={`/${profileUrl}`}
          variant="contained"
        >
          {t("errorMessages.returnToHomepage")}
        </Button>
      </ErrorHandler>
    );
  }

  if (!user) {
    return (
      <ErrorHandler messageKey="errorMessages.noUser">
        <Button sx={{ marginTop: "8px" }} href="/sign-in" variant="contained">
          {t("header.signIn")}
        </Button>
      </ErrorHandler>
    );
  }

  if (user.url !== profileUrl) {
    return (
      <ErrorHandler messageKey="errorMessages.notAdmin">
        <Button sx={{ marginTop: "8px" }} href="/" variant="contained">
          {t("errorMessages.returnToHomepage")}
        </Button>{" "}
      </ErrorHandler>
    );
  }

  const participants = await getParticipantsByTableId({ tableId });
  const fixtures = await getFixturesByTableId({ tableId });

  const upcomingFixtures = fixtures.filter(
    (fixture) => fixture.homeGoals === null,
  );

  const participantsNameMap = participants.reduce(
    (acc, participant) => ({
      ...acc,
      [participant.id]: participant.name,
    }),
    {} as { [key: string]: string },
  );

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
        variant="body1"
        textAlign="center"
        padding="16px"
      >
        {t("fixtures.create")}
      </Typography>
      <CreateFixtures participants={participants} tableId={tableId} />

      {!!upcomingFixtures.length && (
        <>
          <Typography
            fontWeight={500}
            variant="body1"
            textAlign="center"
            sx={{ padding: "24px 0 8px" }}
          >
            {t("fixtures.label")}
          </Typography>
          {upcomingFixtures.map((fixture) => (
            <Box
              key={fixture.id}
              sx={{
                display: "flex",
                gap: "16px",
                borderBottom: "1px solid",
                borderColor: "grey.800",
                width: "360px",
                justifyContent: "space-between",
              }}
            >
              <Tooltip title={participantsNameMap[fixture.homeTeamId]}>
                <Typography
                  variant="body2"
                  fontWeight={500}
                  sx={{
                    textOverflow: "ellipsis",
                    overflow: "hidden",
                    whiteSpace: "nowrap",
                    width: "170px",
                  }}
                >
                  {participantsNameMap[fixture.homeTeamId]}
                </Typography>
              </Tooltip>
              <Typography variant="caption">vs</Typography>
              <Tooltip title={participantsNameMap[fixture.awayTeamId]}>
                <Typography
                  variant="body2"
                  fontWeight={500}
                  sx={{
                    textOverflow: "ellipsis",
                    overflow: "hidden",
                    whiteSpace: "nowrap",
                    width: "170px",
                    textAlign: "right",
                  }}
                >
                  {participantsNameMap[fixture.awayTeamId]}
                </Typography>
              </Tooltip>
            </Box>
          ))}
        </>
      )}
    </Box>
  );
}
