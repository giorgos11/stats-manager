import { TTableType } from "@/types/tableType";

import TrendingFlatIcon from "@mui/icons-material/TrendingFlat";
import { Box, Card, Typography } from "@mui/material";
import { getTranslations } from "next-intl/server";
import Link from "next/link";
import { TableTypeIcon } from "../TableTypeIcon/TableTypeIcon.component";

interface ICreateNewCard {
  tableType: TTableType;
}

export const CreateNewCard = async ({ tableType }: ICreateNewCard) => {
  const t = await getTranslations();

  const textMap = {
    football: t("tablesInfo.createNew"),
    basketball: t("tablesInfo.createNew"),
    volley: t("tablesInfo.createNew"),
    tennis: t("tablesInfo.createNew"),
    custom: t("tablesInfo.createCustom"),
  };

  const text = textMap[tableType];

  return (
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
            {t(`supportedTypes.${tableType}`)}: {text}
          </Typography>
        </Box>
        <Link href={`/create?type=${tableType}`}>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <TrendingFlatIcon sx={{ width: "16px", height: "16px" }} />
          </Box>
        </Link>
      </Box>
    </Card>
  );
};
