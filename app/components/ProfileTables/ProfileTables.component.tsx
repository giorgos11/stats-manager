import { getProfileTables } from "@/utils/tables";
import { Box } from "@mui/material";
import { Fragment } from "react";
import { TableCard } from "../TableCard/TableCard.component";

interface IProfileTables {
  profileUrl: string;
}

export const ProfileTables = async ({ profileUrl }: IProfileTables) => {
  const tables = await getProfileTables({ profileUrl });

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        paddingY: "16px",
      }}
    >
      {tables.map((table) => (
        <Fragment key={table.id}>
          <TableCard table={table} profileUrl={profileUrl} />
        </Fragment>
      ))}
    </Box>
  );
};
