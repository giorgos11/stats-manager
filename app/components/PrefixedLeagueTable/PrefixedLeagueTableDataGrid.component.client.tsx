"use client";

import {
  TLeagueTableColumn,
  TLeagueTableRow,
} from "@/app/components/PrefixedLeagueTable/PrefixedLeagueTable.types";
import { Box } from "@mui/material";
import { grey } from "@mui/material/colors";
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
    <Box
      sx={{
        mt: 1,
        border: "1px solid",
        borderColor: grey[700],
        borderRadius: 1,
      }}
    >
      <MaterialReactTable table={table} />
    </Box>
  );
};
