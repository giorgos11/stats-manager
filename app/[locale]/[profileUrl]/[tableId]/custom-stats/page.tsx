import { AddCustomStats } from "@/app/components/AddCustomStats/AddCustomStats.component";
import { p18 } from "@/constants/css";
import { getUserByClerkID } from "@/utils/auth";
import { Box, Typography } from "@mui/material";
import { getTranslations } from "next-intl/server";

interface ICustomStats {
  params: Promise<{ profileUrl: string; tableId: string }>;
}

export default async function CustomStats({ params }: ICustomStats) {
  const { tableId, profileUrl } = await params;

  const t = await getTranslations();
  const user = await getUserByClerkID();

  if (!tableId || !user) return null;

  if (user.url !== profileUrl) return <>Non auth</>; //TODO build a non auth component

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
        fontSize={p18}
        textAlign="center"
        padding="16px"
      >
        {t("stats.title")}
      </Typography>
      <AddCustomStats tableId={tableId} user={user} />
    </Box>
  );
}
