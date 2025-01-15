import { TTableType } from "@/types/tableType";
import { getUserByClerkID } from "@/utils/auth";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import EventIcon from "@mui/icons-material/Event";
import { Box, Button, Card, Typography } from "@mui/material";
import { Tables } from "@prisma/client";
import { getTranslations } from "next-intl/server";
import { Actions } from "../Actions/Actions.component.client";
import { TableTypeIcon } from "../TableTypeIcon/TableTypeIcon.component";

interface ITableCard {
  table: Tables;
  profileUrl: string;
}

export const TableCard = async ({ table, profileUrl }: ITableCard) => {
  const t = await getTranslations();
  const user = await getUserByClerkID();
  const isAdmin = user?.url === profileUrl;

  return (
    <Card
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
          variant="body1"
          fontWeight="500"
          sx={{ textDecoration: "underline" }}
        >
          {t(`supportedTypes.${table.type}`)}
        </Typography>
        <Box sx={{ marginLeft: "auto" }}>
          <Actions table={table} isAdmin={isAdmin} />
        </Box>
      </Box>
      <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <EmojiEventsIcon />
        <Typography variant="body2">{table.name}</Typography>
      </Box>
      <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <EventIcon />
        <Typography variant="body2">{table.season}</Typography>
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
  );
};
