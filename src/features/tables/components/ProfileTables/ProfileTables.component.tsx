import {
  container,
  tableWrapper,
} from "@/features/tables/components/ProfileTables/ProfileTables.styles";
import { TableCard } from "@/features/tables/components/TableCard/TableCard.component";
import { IRootDictionary } from "@/types/dictionary";
import { getProfileTables } from "@/lib/tables";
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
