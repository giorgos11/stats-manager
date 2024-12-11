import { CreateNewForm } from "@/app/components/CreateNewForm/CreateNewForm.component";
import { h1FontSize } from "@/constants/css";
import { TTableType } from "@/types/tableType";
import { Box, Typography } from "@mui/material";
import { getTranslations } from "next-intl/server";

interface ICreateOptions {
  searchParams: Promise<{ [type: string]: string | undefined }>;
}

export default async function CreateOptions({ searchParams }: ICreateOptions) {
  const t = await getTranslations();
  const type = (await searchParams).type as TTableType;

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        alignItems: "center",
      }}
    >
      <Typography marginTop="16px" fontSize={h1FontSize} textAlign="center">
        {t("create.label")}
      </Typography>
      <CreateNewForm defaultType={type} />
    </Box>
  );
}
