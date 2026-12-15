"use client";

import { gridContainer } from "@/features/standings/components/PrefixedLeagueTable/PrefixedLeagueTableDataGrid.styles";
import {
  TLeagueTableColumn,
  TLeagueTableRow,
} from "@/features/standings/components/PrefixedLeagueTable/PrefixedLeagueTable.types";
import { Box } from "@mui/material";
import {
  MaterialReactTable,
  MRT_ColumnDef,
  useMaterialReactTable,
} from "material-react-table";

interface IPrefixedLeagueTableDataGrid {
  rows: TLeagueTableRow[];
  columns: TLeagueTableColumn[];
  defaultSortField: string;
}

export const PrefixedLeagueTableDataGrid = ({
  rows,
  columns,
  defaultSortField,
}: IPrefixedLeagueTableDataGrid) => {
  const table = useMaterialReactTable({
    columns: columns as MRT_ColumnDef<TLeagueTableRow>[],
    data: rows,
    getRowId: (row) => String(row.id),
    enablePagination: false,
    enableTopToolbar: false,
    enableBottomToolbar: false,
    enableColumnActions: false,
    enableColumnFilters: false,
    enableDensityToggle: false,
    enableFullScreenToggle: false,
    enableHiding: false,
    initialState: {
      sorting: [{ id: defaultSortField, desc: true }],
      columnPinning: { left: ["participant"], right: ["pts"] },
    },
  });

  return (
    <Box sx={gridContainer}>
      <MaterialReactTable table={table} />
    </Box>
  );
};
