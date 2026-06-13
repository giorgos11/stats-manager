import {
  container,
  errorButton,
  title,
} from "@/app/[lang]/[profileUrl]/[tableId]/custom-stats/customStats.page.styles";
import { getDictionary, TLocale } from "@/app/[lang]/dictionaries";
import { AddCustomStats } from "@/app/components/AddCustomStats/AddCustomStats.component.client";
import { ErrorHandler } from "@/app/components/ErrorHandler/ErrorHandler.component";
import { SuspenseWithLoader } from "@/app/components/SuspenseWithLoader/SuspenseWithLoader.component";
import { getUserByClerkID } from "@/utils/auth";
import { getTableById } from "@/utils/tables";
import { Box, Button, Typography } from "@mui/material";

interface ICustomStats {
  params: Promise<{ profileUrl: string; tableId: string; lang: TLocale }>;
}

export default async function CustomStats({ params }: ICustomStats) {
  const { tableId, profileUrl, lang } = await params;
  const dict = await getDictionary(lang);

  const table = await getTableById({ tableId });

  if (!table)
    return (
      <SuspenseWithLoader>
        <ErrorHandler message={dict.errorMessages.noTable}>
          <Button
            sx={errorButton}
            href={`/${profileUrl}`}
            variant="contained"
          >
            {dict.errorMessages.return}
          </Button>
        </ErrorHandler>
      </SuspenseWithLoader>
    );

  if (table?.type !== "custom")
    return (
      <SuspenseWithLoader>
        <ErrorHandler message={dict.errorMessages.notCustom}>
          <Button
            sx={errorButton}
            href={`/${profileUrl}/${tableId}`}
            variant="contained"
          >
            {dict.errorMessages.return}
          </Button>
        </ErrorHandler>
      </SuspenseWithLoader>
    );

  const user = await getUserByClerkID();

  if (!user)
    return (
      <SuspenseWithLoader>
        <ErrorHandler message={dict.errorMessages.noUser}>
          <Button sx={errorButton} href="/sign-in" variant="contained">
            {dict.header.signIn}
          </Button>
        </ErrorHandler>
      </SuspenseWithLoader>
    );

  if (user.url !== profileUrl && user.username !== profileUrl)
    return (
      <SuspenseWithLoader>
        <ErrorHandler message={dict.errorMessages.notAdmin}>
          <Button sx={errorButton} href="/" variant="contained">
            {dict.errorMessages.returnToHomepage}
          </Button>
        </ErrorHandler>
      </SuspenseWithLoader>
    );

  return (
    <Box sx={container}>
      <Typography variant="body1" sx={title}>
        {dict.stats.title}
      </Typography>
      <SuspenseWithLoader>
        <AddCustomStats tableId={tableId} user={user} />
      </SuspenseWithLoader>
    </Box>
  );
}
