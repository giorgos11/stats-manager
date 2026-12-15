import { icon } from "@/features/tables/components/TableTypeIcon/TableTypeIcon.styles";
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
  football: <SportsSoccerIcon sx={icon} />,
  basketball: <SportsBasketballIcon sx={icon} />,
  volley: <SportsVolleyballIcon sx={icon} />,
  tennis: <SportsTennisIcon sx={icon} />,
  custom: <QueryStatsIcon sx={icon} />,
};

export const TableTypeIcon = ({ type }: ITableTypeIcon) => {
  return iconMap[type];
};
