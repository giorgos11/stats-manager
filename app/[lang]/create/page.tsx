import { CreateNewForm } from "@/app/components/CreateNewForm/CreateNewForm.component";
import { SuspenseWithLoader } from "@/app/components/SuspenseWithLoader/SuspenseWithLoader.component";
import { TTableType } from "@/types/tableType";
import { Box, Typography } from "@mui/material";
import { getDictionary, TLocale } from "@/app/[lang]/dictionaries";

interface ICreateOptions {
  searchParams: Promise<{ [type: string]: string | undefined }>;
  params: Promise<{ lang: TLocale }>;
}

export default async function CreateOptions({
  searchParams,
  params,
}: ICreateOptions) {
  const type = (await searchParams).type as TTableType;
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        alignItems: "center",
      }}
    >
      <Typography
        variant="h1"
        sx={{
          marginTop: "16px",
          textAlign: "center"
        }}>
        {dict.create.label}
      </Typography>
      <SuspenseWithLoader>
        <CreateNewForm defaultType={type} dict={dict} />
      </SuspenseWithLoader>
    </Box>
  );
}
