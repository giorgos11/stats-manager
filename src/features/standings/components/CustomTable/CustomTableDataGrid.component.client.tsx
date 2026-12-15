"use client";

import { TRow, updateStats } from "@/app/actions/updateTable";
import { DataGrid, GridColDef, GridRowsProp } from "@mui/x-data-grid";

interface ICustomTableDataGrid {
  rows: GridRowsProp;
  columns: GridColDef[];
  defaultSortField: string;
}

export const CustomTableDataGrid = ({
  rows,
  columns,
  defaultSortField,
}: ICustomTableDataGrid) => {
  return (
    <DataGrid
      rows={rows as TRow[]}
      columns={columns}
      processRowUpdate={updateStats}
      initialState={{
        sorting: {
          sortModel: [{ field: defaultSortField, sort: "desc" }],
        },
      }}
    />
  );
};
