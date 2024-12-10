import { getUserByClerkID } from "@/utils/auth";
import { getProfileTables } from "@/utils/tables";

import { getUsers } from "@/utils/users";
import { Box } from "@mui/material";
import { CreateNewOption } from "../components/CreateNewOptions/CreateNewOptions";

export async function generateStaticParams() {
  const users = await getUsers();
  return users.map((user) => ({ profile: user.url }));
}

interface IProfile {
  params: Promise<{ profile: string }>;
}

export default async function Profile({ params }: IProfile) {
  const { profile } = await params;

  const user = await getUserByClerkID();
  const tables = await getProfileTables({ profile });

  const isAdmin = user?.url === profile;

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        alignItems: "center",
      }}
    >
      {!tables?.length && <CreateNewOption />}
      {!!tables?.length && tables.map((table) => <>{table.name}</>)}

      {isAdmin && <>admin options</>}
    </Box>
  );
}
