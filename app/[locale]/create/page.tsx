import { CreateNewForm } from "@/app/components/CreateNewForm/CreateNewForm.component";
import { Box, Typography } from "@mui/material";
import { getTranslations } from "next-intl/server";

export default async function CreateOptions() {
  const t = await getTranslations();

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        alignItems: "center",
      }}
    >
      <Typography marginTop="16px" fontSize="20px" textAlign="center">
        {t("create.label")}
      </Typography>
      <CreateNewForm />
    </Box>
  );
}
