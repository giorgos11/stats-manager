import { getProfileTables } from "@/utils/tables";

import { ProfileTables } from "@/app/components/ProfileTables/ProfileTables.component";
import { getUsers } from "@/utils/users";
import { Box } from "@mui/material";
import { CreateNewOptions } from "../../components/CreateNewOptions/CreateNewOptions.component";

export async function generateStaticParams() {
  const users = await getUsers();
  return users.map((user) => ({ profile: user.url }));
}

interface IProfile {
  params: Promise<{ profileUrl: string }>;
}

export default async function Profile({ params }: IProfile) {
  const { profileUrl } = await params;
  const tables = await getProfileTables({ profileUrl });

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        alignItems: "center",
        paddingY: "20px",
      }}
    >
      {!tables?.length && <CreateNewOptions />}
      {!!tables?.length && <ProfileTables profileUrl={profileUrl} />}
    </Box>
  );
}
