import { Box, Typography } from "@mui/material";
import { getTranslations } from "next-intl/server";

interface IErrorHandler {
  messageKey: string;
  children?: React.ReactNode;
}

export const ErrorHandler = async ({ messageKey, children }: IErrorHandler) => {
  const t = await getTranslations();

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "calc(100% - 64px);",
      }}
    >
      <Typography
        variant="body1"
        maxWidth={360}
        sx={{ textAlign: "center", textWrap: "balance" }}
      >
        {t(messageKey)}
      </Typography>

      {children}
    </Box>
  );
};
