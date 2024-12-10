import { TTableType } from "@/types/tableType";
import QueryStatsIcon from "@mui/icons-material/QueryStats";
import SportsBasketballIcon from "@mui/icons-material/SportsBasketball";
import SportsSoccerIcon from "@mui/icons-material/SportsSoccer";
import SportsTennisIcon from "@mui/icons-material/SportsTennis";
import SportsVolleyballIcon from "@mui/icons-material/SportsVolleyball";

interface ITableTypeIcon {
  type: TTableType;
}

export const iconMap = {
  football: <SportsSoccerIcon sx={{ width: "24px", height: "24px" }} />,
  basketball: <SportsBasketballIcon sx={{ width: "24px", height: "24px" }} />,
  volley: <SportsVolleyballIcon sx={{ width: "24px", height: "24px" }} />,
  tennis: <SportsTennisIcon sx={{ width: "24px", height: "24px" }} />,
  custom: <QueryStatsIcon sx={{ width: "24px", height: "24px" }} />,
};

export const TableTypeIcon = ({ type }: ITableTypeIcon) => {
  return iconMap[type];
};
