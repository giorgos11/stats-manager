import {
  container,
  errorButton,
  title,
} from "@/app/[lang]/[profileUrl]/[tableId]/participants/participants.page.styles";
import { getDictionary, TLocale } from "@/app/[lang]/dictionaries";
import { AddParticipants } from "@/app/components/AddParticipants/AddParticipants.component.client";
import { ErrorHandler } from "@/app/components/ErrorHandler/ErrorHandler.component";
import { SuspenseWithLoader } from "@/app/components/SuspenseWithLoader/SuspenseWithLoader.component";
import { getUserByClerkID } from "@/utils/auth";
import { getUserTables } from "@/utils/tables";

import { Box, Button, Typography } from "@mui/material";

interface IParticipants {
  params: Promise<{ profileUrl: string; tableId: string; lang: TLocale }>;
}

export default async function Participants({ params }: IParticipants) {
  const { tableId, profileUrl, lang } = await params;
  const userTables = await getUserTables();
  const dict = await getDictionary(lang);
  const user = await getUserByClerkID();

  const userTable = userTables.find((table) => table.id === tableId);

  if (!user)
    return (
      <SuspenseWithLoader>
        <ErrorHandler message={dict.errorMessages.noUser}>
          <Button sx={errorButton} href="/sign-in" variant="contained">
            {dict.header.signIn}
          </Button>
        </ErrorHandler>
      </SuspenseWithLoader>
    );

  if (!userTable) {
    return (
      <SuspenseWithLoader>
        <ErrorHandler message={dict.errorMessages.noTable}>
          <Button
            sx={errorButton}
            href={`/${profileUrl}`}
            variant="contained"
          >
            {dict.errorMessages.return}
          </Button>
        </ErrorHandler>
      </SuspenseWithLoader>
    );
  }

  if (user.url !== profileUrl && user.username !== profileUrl)
    return (
      <SuspenseWithLoader>
        <ErrorHandler message={dict.errorMessages.notAdmin}>
          <Button sx={errorButton} href="/" variant="contained">
            {dict.errorMessages.returnToHomepage}
          </Button>
        </ErrorHandler>
      </SuspenseWithLoader>
    );

  return (
    <Box sx={container}>
      <Typography variant="body1" sx={title}>
        {dict.participants.title}
      </Typography>
      <SuspenseWithLoader>
        <AddParticipants tableId={tableId} user={user} />
      </SuspenseWithLoader>
    </Box>
  );
}
