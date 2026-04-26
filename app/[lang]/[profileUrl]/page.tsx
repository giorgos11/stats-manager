import { getProfileTables } from "@/utils/tables";

import { ProfileTables } from "@/app/components/ProfileTables/ProfileTables.component";
import { SuspenseWithLoader } from "@/app/components/SuspenseWithLoader/SuspenseWithLoader.component";
import { getUserByClerkID } from "@/utils/auth";
import { Box, Typography } from "@mui/material";
import { redirect } from "next/navigation";
import { CreateNewOptions } from "@/app/components/CreateNewOptions/CreateNewOptions.component";
import { getDictionary, TLocale } from "@/app/[lang]/dictionaries";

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
        <>
          <Typography
            sx={{
              marginY: 2,
              padding: 1,
              border: "2px solid",
              borderColor: "error.main",
              color: "error.main",
              borderRadius: 1,
            }}
          >
            {dict.profile.noTables}
          </Typography>
          <SuspenseWithLoader>
            <CreateNewOptions dict={dict} />
          </SuspenseWithLoader>
        </>
      )}
      {!!tables?.length && (
        <SuspenseWithLoader>
          <ProfileTables profileUrl={profileUrl} dict={dict} />
        </SuspenseWithLoader>
      )}
    </Box>
  );
}
