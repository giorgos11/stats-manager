import {
  container,
  tableWrapper,
} from "@/app/components/ProfileTables/ProfileTables.styles";
import { TableCard } from "@/app/components/TableCard/TableCard.component";
import { IRootDictionary } from "@/types/dictionary";
import { getProfileTables } from "@/utils/tables";
import { Box } from "@mui/material";

interface IProfileTables {
  profileUrl: string;
  dict: IRootDictionary;
}

export const ProfileTables = async ({ profileUrl, dict }: IProfileTables) => {
  const tables = await getProfileTables({ profileUrl });

  return (
    <Box sx={container}>
      {tables.map((table) => (
        <Box key={table.id} sx={tableWrapper}>
          <TableCard table={table} profileUrl={profileUrl} dict={dict} />
        </Box>
      ))}
    </Box>
  );
};
