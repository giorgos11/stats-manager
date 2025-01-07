import { CreateFixtures } from "@/app/components/CreateFixtures/CreateFixtures.component.client";
import { p18 } from "@/constants/css";
import { getUserByClerkID } from "@/utils/auth";
import { getParticipantsByTableId } from "@/utils/participants";
import { Box, Typography } from "@mui/material";
import { getTranslations } from "next-intl/server";

interface IFixtures {
  params: Promise<{ profileUrl: string; tableId: string }>;
}

export default async function Fixtures({ params }: IFixtures) {
  const { tableId, profileUrl } = await params;

  const t = await getTranslations();
  const user = await getUserByClerkID();

  if (!tableId || !user) return null;

  if (user.url !== profileUrl) return <>Non auth</>; //TODO build a non auth component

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
        fontSize={p18}
        textAlign="center"
        padding="16px"
      >
        {t("fixtures.create")}
      </Typography>
      <CreateFixtures participants={participants} tableId={tableId} />
    </Box>
  );
}
