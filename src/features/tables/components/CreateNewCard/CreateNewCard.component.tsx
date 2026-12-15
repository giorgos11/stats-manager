import {
  arrowBox,
  arrowIcon,
  card,
  cardContent,
  typeRow,
} from "@/features/tables/components/CreateNewCard/CreateNewCard.styles";
import { TTableType } from "@/types/tableType";

import { IRootDictionary } from "@/types/dictionary";
import TrendingFlatIcon from "@mui/icons-material/TrendingFlat";
import { Box, Card, Typography } from "@mui/material";
import Link from "next/link";
import { TableTypeIcon } from "@/features/tables/components/TableTypeIcon/TableTypeIcon.component";

interface ICreateNewCard {
  tableType: TTableType;
  dict: IRootDictionary;
}

export const CreateNewCard = async ({ tableType, dict }: ICreateNewCard) => {
  const textMap = {
    football: dict.tablesInfo.createNew,
    basketball: dict.tablesInfo.createNew,
    volley: dict.tablesInfo.createNew,
    tennis: dict.tablesInfo.createNew,
    custom: dict.tablesInfo.createCustom,
  };

  const text = textMap[tableType];

  return (
    <Link href={`/create?type=${tableType}`}>
      <Card sx={card}>
        <Box sx={cardContent}>
          <Box sx={typeRow}>
            <TableTypeIcon type={tableType} />
            <Typography>
              {dict.supportedTypes[tableType]}: {text}
            </Typography>
          </Box>

          <Box sx={arrowBox}>
            <TrendingFlatIcon sx={arrowIcon} />
          </Box>
        </Box>
      </Card>
    </Link>
  );
};
