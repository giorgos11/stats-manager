import { h1FontSize, p16 } from "@/constants/css";
import { Box, Card, Typography } from "@mui/material";
import { getTranslations } from "next-intl/server";
import { CreateNewOptions } from "../components/CreateNewOptions/CreateNewOptions.component";

export default async function Home() {
  const t = await getTranslations();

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
        variant="h1"
        fontSize={h1FontSize}
        paddingTop="16px"
        fontWeight="600"
      >
        {t("siteName")}
      </Typography>
      <Card
        sx={{
          width: "360px",
          padding: "8px",
        }}
      >
        <Typography fontSize={p16}>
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
        <Typography fontSize={p16}>
          {t.rich("tablesInfo.infoTexts.customTables.card", {
            important: (chunks) => <b>{chunks}</b>,
          })}
        </Typography>
      </Card>
      <CreateNewOptions />
    </Box>
  );
}
