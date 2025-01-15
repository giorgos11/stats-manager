import { CreateFixtures } from "@/app/components/CreateFixtures/CreateFixtures.component.client";
import { ErrorHandler } from "@/app/components/ErrorHandler/ErrorHandler.component";
import { getUserByClerkID } from "@/utils/auth";
import { getParticipantsByTableId } from "@/utils/participants";
import { Box, Button, Typography } from "@mui/material";
import { getTranslations } from "next-intl/server";

interface IFixtures {
  params: Promise<{ profileUrl: string; tableId: string }>;
}

export default async function Fixtures({ params }: IFixtures) {
  const { tableId, profileUrl } = await params;

  const t = await getTranslations();
  const user = await getUserByClerkID();

  if (!tableId)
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
        </Button>{" "}
      </ErrorHandler>
    );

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
        fontWeight={500}
        variant="body1"
        textAlign="center"
        padding="16px"
      >
        {t("fixtures.create")}
      </Typography>
      <CreateFixtures participants={participants} tableId={tableId} />
    </Box>
  );
}
