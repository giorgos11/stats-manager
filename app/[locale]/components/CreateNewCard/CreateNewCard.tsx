import { TTableTape } from "@/types/tableType";
import QueryStatsIcon from "@mui/icons-material/QueryStats";
import SportsBasketballIcon from "@mui/icons-material/SportsBasketball";
import SportsSoccerIcon from "@mui/icons-material/SportsSoccer";
import SportsTennisIcon from "@mui/icons-material/SportsTennis";
import SportsVolleyballIcon from "@mui/icons-material/SportsVolleyball";
import TrendingFlatIcon from "@mui/icons-material/TrendingFlat";
import { Box, Card, Link, Typography } from "@mui/material";
import { getTranslations } from "next-intl/server";

interface ICreateNewCard {
  tableType: TTableTape;
}

export const CreateNewCard = async ({ tableType }: ICreateNewCard) => {
  const t = await getTranslations();

  const iconMap = {
    football: <SportsSoccerIcon sx={{ width: "24px", height: "24px" }} />,
    basketball: <SportsBasketballIcon sx={{ width: "24px", height: "24px" }} />,
    volley: <SportsVolleyballIcon sx={{ width: "24px", height: "24px" }} />,
    tennis: <SportsTennisIcon sx={{ width: "24px", height: "24px" }} />,
    custom: <QueryStatsIcon sx={{ width: "24px", height: "24px" }} />,
  };

  const textMap = {
    football: t("tablesInfo.createNew"),
    basketball: t("tablesInfo.createNew"),
    volley: t("tablesInfo.createNew"),
    tennis: t("tablesInfo.createNew"),
    custom: t("tablesInfo.createCustom"),
  };

  const icon = iconMap[tableType];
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
          {icon}
          <Typography>
            {t(`supportedTables.${tableType}`)}: {text}
          </Typography>
        </Box>
        <Link
          href={`/create/${tableType}`}
          sx={{ display: "flex", alignItems: "center" }}
        >
          <TrendingFlatIcon sx={{ width: "16px", height: "16px" }} />
        </Link>
      </Box>
    </Card>
  );
};
