import { Actions } from "@/app/components/Actions/Actions.component.client";
import { TableTypeIcon } from "@/app/components/TableTypeIcon/TableTypeIcon.component";
import { IRootDictionary } from "@/types/dictionary";
import { TTableType } from "@/types/tableType";
import { getIsAdmin } from "@/utils/users";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import EventIcon from "@mui/icons-material/Event";
import { Box, Button, Card, Typography } from "@mui/material";
import { Tables } from "@prisma/client";
import Link from "next/link";

interface ITableCard {
  table: Tables;
  profileUrl: string;
  dict: IRootDictionary;
}

export const TableCard = async ({ table, profileUrl, dict }: ITableCard) => {
  const isAdmin = await getIsAdmin(profileUrl);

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
          sx={{
            fontWeight: "500",
            textDecoration: "underline",
          }}
        >
          {dict.supportedTypes[table.type as TTableType]}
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
      <Link href={`/${profileUrl}/${table.id}`}>
        <Button sx={{ marginTop: "8px" }} variant="contained" fullWidth>
          {dict.viewDetails}
        </Button>
      </Link>
    </Card>
  );
};
