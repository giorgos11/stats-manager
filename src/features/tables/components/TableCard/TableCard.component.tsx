import {
  actionsBox,
  card,
  row,
  typeName,
  viewButton,
} from "@/features/tables/components/TableCard/TableCard.styles";
import { Actions } from "@/features/tables/components/Actions/Actions.component.client";
import { TableTypeIcon } from "@/features/tables/components/TableTypeIcon/TableTypeIcon.component";
import { IRootDictionary } from "@/types/dictionary";
import { TTableType } from "@/types/tableType";
import { getIsAdmin } from "@/lib/users";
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
    <Card sx={card}>
      <Box sx={row}>
        <TableTypeIcon type={table.type as TTableType} />
        <Typography variant="body1" sx={typeName}>
          {dict.supportedTypes[table.type as TTableType]}
        </Typography>
        <Box sx={actionsBox}>
          <Actions table={table} isAdmin={isAdmin} />
        </Box>
      </Box>
      <Box sx={row}>
        <EmojiEventsIcon />
        <Typography variant="body2">{table.name}</Typography>
      </Box>
      <Box sx={row}>
        <EventIcon />
        <Typography variant="body2">{table.season}</Typography>
      </Box>
      <Link href={`/${profileUrl}/${table.id}`}>
        <Button sx={viewButton} variant="contained" fullWidth>
          {dict.viewDetails}
        </Button>
      </Link>
    </Card>
  );
};
