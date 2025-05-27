import { Box } from "@mui/material";
import { CreateNewOptions } from "../components/CreateNewOptions/CreateNewOptions.component";
import { SuspenseWithLoader } from "../components/SuspenseWithLoader/SuspenseWithLoader.component";
import { getDictionary, TLocale } from "./dictionaries";

interface IHome {
  params: Promise<{ lang: TLocale }>;
}

export default async function Home({ params }: IHome) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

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
      <SuspenseWithLoader>
        <CreateNewOptions dict={dict} />
      </SuspenseWithLoader>
    </Box>
  );
}
