import {
  athlopolisImage,
  container,
  tableWrapper,
} from "@/app/components/ProfileTables/ProfileTables.styles";
import { TableCard } from "@/app/components/TableCard/TableCard.component";
import { IRootDictionary } from "@/types/dictionary";
import { getProfileTables } from "@/utils/tables";
import { Box } from "@mui/material";
import Image from "next/image";
import athlopolisImageSrc from "./athlopolis.jpg";

interface IProfileTables {
  profileUrl: string;
  dict: IRootDictionary;
}

export const ProfileTables = async ({ profileUrl, dict }: IProfileTables) => {
  const tables = await getProfileTables({ profileUrl });

  const isAthlopolis = profileUrl === "athlopolis";

  return (
    <Box sx={container}>
      {tables.map((table) => (
        <Box
          key={table.id}
          sx={{
            ...tableWrapper,
            height: isAthlopolis ? "480px" : "unset",
          }}
        >
          <TableCard table={table} profileUrl={profileUrl} dict={dict} />
          {isAthlopolis && (
            <Image
              src={athlopolisImageSrc}
              alt="athlopolis"
              style={athlopolisImage}
              width={360}
            />
          )}
        </Box>
      ))}
    </Box>
  );
};
