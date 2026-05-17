import { TTableType } from "@/types/tableType";

import { IRootDictionary } from "@/types/dictionary";
import TrendingFlatIcon from "@mui/icons-material/TrendingFlat";
import { Box, Card, Typography } from "@mui/material";
import Link from "next/link";
import { TableTypeIcon } from "@/app/components/TableTypeIcon/TableTypeIcon.component";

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
      <Card
        sx={{
          width: "360px",
          padding: "8px",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            justifyContent: "space-between",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <TableTypeIcon type={tableType} />
            <Typography>
              {dict.supportedTypes[tableType]}: {text}
            </Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center" }}>
            <TrendingFlatIcon sx={{ width: "16px", height: "16px" }} />
          </Box>
        </Box>
      </Card>
    </Link>
  );
};
