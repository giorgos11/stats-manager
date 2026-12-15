import {
  homepageContainer,
  noTablesText,
} from "@/app/[lang]/[profileUrl]/profile.page.styles";
import { getDictionary, TLocale } from "@/app/[lang]/dictionaries";
import { CreateNewOptions } from "@/features/tables/components/CreateNewOptions/CreateNewOptions.component";
import { ProfileTables } from "@/features/tables/components/ProfileTables/ProfileTables.component";
import { SuspenseWithLoader } from "@/components/SuspenseWithLoader/SuspenseWithLoader.component";
import { getUserByClerkID } from "@/services/auth";
import { getProfileTables } from "@/lib/tables";
import { Box, Typography } from "@mui/material";
import { redirect } from "next/navigation";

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
    <Box sx={homepageContainer}>
      {!tables?.length && (
        <>
          <Typography sx={noTablesText}>{dict.profile.noTables}</Typography>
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
