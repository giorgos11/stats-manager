import { Typography } from "@mui/material";
import { getTranslations } from "next-intl/server";
import { CreateNewCard } from "../CreateNewCard/CreateNewCard";

export const CreateNewOption = async () => {
  const t = await getTranslations();

  return (
    <>
      <Typography fontSize="20px" marginTop="16px">
        {t("tablesInfo.infoTexts.fixedTables.label")}
      </Typography>

      <CreateNewCard tableType="football" />
      <CreateNewCard tableType="basketball" />
      <CreateNewCard tableType="volley" />
      <CreateNewCard tableType="tennis" />

      <Typography fontSize="20px" marginTop="16px">
        {t("tablesInfo.infoTexts.customTables.label")}
      </Typography>
      <CreateNewCard tableType="custom" />
    </>
  );
};
