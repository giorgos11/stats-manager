import { getProfileTables } from "@/utils/tables";

import { ProfileTables } from "@/app/components/ProfileTables/ProfileTables.component";
import { getUserByClerkID } from "@/utils/auth";
import { getUsers } from "@/utils/users";
import { Box } from "@mui/material";
import { redirect } from "next/navigation";
import { CreateNewOptions } from "../../components/CreateNewOptions/CreateNewOptions.component";

export async function generateStaticParams() {
  const users = await getUsers();
  return users.map((user) => ({ profile: user.username ?? user.url }));
}

interface IProfile {
  params: Promise<{ profileUrl: string }>;
}

export default async function Profile({ params }: IProfile) {
  const { profileUrl } = await params;
  const tables = await getProfileTables({ profileUrl });
  const user = await getUserByClerkID();

  if (user?.url === profileUrl && user.username) {
    redirect(`/${user.username}`);
  }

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
