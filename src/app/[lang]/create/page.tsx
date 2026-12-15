import { container, title } from "@/app/[lang]/create/create.page.styles";
import { CreateNewForm } from "@/features/tables/components/CreateNewForm/CreateNewForm.component";
import { SuspenseWithLoader } from "@/components/SuspenseWithLoader/SuspenseWithLoader.component";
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
    <Box sx={container}>
      <Typography variant="h1" sx={title}>
        {dict.create.label}
      </Typography>
      <SuspenseWithLoader>
        <CreateNewForm defaultType={type} dict={dict} />
      </SuspenseWithLoader>
    </Box>
  );
}
