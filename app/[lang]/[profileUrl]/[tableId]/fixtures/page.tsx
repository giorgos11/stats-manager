import {
  dictionaryCodes,
  getDictionary,
  TLocale,
} from "@/app/[lang]/dictionaries";
import { CreateFixtures } from "@/app/components/CreateFixtures/CreateFixtures.component.client";
import { ErrorHandler } from "@/app/components/ErrorHandler/ErrorHandler.component";
import { SuspenseWithLoader } from "@/app/components/SuspenseWithLoader/SuspenseWithLoader.component";
import { getUserByClerkID } from "@/utils/auth";
import { getFixturesByTableId } from "@/utils/fixtures";
import { getParticipantsByTableId } from "@/utils/participants";
import { getAllTables } from "@/utils/tables";
import { Box, Button, Tooltip, Typography } from "@mui/material";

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

interface IFixtures {
  params: Promise<{ profileUrl: string; tableId: string; lang: TLocale }>;
}

export default async function Fixtures({ params }: IFixtures) {
  const { tableId, profileUrl, lang } = await params;

  const dict = await getDictionary(lang);
  const user = await getUserByClerkID();

  if (!tableId) {
    return (
      <SuspenseWithLoader>
        <ErrorHandler messageKey="errorMessages.noTable" dict={dict}>
          <Button
            sx={{ marginTop: "8px" }}
            href={`/${profileUrl}`}
            variant="contained"
          >
            {dict.errorMessages.returnToHomepage}
          </Button>
        </ErrorHandler>
      </SuspenseWithLoader>
    );
  }

  if (!user) {
    return (
      <SuspenseWithLoader>
        <ErrorHandler messageKey="errorMessages.noUser" dict={dict}>
          <Button sx={{ marginTop: "8px" }} href="/sign-in" variant="contained">
            {dict.header.signIn}
          </Button>
        </ErrorHandler>
      </SuspenseWithLoader>
    );
  }

  if (user.url !== profileUrl) {
    return (
      <SuspenseWithLoader>
        <ErrorHandler messageKey="errorMessages.notAdmin" dict={dict}>
          <Button sx={{ marginTop: "8px" }} href="/" variant="contained">
            {dict.errorMessages.returnToHomepage}
          </Button>
        </ErrorHandler>
      </SuspenseWithLoader>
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
        {dict.fixtures.create}
      </Typography>

      <SuspenseWithLoader>
        <CreateFixtures
          participants={participants}
          tableId={tableId}
          dict={dict}
        />
      </SuspenseWithLoader>

      {!!upcomingFixtures.length && (
        <>
          <Typography
            fontWeight={500}
            variant="body1"
            textAlign="center"
            sx={{ padding: "24px 0 8px" }}
          >
            {dict.fixtures.label}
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
