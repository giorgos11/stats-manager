import { TableCard } from "@/app/components/TableCard/TableCard.component";
import { IRootDictionary } from "@/types/dictionary";
import { getProfileTables } from "@/utils/tables";
import { Box } from "@mui/material";
import Image from "next/image";
import athlopolisImage from "./athlopolis.jpg";

interface IProfileTables {
  profileUrl: string;
  dict: IRootDictionary;
}

export const ProfileTables = async ({ profileUrl, dict }: IProfileTables) => {
  const tables = await getProfileTables({ profileUrl });

  const isAthlopolis = profileUrl === "athlopolis";

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "16px",
      }}
    >
      {tables.map((table) => (
        <Box
          key={table.id}
          sx={{
            position: "relative",
            height: isAthlopolis ? "480px" : "unset",
          }}
        >
          <TableCard table={table} profileUrl={profileUrl} dict={dict} />
          {isAthlopolis && (
            <Image
              src={athlopolisImage}
              alt="athlopolis"
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                zIndex: -1,
                borderRadius: "8px",
              }}
              width={360}
            />
          )}
        </Box>
      ))}
    </Box>
  );
};
