import { AddCustomStats } from "@/app/components/AddCustomStats/AddCustomStats.component";
import { ErrorHandler } from "@/app/components/ErrorHandler/ErrorHandler.component";
import { SnackbarProvider } from "@/app/components/Snackbars/SnackbarProvider.context.client";
import { getUserByClerkID } from "@/utils/auth";
import { getTableById } from "@/utils/tables";
import { Box, Button, Typography } from "@mui/material";
import { getTranslations } from "next-intl/server";

interface ICustomStats {
  params: Promise<{ profileUrl: string; tableId: string }>;
}

export default async function CustomStats({ params }: ICustomStats) {
  const { tableId, profileUrl } = await params;
  const t = await getTranslations();

  const table = await getTableById({ tableId });

  if (!table)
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

  if (table?.type !== "custom")
    return (
      <ErrorHandler messageKey="errorMessages.notCustom">
        <Button
          sx={{ marginTop: "8px" }}
          href={`/${profileUrl}/${tableId}`}
          variant="contained"
        >
          {t("errorMessages.return")}
        </Button>
      </ErrorHandler>
    );

  const user = await getUserByClerkID();

  if (!user)
    return (
      <ErrorHandler messageKey="errorMessages.noUser">
        <Button sx={{ marginTop: "8px" }} href="/sign-in" variant="contained">
          {t("header.signIn")}
        </Button>
      </ErrorHandler>
    );

  if (user.url !== profileUrl)
    return (
      <ErrorHandler messageKey="errorMessages.notAdmin">
        <Button sx={{ marginTop: "8px" }} href="/" variant="contained">
          {t("errorMessages.returnToHomepage")}
        </Button>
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
        {t("stats.title")}
      </Typography>
      <SnackbarProvider>
        <AddCustomStats tableId={tableId} user={user} />
      </SnackbarProvider>
    </Box>
  );
}
