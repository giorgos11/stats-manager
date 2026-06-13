import { container } from "@/app/[lang]/home.page.styles";
import { getDictionary, TLocale } from "@/app/[lang]/dictionaries";
import { CreateNewOptions } from "@/app/components/CreateNewOptions/CreateNewOptions.component";
import { SuspenseWithLoader } from "@/app/components/SuspenseWithLoader/SuspenseWithLoader.component";
import { Box } from "@mui/material";

interface IHome {
  params: Promise<{ lang: TLocale }>;
}

export default async function Home({ params }: IHome) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <Box sx={container}>
      <SuspenseWithLoader>
        <CreateNewOptions dict={dict} />
      </SuspenseWithLoader>
    </Box>
  );
}
