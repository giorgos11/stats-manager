import {
  standingsPanel,
  standingsPanelHeader,
  standingsTableWrap,
} from "@/features/marketing/components/HomePage/HomePreviewStandings/HomePreviewStandings.styles";
import {
  mockStandingsColumns,
  mockStandingsRows,
} from "@/features/marketing/components/HomePage/HomePreviewStandings/mockStandings.data";
import { panelHeader } from "@/features/marketing/components/HomePage/home.shared.styles";
import { container as tableContainer } from "@/features/standings/components/PrefixedLeagueTable/PrefixedLeagueTable.styles";
import { PrefixedLeagueTableDataGrid } from "@/features/standings/components/PrefixedLeagueTable/PrefixedLeagueTableDataGrid.component.client";
import { IFootball, IHomePreview } from "@/types/dictionary";
import TableChartOutlinedIcon from "@mui/icons-material/TableChartOutlined";
import { Box, Typography } from "@mui/material";

interface IHomePreviewStandings {
  preview: IHomePreview;
  columnLabels: IFootball;
}

export const HomePreviewStandings = ({
  preview,
  columnLabels,
}: IHomePreviewStandings) => {
  const columns = mockStandingsColumns.map((column) => ({
    ...column,
    header:
      column.accessorKey === "participant"
        ? ""
        : (columnLabels[column.accessorKey as keyof IFootball] ??
          column.header),
  }));

  return (
    <Box sx={standingsPanel}>
      <Box sx={{ ...panelHeader, ...standingsPanelHeader }}>
        <Box
          sx={{ display: "flex", alignItems: "center", gap: 1, minWidth: 0 }}
        >
          <TableChartOutlinedIcon color="primary" fontSize="small" />
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 700 }}>
              {preview.standings}
            </Typography>
            <Typography variant="caption" color="text.disabled">
              {preview.updatedAgo}
            </Typography>
          </Box>
        </Box>
      </Box>
      <Box sx={{ ...tableContainer, ...standingsTableWrap }}>
        <PrefixedLeagueTableDataGrid
          rows={mockStandingsRows}
          columns={columns}
          defaultSortField="pts"
        />
      </Box>
    </Box>
  );
};
