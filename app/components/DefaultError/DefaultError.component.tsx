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
      <Typography fontSize="20px" textAlign="center">
        {t("somethingWentWrong")}
      </Typography>
      {showMessage && (
        <Typography fontSize="16px" textAlign="center">
          {t(message)}
        </Typography>
      )}
      <Button onClick={onClick} variant="contained">
        {t("tryAgain")}
      </Button>
    </Box>
  );
};
