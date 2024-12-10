import { Box } from "@mui/material";

interface ITableView {
  params: Promise<{ profileUrl: string; tableId: string }>;
}

export default async function TableView({ params }: ITableView) {
  const { profileUrl, tableId } = await params;
  // const tables = getTableAndGroupedTablesById({tableId});

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        alignItems: "center",
      }}
    >
      {profileUrl}, {tableId}
    </Box>
  );
}
