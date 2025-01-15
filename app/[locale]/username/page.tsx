import { ErrorHandler } from "@/app/components/ErrorHandler/ErrorHandler.component";
import { Username } from "@/app/components/Username/Username.component.client";
import { getUserByClerkID } from "@/utils/auth";
import { Box, Button } from "@mui/material";
import { getTranslations } from "next-intl/server";

const UsernamePage = async () => {
  const user = await getUserByClerkID();
  const t = await getTranslations();

  if (user?.username) {
    <ErrorHandler messageKey="errorMessages.hasUsername">
      <Button sx={{ marginTop: "8px" }} href="/" variant="contained">
        {t("errorMessages.returnToHomepage")}
      </Button>
    </ErrorHandler>;
  }

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
      }}
    >
      <Username />
    </Box>
  );
};

export default UsernamePage;
