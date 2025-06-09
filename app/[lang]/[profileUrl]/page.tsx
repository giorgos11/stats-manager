import { getProfileTables } from "@/utils/tables";

import { ProfileTables } from "@/app/components/ProfileTables/ProfileTables.component";
import { SuspenseWithLoader } from "@/app/components/SuspenseWithLoader/SuspenseWithLoader.component";
import { getUserByClerkID } from "@/utils/auth";
import { getUsers } from "@/utils/users";
import { Box } from "@mui/material";
import { redirect } from "next/navigation";
import { CreateNewOptions } from "../../components/CreateNewOptions/CreateNewOptions.component";
import { dictionaryCodes, getDictionary, TLocale } from "../dictionaries";

export async function generateStaticParams() {
  const users = await getUsers();
  console.log("users", users);

  const usernames = users?.length
    ? users.map((u) => u.username ?? u.url)
    : ["demo-user"];

  return dictionaryCodes.flatMap((lang) =>
    usernames.map((profileUrl) => ({
      lang,
      profileUrl,
    })),
  );
}

interface IProfile {
  params: Promise<{ profileUrl: string; lang: TLocale }>;
}

export default async function Profile({ params }: IProfile) {
  const { profileUrl, lang } = await params;

  const tables = await getProfileTables({ profileUrl });
  const user = await getUserByClerkID();
  const dict = await getDictionary(lang);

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
      {!tables?.length && (
        <SuspenseWithLoader>
          <CreateNewOptions dict={dict} />
        </SuspenseWithLoader>
      )}
      {!!tables?.length && (
        <SuspenseWithLoader>
          <ProfileTables profileUrl={profileUrl} dict={dict} />
        </SuspenseWithLoader>
      )}
    </Box>
  );
}
