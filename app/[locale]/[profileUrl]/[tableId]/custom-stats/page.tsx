import { AddCustomStats } from "@/app/components/AddCustomStats/AddCustomStats.component";
import { p18 } from "@/constants/css";
import { getUserByClerkID } from "@/utils/auth";
import { getTableById } from "@/utils/tables";
import { Box, Typography } from "@mui/material";
import { getTranslations } from "next-intl/server";

interface ICustomStats {
  params: Promise<{ profileUrl: string; tableId: string }>;
}

export default async function CustomStats({ params }: ICustomStats) {
  const { tableId, profileUrl } = await params;

  const table = await getTableById({ tableId });

  if (!table) return <>TODO no table found</>;

  if (table?.type !== "custom")
    return <>TODO build a non custom table component</>;

  const t = await getTranslations();
  const user = await getUserByClerkID();

  if (!user) return <>TODO no user found</>;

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
