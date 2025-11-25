"use client";

import { DataGrid, GridColDef, GridRowsProp } from "@mui/x-data-grid";

interface IPrefixedLeagueTableDataGrid {
  rows: GridRowsProp;
  columns: GridColDef[];
  defaultSortField: string;
}

export const PrefixedLeagueTableDataGrid = ({
  rows,
  columns,
  defaultSortField,
}: IPrefixedLeagueTableDataGrid) => {
  return (
    <DataGrid
      rows={rows}
      columns={columns}
      initialState={{
        sorting: {
          sortModel: [{ field: defaultSortField, sort: "desc" }],
        },
      }}
    />
  );
};

