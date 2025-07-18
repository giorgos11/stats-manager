import { IRootDictionary } from "@/types/dictionary";
import { getProfileTables } from "@/utils/tables";
import { Box } from "@mui/material";
import { Fragment } from "react";
import { TableCard } from "../TableCard/TableCard.component";

interface IProfileTables {
  profileUrl: string;
  dict: IRootDictionary;
}

export const ProfileTables = async ({ profileUrl, dict }: IProfileTables) => {
  const tables = await getProfileTables({ profileUrl });

  console.log("tables", tables);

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
          <TableCard table={table} profileUrl={profileUrl} dict={dict} />
        </Fragment>
      ))}
    </Box>
  );
};
