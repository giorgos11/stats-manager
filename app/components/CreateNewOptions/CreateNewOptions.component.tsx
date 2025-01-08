import { p18 } from "@/constants/css";
import { prefixedOptions } from "@/constants/tableTypes";
import InfoIcon from "@mui/icons-material/Info";
import { Box, Tooltip, Typography } from "@mui/material";
import { getTranslations } from "next-intl/server";
import { Fragment } from "react";
import { CreateNewCard } from "../CreateNewCard/CreateNewCard.component";

export const CreateNewOptions = async () => {
  const t = await getTranslations();

  return (
    <>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <Typography fontSize={p18}>
          {t("tablesInfo.infoTexts.fixedTables.label")}
        </Typography>

        <Tooltip
          title={t.rich("tablesInfo.infoTexts.fixedTables.card", {
            important: (chunks) => <b>{chunks}</b>,
          })}
        >
          <InfoIcon />
        </Tooltip>
      </Box>

      {prefixedOptions.map((prefixedOption) => (
        <Fragment key={prefixedOption}>
          <CreateNewCard tableType={prefixedOption} />
        </Fragment>
      ))}

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <Typography fontSize={p18}>
          {t("tablesInfo.infoTexts.customTables.label")}
        </Typography>
        <Tooltip
          title={t.rich("tablesInfo.infoTexts.customTables.card", {
            important: (chunks) => <b>{chunks}</b>,
          })}
        >
          <InfoIcon />
        </Tooltip>
      </Box>
      <CreateNewCard tableType="custom" />
    </>
  );
};
