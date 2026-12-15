import {
  container,
  errorButton,
  title,
} from "@/app/[lang]/[profileUrl]/[tableId]/fixtures/fixtures.page.styles";
import { getDictionary, TLocale } from "@/app/[lang]/dictionaries";
import { CreateFixtures } from "@/features/fixtures/components/CreateFixtures/CreateFixtures.component.client";
import { ErrorHandler } from "@/components/ErrorHandler/ErrorHandler.component";
import { SuspenseWithLoader } from "@/components/SuspenseWithLoader/SuspenseWithLoader.component";
import { UpcomingFixtures } from "@/features/fixtures/components/UpcomingFixtures/UpcomingFixtures.component";
import { getUserByClerkID } from "@/services/auth";
import { getFixturesByTableId } from "@/lib/fixtures";
import { getParticipantsByTableId } from "@/lib/participants";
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
          <Button sx={errorButton} href={`/${profileUrl}`} variant="contained">
            {dict.errorMessages.return}
          </Button>
        </ErrorHandler>
      </SuspenseWithLoader>
    );
  }

  if (!user) {
    return (
      <SuspenseWithLoader>
        <ErrorHandler message={dict.errorMessages.noUser}>
          <Button sx={errorButton} href="/sign-in" variant="contained">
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
          <Button sx={errorButton} href="/" variant="contained">
            {dict.errorMessages.returnToHomepage}
          </Button>
        </ErrorHandler>
      </SuspenseWithLoader>
    );
  }

  const participants = await getParticipantsByTableId({ tableId });
  const fixtures = await getFixturesByTableId({ tableId });

  return (
    <Box sx={container}>
      <Typography variant="body1" sx={title}>
        {dict.fixtures.create}
      </Typography>
      <SuspenseWithLoader>
        <CreateFixtures
          fixtures={fixtures}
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
