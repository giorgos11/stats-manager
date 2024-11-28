import { Box, Card, Typography } from "@mui/material";
import { getTranslations } from "next-intl/server";
import { CreateNewCard } from "./components/CreateNewCard/CreateNewCard";

export default async function Home() {
  const t = await getTranslations();

  return (
    <Box
      sx={{
        padding: "16px",
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        alignItems: "center",
      }}
    >
      <Typography variant="h1" fontSize="24px" padding="16px">
        {t("siteName")}
      </Typography>
      <Card
        sx={{
          width: "360px",
          padding: "8px",
        }}
      >
        <Typography variant="h2" fontSize="16px">
          {t.rich("tablesInfo.infoTexts.fixedTables.card", {
            important: (chunks) => <b>{chunks}</b>,
          })}
        </Typography>
      </Card>
      <Card
        sx={{
          width: "360px",
          padding: "8px",
        }}
      >
        <Typography variant="h2" fontSize="16px">
          {t.rich("tablesInfo.infoTexts.customTables.card", {
            important: (chunks) => <b>{chunks}</b>,
          })}
        </Typography>
      </Card>

      <Typography fontSize="20px" marginTop="16px">
        {t("tablesInfo.infoTexts.fixedTables.label")}
      </Typography>

      <CreateNewCard tableType="football" />
      <CreateNewCard tableType="basketball" />
      <CreateNewCard tableType="volley" />
      <CreateNewCard tableType="tennis" />

      <Typography fontSize="20px" marginTop="16px">
        {t("tablesInfo.infoTexts.customTables.label")}
      </Typography>
      <CreateNewCard tableType="custom" />
    </Box>
  );
}
