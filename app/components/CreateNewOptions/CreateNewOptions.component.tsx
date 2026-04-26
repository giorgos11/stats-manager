import { prefixedOptions } from "@/constants/tableTypes";
import { IRootDictionary } from "@/types/dictionary";
import InfoIcon from "@mui/icons-material/Info";
import { Box, Tooltip, Typography } from "@mui/material";
import { Fragment } from "react";
import { CreateNewCard } from "@/app/components/CreateNewCard/CreateNewCard.component";

interface ICreateNewOptions {
  dict: IRootDictionary;
}

export const CreateNewOptions = async ({ dict }: ICreateNewOptions) => {
  return (
    <>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <Typography variant="body1">
          {dict.tablesInfo.infoTexts.fixedTables.label}
        </Typography>

        <Tooltip title={dict.tablesInfo.infoTexts.fixedTables.card}>
          <InfoIcon />
        </Tooltip>
      </Box>

      {prefixedOptions.map((prefixedOption) => (
        <Fragment key={prefixedOption}>
          <CreateNewCard tableType={prefixedOption} dict={dict} />
        </Fragment>
      ))}

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          marginTop: "16px",
        }}
      >
        <Typography variant="body1">
          {dict.tablesInfo.infoTexts.customTables.label}
        </Typography>
        <Tooltip title={dict.tablesInfo.infoTexts.customTables.card}>
          <InfoIcon />
        </Tooltip>
      </Box>
      <CreateNewCard tableType="custom" dict={dict} />
    </>
  );
};
