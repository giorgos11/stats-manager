import {
  dictionaryCodes,
  getDictionary,
  TLocale,
} from "@/app/[lang]/dictionaries";
import { AddParticipants } from "@/app/components/AddParticipants/AddParticipants.component.client";
import { ErrorHandler } from "@/app/components/ErrorHandler/ErrorHandler.component";
import { SnackbarProvider } from "@/app/components/Snackbars/SnackbarProvider.context.client";
import { SuspenseWithLoader } from "@/app/components/SuspenseWithLoader/SuspenseWithLoader.component";
import { getUserByClerkID } from "@/utils/auth";
import { getAllTables, getUserTables } from "@/utils/tables";

import { Box, Button, Typography } from "@mui/material";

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
        <ErrorHandler messageKey="errorMessages.noUser" dict={dict}>
          <Button sx={{ marginTop: "8px" }} href="/sign-in" variant="contained">
            {dict.header.signIn}
          </Button>
        </ErrorHandler>
      </SuspenseWithLoader>
    );

  if (!userTable) {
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

  if (user.url !== profileUrl)
    return (
      <SuspenseWithLoader>
        <ErrorHandler messageKey="errorMessages.notAdmin" dict={dict}>
          <Button sx={{ marginTop: "8px" }} href="/" variant="contained">
            {dict.errorMessages.returnToHomepage}
          </Button>
        </ErrorHandler>
      </SuspenseWithLoader>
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
        {dict.participants.title}
      </Typography>
      <SnackbarProvider>
        <SuspenseWithLoader>
          <AddParticipants tableId={tableId} user={user} />
        </SuspenseWithLoader>
      </SnackbarProvider>
    </Box>
  );
}
