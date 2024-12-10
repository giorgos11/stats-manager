import { p16, p18 } from "@/constants/css";
import { mappedErrors } from "@/constants/errors";
import { Box, Button, Typography } from "@mui/material";
import { useTranslations } from "next-intl";

interface IDefaultError {
  onClick: () => void;
  message: string;
}

export const DefaultError = ({ onClick, message }: IDefaultError) => {
  const t = useTranslations();
  const showMessage = mappedErrors.includes(message);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "8px",
        height: "calc(100vh - 64px);",
        padding: "16px",
      }}
    >
      <Typography fontSize={p18} textAlign="center">
        {t("errorMessages.somethingWentWrong")}
      </Typography>
      {showMessage && (
        <Typography fontSize={p16} textAlign="center">
          {t(message)}
        </Typography>
      )}
      <Button onClick={onClick} variant="contained">
        {t("errorMessages.tryAgain")}
      </Button>
    </Box>
  );
};
