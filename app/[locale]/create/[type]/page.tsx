import { supportedTypes } from "@/constants/tableTapes";
import { TTableTape } from "@/types/tableType";
import { Box, Typography } from "@mui/material";
import { getTranslations } from "next-intl/server";
import { CreateNewForm } from "../../../components/CreateNewForm/CreateNewForm.component";

export async function generateStaticParams() {
  return supportedTypes.map((type) => ({ type }));
}

export async function generateMetadata({ params }: ICreateTable) {
  const t = await getTranslations(),
    { type } = await params;

  return {
    title: `${t("siteName")} | ${t(`create.${type}`)}`,
    description: t(`create.meta.descriptions.${type}`),
    openGraph: {
      title: `${t("siteName")} | ${t(`create.${type}`)}`,
      description: t(`create.meta.descriptions.${type}`),
    },
  };
}

interface ICreateTable {
  readonly params: Promise<{ type: TTableTape }>;
}

export default async function CreateTable({ params }: ICreateTable) {
  const { type } = await params;
  const t = await getTranslations();

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        paddingTop: "16px",
        alignItems: "center",
      }}
    >
      <Typography fontSize="20px" textAlign="center">
        {t(`create.${type}`)}
      </Typography>

      <CreateNewForm type={type} />
    </Box>
  );
}
