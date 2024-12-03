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
  params: Promise<{ profileUrl: string }>;
}

export default async function Profile({ params }: IProfile) {
  const { profileUrl } = await params;

  const user = await getUserByClerkID();
  const tables = await getProfileTables({ profileUrl });

  const isAdmin = user?.url === profileUrl;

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
