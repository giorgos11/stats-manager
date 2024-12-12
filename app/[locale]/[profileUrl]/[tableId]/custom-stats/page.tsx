import { AddCustomStats } from "@/app/components/AddCustomStats/AddCustomStats.component";
import { p18 } from "@/constants/css";
import { getUserByClerkID } from "@/utils/auth";
import { getParticipantsByTableId } from "@/utils/participants";
import { Box, Typography } from "@mui/material";
import { getTranslations } from "next-intl/server";

interface ICustomStats {
  params: Promise<{ tableId: string }>;
}

export default async function CustomStats({ params }: ICustomStats) {
  const { tableId } = await params;
  const participants = await getParticipantsByTableId({ tableId });
  const t = await getTranslations();
  const user = await getUserByClerkID();

  if (!tableId || !user) return null;
  if (participants) console.log("should work");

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
