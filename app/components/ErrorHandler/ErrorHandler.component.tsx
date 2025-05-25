import { IRootDictionary } from "@/types/dictionary";
import { Box, Typography } from "@mui/material";

interface IErrorHandler {
  messageKey: string;
  children?: React.ReactNode;
  dict: IRootDictionary;
}

export const ErrorHandler = async ({
  messageKey,
  children,
  dict,
}: IErrorHandler) => {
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
        {dict[messageKey as keyof IRootDictionary] as string}
      </Typography>

      {children}
    </Box>
  );
};
