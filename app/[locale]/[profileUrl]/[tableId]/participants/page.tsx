import { AccessDenied } from "@/app/components/AccessDenied/AccessDenied.component";
import { AddParticipants } from "@/app/components/AddParticipants/AddParticipants.component.client";
import { p18 } from "@/constants/css";
import { getUserByClerkID } from "@/utils/auth";
import { getAllTables, getUserTables } from "@/utils/tables";

import { Box, Typography } from "@mui/material";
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

  if (!userTable || !user) {
    return <AccessDenied />;
  }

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
        {t("participants.title")}
      </Typography>
      <AddParticipants tableId={tableId} user={user} />
    </Box>
  );
}
