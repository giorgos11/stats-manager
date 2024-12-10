import { p16, p18 } from "@/constants/css";
import { TTableType } from "@/types/tableType";
import { getProfileTables } from "@/utils/tables";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import EventIcon from "@mui/icons-material/Event";
import { Box, Button, Card, Typography } from "@mui/material";
import { getTranslations } from "next-intl/server";
import { TableTypeIcon } from "../TableTypeIcon/TableTypeIcon.component";

interface IProfileTables {
  profileUrl: string;
}

export const ProfileTables = async ({ profileUrl }: IProfileTables) => {
  const t = await getTranslations();
  const tables = await getProfileTables({ profileUrl });

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        paddingY: "16px",
      }}
    >
      {tables.map((table) => (
        <Card
          key={table.id}
          sx={{
            width: "360px",
            padding: "8px",
            position: "relative",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <TableTypeIcon type={table.type as TTableType} />
            <Typography
              fontSize={p18}
              fontWeight="500"
              sx={{ textDecoration: "underline" }}
            >
              {t(`supportedTypes.${table.type}`)}
            </Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <EmojiEventsIcon />
            <Typography fontSize={p16}>{table.name}</Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <EventIcon />
            <Typography fontSize={p16}>{table.season}</Typography>
          </Box>

          <Button
            sx={{ marginTop: "8px" }}
            href={`/${profileUrl}/${table.id}`}
            variant="contained"
            fullWidth
          >
            {t("viewDetails")}
          </Button>
        </Card>
      ))}
    </Box>
  );
};
