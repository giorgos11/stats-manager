import { getDictionary, TLocale } from "@/app/[lang]/dictionaries";
import { CreateFixtures } from "@/app/components/CreateFixtures/CreateFixtures.component.client";
import { ErrorHandler } from "@/app/components/ErrorHandler/ErrorHandler.component";
import { SuspenseWithLoader } from "@/app/components/SuspenseWithLoader/SuspenseWithLoader.component";
import { TournamentFormatOptions } from "@/app/components/TournamentFormatOptions/TournamentFormatOptions.component.clent";
import { UpcomingFixtures } from "@/app/components/UpcomingFixtures/UpcomingFixtures.component";
import { getUserByClerkID } from "@/utils/auth";
import { getParticipantsByTableId } from "@/utils/participants";
import { Box, Button, Typography } from "@mui/material";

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
        <ErrorHandler message={dict.errorMessages.noTable}>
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
        <ErrorHandler message={dict.errorMessages.noUser}>
          <Button sx={{ marginTop: "8px" }} href="/sign-in" variant="contained">
            {dict.header.signIn}
          </Button>
        </ErrorHandler>
      </SuspenseWithLoader>
    );
  }

  if (user.url !== profileUrl && user.username !== profileUrl) {
    return (
      <SuspenseWithLoader>
        <ErrorHandler message={dict.errorMessages.notAdmin}>
          <Button sx={{ marginTop: "8px" }} href="/" variant="contained">
            {dict.errorMessages.returnToHomepage}
          </Button>
        </ErrorHandler>
      </SuspenseWithLoader>
    );
  }

  const participants = await getParticipantsByTableId({ tableId });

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
        variant="body1"
        sx={{
          fontWeight: 500,
          textAlign: "center",
          padding: "16px"
        }}>
        {dict.fixtures.create}
      </Typography>
      <SuspenseWithLoader>
        <TournamentFormatOptions />
      </SuspenseWithLoader>
      <SuspenseWithLoader>
        <CreateFixtures
          participants={participants}
          tableId={tableId}
          dict={dict}
        />
      </SuspenseWithLoader>
      <SuspenseWithLoader>
        <UpcomingFixtures
          participants={participants}
          tableId={tableId}
          dict={dict}
        />
      </SuspenseWithLoader>
    </Box>
  );
}
