import { AddParticipants } from "@/app/components/AddParticipants/AddParticipants.component.client";
import { ErrorHandler } from "@/app/components/ErrorHandler/ErrorHandler.component";
import { SnackbarProvider } from "@/app/components/Snackbars/SnackbarProvider.context.client";
import { getUserByClerkID } from "@/utils/auth";
import { getAllTables, getUserTables } from "@/utils/tables";

import { Box, Button, Typography } from "@mui/material";
import { getTranslations } from "next-intl/server";

export async function generateStaticParams() {
  const tables = await getAllTables();
  return tables.map((table) => ({ tableId: table.id }));
}

interface IParticipants {
  params: Promise<{ profileUrl: string; tableId: string }>;
}

export default async function Participants({ params }: IParticipants) {
  const { tableId, profileUrl } = await params;
  const userTables = await getUserTables();
  const t = await getTranslations();
  const user = await getUserByClerkID();

  const userTable = userTables.find((table) => table.id === tableId);

  if (!user)
    return (
      <ErrorHandler messageKey="errorMessages.noUser">
        <Button sx={{ marginTop: "8px" }} href="/sign-in" variant="contained">
          {t("header.signIn")}
        </Button>
      </ErrorHandler>
    );

  if (!userTable) {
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

  if (user.url !== profileUrl)
    return (
      <ErrorHandler messageKey="errorMessages.notAdmin">
        <Button sx={{ marginTop: "8px" }} href="/" variant="contained">
          {t("errorMessages.returnToHomepage")}
        </Button>{" "}
      </ErrorHandler>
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
        {t("participants.title")}
      </Typography>
      <SnackbarProvider>
        <AddParticipants tableId={tableId} user={user} />
      </SnackbarProvider>
    </Box>
  );
}
