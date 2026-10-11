import { panelHeader } from "@/app/components/HomePage/HomePage.styles";
import { mockStandingsColumns, mockStandingsRows } from "@/app/components/HomePage/mockStandings.data";
import { PrefixedLeagueTableDataGrid } from "@/app/components/PrefixedLeagueTable/PrefixedLeagueTableDataGrid.component.client";
import { container as tableContainer } from "@/app/components/PrefixedLeagueTable/PrefixedLeagueTable.styles";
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
        : columnLabels[column.accessorKey as keyof IFootball] ?? column.header,
  }));

  return (
    <Box
      sx={{
        bgcolor: "background.paper",
        borderRadius: 2,
        border: 1,
        borderColor: "divider",
        p: 2.5,
        minWidth: 0,
      }}
    >
      <Box sx={panelHeader}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <TableChartOutlinedIcon color="primary" fontSize="small" />
          <Typography variant="body2" sx={{ fontWeight: 700 }}>
            {preview.standings}
          </Typography>
        </Box>
        <Typography variant="caption" color="text.disabled">
          {preview.updatedAgo}
        </Typography>
      </Box>
      <Box sx={tableContainer}>
        <PrefixedLeagueTableDataGrid
          rows={mockStandingsRows}
          columns={columns}
          defaultSortField="pts"
        />
      </Box>
    </Box>
  );
};
