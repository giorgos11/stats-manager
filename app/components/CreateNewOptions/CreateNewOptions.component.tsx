import { p18 } from "@/constants/css";
import { supportedTypes } from "@/constants/tableTypes";
import { Typography } from "@mui/material";
import { getTranslations } from "next-intl/server";
import { Fragment } from "react";
import { CreateNewCard } from "../CreateNewCard/CreateNewCard.component";

export const CreateNewOptions = async () => {
  const t = await getTranslations();
  const prefixedOptions = supportedTypes.filter((type) => type !== "custom");

  return (
    <>
      <Typography fontSize={p18} marginTop="16px">
        {t("tablesInfo.infoTexts.fixedTables.label")}
      </Typography>

      {prefixedOptions.map((prefixedOption) => (
        <Fragment key={prefixedOption}>
          <CreateNewCard tableType={prefixedOption} />
        </Fragment>
      ))}

      <Typography fontSize={p18} marginTop="16px">
        {t("tablesInfo.infoTexts.customTables.label")}
      </Typography>
      <CreateNewCard tableType="custom" />
    </>
  );
};
